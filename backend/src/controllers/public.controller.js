import { prisma } from '../config/db.js';

// 1. Get All Approved Properties for Public Guest Discovery
export const getPublicProperties = async (req, res, next) => {
  try {
    const {
      search,
      propertyType,
      guests,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      amenities,
    } = req.query;

    const where = {
      status: 'approved',
    };

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { city: { contains: q, mode: 'insensitive' } },
        { state: { contains: q, mode: 'insensitive' } },
        { country: { contains: q, mode: 'insensitive' } },
        { address: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (propertyType && propertyType !== 'All') {
      where.propertyType = { equals: propertyType, mode: 'insensitive' };
    }

    if (guests && parseInt(guests) > 0) {
      where.maxGuests = { gte: parseInt(guests) };
    }

    if (bedrooms && parseInt(bedrooms) > 0) {
      where.bedrooms = { gte: parseInt(bedrooms) };
    }

    if (bathrooms && parseInt(bathrooms) > 0) {
      where.bathrooms = { gte: parseInt(bathrooms) };
    }

    if (minPrice || maxPrice) {
      where.pricePerNight = {};
      if (minPrice) where.pricePerNight.gte = parseFloat(minPrice);
      if (maxPrice) where.pricePerNight.lte = parseFloat(maxPrice);
    }

    if (amenities) {
      const amenityIds = amenities
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean);
      if (amenityIds.length > 0) {
        where.AND = amenityIds.map((amenityId) => ({
          amenities: {
            some: { amenityId },
          },
        }));
      }
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        images: {
          orderBy: { orderIndex: 'asc' },
        },
        host: {
          select: {
            id: true,
            name: true,
            avatarUrl: true,
          },
        },
        reviews: {
          select: { rating: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const formatted = properties.map((prop) => {
      const totalReviews = prop.reviews.length;
      const averageRating =
        totalReviews > 0
          ? Number(
              (
                prop.reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
              ).toFixed(1)
            )
          : null;

      return {
        ...prop,
        averageRating,
        totalReviews,
      };
    });

    res.status(200).json({
      success: true,
      count: formatted.length,
      properties: formatted,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Single Approved Property Details
export const getPublicPropertyById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { orderIndex: 'asc' },
        },
        amenities: {
          include: { amenity: true },
        },
        host: {
          select: {
            id: true,
            name: true,
            avatarUrl: true,
            createdAt: true,
          },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatarUrl: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        bookings: {
          where: {
            status: { not: 'cancelled' },
            endDate: { gte: new Date() },
          },
          select: {
            startDate: true,
            endDate: true,
          },
        },
      },
    });

    if (!property || property.status !== 'approved') {
      return res.status(404).json({
        success: false,
        message: 'Property not found or not currently available.',
      });
    }

    const totalReviews = property.reviews.length;
    const averageRating =
      totalReviews > 0
        ? Number(
            (
              property.reviews.reduce((sum, r) => sum + r.rating, 0) /
              totalReviews
            ).toFixed(1)
          )
        : null;

    res.status(200).json({
      success: true,
      property: {
        ...property,
        averageRating,
        totalReviews,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get All Amenities for Filter Modal
export const getPublicAmenities = async (req, res, next) => {
  try {
    const amenities = await prisma.amenity.findMany({
      orderBy: { name: 'asc' },
    });
    res.status(200).json({
      success: true,
      amenities,
    });
  } catch (error) {
    next(error);
  }
};
