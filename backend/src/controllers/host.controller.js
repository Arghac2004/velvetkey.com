import { prisma } from '../config/db.js';
import cloudinary from '../config/cloudinary.js';

const hasValidCloudinaryConfig = () =>
  Boolean(
    process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_KEY !== '123456789012345' &&
      process.env.CLOUDINARY_CLOUD_NAME !== 'velvetkey'
  );

// Shared helper to upload property image buffers to Cloudinary (with base64 fallback)
const uploadFilesToCloudinary = async (files, startOrderIndex = 0) => {
  const uploadedImages = [];
  const useCloudinary = hasValidCloudinaryConfig();

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const base64Data = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
    let imageUrl = base64Data;
    let publicId = null;

    if (useCloudinary) {
      try {
        const result = await cloudinary.uploader.upload(base64Data, {
          folder: 'velvetkey_properties',
          transformation: [{ width: 1200, height: 800, crop: 'limit', quality: 'auto' }],
        });
        imageUrl = result.secure_url;
        publicId = result.public_id;
      } catch (uploadError) {
        console.warn('Cloudinary upload warning (using buffer fallback):', uploadError.message);
      }
    }

    uploadedImages.push({
      imageUrl,
      publicId,
      isCover: startOrderIndex === 0 && i === 0,
      orderIndex: startOrderIndex + i,
    });
  }

  return uploadedImages;
};
import { createPropertySchema } from '../validations/property.schema.js';

// 1. Fetch available amenities for checkboxes
export const getAmenities = async (req, res, next) => {
  try {
    const amenities = await prisma.amenity.findMany({
      orderBy: { name: 'asc' },
    });
    res.status(200).json({ success: true, amenities });
  } catch (error) {
    next(error);
  }
};

// 2. Add New Property (Saved as 'pending' for Admin review)
export const createProperty = async (req, res, next) => {
  try {
    // Validate request body
    const parseResult = createPropertySchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        message: parseResult.error.errors[0]?.message || 'Invalid property details',
        errors: parseResult.error.errors,
      });
    }

    const {
      title,
      description,
      propertyType,
      country,
      state,
      city,
      address,
      pricePerNight,
      cleaningFee,
      bedrooms,
      bathrooms,
      maxGuests,
      amenities,
    } = parseResult.data;

    // Check if images are uploaded
    const files = req.files || [];
    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least 1 photo of your property.',
      });
    }

    // Process and upload images
    const uploadedImages = await uploadFilesToCloudinary(files, 0);

    // Process amenities array
    let amenityIds = [];
    if (amenities) {
      if (Array.isArray(amenities)) {
        amenityIds = amenities;
      } else {
        try {
          amenityIds = JSON.parse(amenities);
        } catch {
          amenityIds = [amenities];
        }
      }
    }

    // Save property in PostgreSQL with status 'pending'
    const property = await prisma.property.create({
      data: {
        hostId: req.user.id,
        title,
        description,
        propertyType,
        country,
        state,
        city,
        address,
        pricePerNight,
        cleaningFee,
        bedrooms,
        bathrooms,
        maxGuests,
        status: 'pending', // Awaiting Admin Approval
        images: {
          create: uploadedImages,
        },
        amenities: {
          create: amenityIds.map((id) => ({
            amenity: { connect: { id } },
          })),
        },
      },
      include: {
        images: true,
        amenities: {
          include: { amenity: true },
        },
      },
    });

    // Automatically ensure user role is updated to 'host'
    if (req.user.role === 'guest') {
      await prisma.user.update({
        where: { id: req.user.id },
        data: { role: 'host' },
      });
    }

    res.status(201).json({
      success: true,
      message: 'Property submitted successfully! It is now pending admin approval.',
      property,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get all properties uploaded by this host
export const getHostProperties = async (req, res, next) => {
  try {
    const properties = await prisma.property.findMany({
      where: { hostId: req.user.id },
      include: {
        images: {
          orderBy: { orderIndex: 'asc' },
        },
        amenities: {
          include: { amenity: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Delete property (Host can only delete their own listing)
export const deleteProperty = async (req, res, next) => {
  try {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
      where: { id },
    });

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found.' });
    }

    if (property.hostId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized to delete this property.' });
    }

    await prisma.property.delete({ where: { id } });

    res.status(200).json({ success: true, message: 'Property deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// 5. Update property details and price/availability
export const updateProperty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      pricePerNight,
      cleaningFee,
      bedrooms,
      bathrooms,
      maxGuests,
      city,
      address,
      state,
      country,
      propertyType,
      status,
      existingImageIds,
    } = req.body;

    const property = await prisma.property.findUnique({
      where: { id },
      include: { images: { orderBy: { orderIndex: 'asc' } } },
    });

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found.' });
    }

    if (property.hostId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized to update this property.' });
    }

    const newFiles = req.files || [];
    let keptIds = null;
    if (existingImageIds !== undefined) {
      try {
        keptIds = Array.isArray(existingImageIds)
          ? existingImageIds
          : JSON.parse(existingImageIds);
      } catch {
        keptIds = property.images.map((img) => img.id);
      }

      if (keptIds.length === 0 && newFiles.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Property must have at least 1 photo.',
        });
      }

      // Delete removed images from Cloudinary and DB
      const removedImages = property.images.filter((img) => !keptIds.includes(img.id));
      if (removedImages.length > 0) {
        if (hasValidCloudinaryConfig()) {
          for (const img of removedImages) {
            if (img.publicId) {
              try {
                await cloudinary.uploader.destroy(img.publicId);
              } catch (err) {
                console.warn('Cloudinary destroy warning:', err.message);
              }
            }
          }
        }
        await prisma.propertyImage.deleteMany({
          where: {
            id: { in: removedImages.map((img) => img.id) },
            propertyId: id,
          },
        });
      }
    }

    // Upload any new images
    const remainingCount = keptIds !== null ? keptIds.length : property.images.length;
    const newlyUploaded = newFiles.length > 0
      ? await uploadFilesToCloudinary(newFiles, remainingCount)
      : [];

    if (newlyUploaded.length > 0) {
      await prisma.propertyImage.createMany({
        data: newlyUploaded.map((img) => ({
          ...img,
          propertyId: id,
        })),
      });
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (pricePerNight !== undefined) updateData.pricePerNight = parseFloat(pricePerNight);
    if (cleaningFee !== undefined) updateData.cleaningFee = parseFloat(cleaningFee);
    if (bedrooms !== undefined) updateData.bedrooms = parseInt(bedrooms);
    if (bathrooms !== undefined) updateData.bathrooms = parseInt(bathrooms);
    if (maxGuests !== undefined) updateData.maxGuests = parseInt(maxGuests);
    if (city !== undefined) updateData.city = city;
    if (address !== undefined) updateData.address = address;
    if (state !== undefined) updateData.state = state;
    if (country !== undefined) updateData.country = country;
    if (propertyType !== undefined) updateData.propertyType = propertyType;
    if (status !== undefined && (status === 'active' || status === 'paused')) {
      updateData.status = status;
    }

    const updated = await prisma.property.update({
      where: { id },
      data: updateData,
      include: {
        images: { orderBy: { orderIndex: 'asc' } },
        amenities: {
          include: { amenity: true },
        },
      },
    });

    res.status(200).json({
      success: true,
      message: 'Property updated successfully.',
      property: updated,
    });
  } catch (error) {
    next(error);
  }
};

// 6. Get Host's Bookings
export const getHostBookings = async (req, res, next) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        property: {
          hostId: req.user.id,
        },
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            city: true,
            address: true,
            pricePerNight: true,
            cleaningFee: true,
            maxGuests: true,
            images: {
              take: 1,
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
        guest: {
          select: {
            id: true,
            name: true,
            email: true,
            phoneNumber: true,
            avatarUrl: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const now = new Date();
    const totalBookings = bookings.length;
    const upcoming = bookings.filter((b) => new Date(b.startDate) > now && b.status !== 'cancelled').length;
    const completed = bookings.filter((b) => new Date(b.endDate) < now || b.status === 'completed').length;
    const cancelled = bookings.filter((b) => b.status === 'cancelled').length;

    // Check reviews for these properties
    const propertyIds = [...new Set(bookings.map((b) => b.propertyId))];
    const reviews = await prisma.review.findMany({
      where: { propertyId: { in: propertyIds } },
      select: {
        id: true,
        propertyId: true,
        userId: true,
        rating: true,
        comment: true,
        createdAt: true,
      },
    });

    const bookingsWithDetails = bookings.map((b) => {
      const review = reviews.find((r) => r.propertyId === b.propertyId && r.userId === b.guestId);
      return {
        ...b,
        review: review || null,
      };
    });

    res.status(200).json({
      success: true,
      stats: {
        total: totalBookings,
        upcoming,
        completed,
        cancelled,
      },
      bookings: bookingsWithDetails,
    });
  } catch (error) {
    next(error);
  }
};

// 7. Get Host's Real Earnings Summary
export const getHostEarnings = async (req, res, next) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        property: {
          hostId: req.user.id,
        },
        status: { in: ['confirmed', 'completed'] },
      },
      select: {
        id: true,
        totalPrice: true,
        createdAt: true,
      },
    });

    const totalEarnings = bookings.reduce((sum, b) => sum + Number(b.totalPrice), 0);
    const propertiesCount = await prisma.property.count({
      where: { hostId: req.user.id },
    });

    const pendingPropertiesCount = await prisma.property.count({
      where: { hostId: req.user.id, status: 'pending' },
    });

    const approvedPropertiesCount = await prisma.property.count({
      where: { hostId: req.user.id, status: 'approved' },
    });

    // Calculate real rating from database reviews on this host's properties
    const reviews = await prisma.review.findMany({
      where: {
        property: {
          hostId: req.user.id,
        },
      },
      select: { rating: true },
    });

    const averageRating =
      reviews.length > 0
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    res.status(200).json({
      success: true,
      stats: {
        totalEarnings,
        totalBookings: bookings.length,
        totalProperties: propertiesCount,
        pendingProperties: pendingPropertiesCount,
        approvedProperties: approvedPropertiesCount,
        averageRating: averageRating ? parseFloat(averageRating) : null,
        totalReviews: reviews.length,
      },
    });
  } catch (error) {
    next(error);
  }
};
