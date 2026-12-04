import { prisma } from '../config/db.js';

// 1. Create a New Reservation / Booking
export const createBooking = async (req, res, next) => {
  try {
    const { propertyId, startDate, endDate, guests, paymentMethod } = req.body;

    if (!propertyId || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Property, check-in date, and check-out date are required.',
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid check-in or check-out date format.',
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (start < today) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date cannot be in the past.',
      });
    }

    if (end <= start) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be after check-in date.',
      });
    }

    const property = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property || property.status !== 'approved') {
      return res.status(404).json({
        success: false,
        message: 'Property not found or not available for booking.',
      });
    }

    if (property.hostId === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot book your own property.',
      });
    }

    if (guests && parseInt(guests) > property.maxGuests) {
      return res.status(400).json({
        success: false,
        message: `Maximum ${property.maxGuests} guests allowed for this property.`,
      });
    }

    // Check for overlapping non-cancelled bookings
    const overlapping = await prisma.booking.findFirst({
      where: {
        propertyId,
        status: { not: 'cancelled' },
        AND: [
          { startDate: { lt: end } },
          { endDate: { gt: start } },
        ],
      },
    });

    if (overlapping) {
      return res.status(409).json({
        success: false,
        message: 'Selected dates are already booked. Please choose different dates.',
      });
    }

    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice =
      nights * Number(property.pricePerNight) + Number(property.cleaningFee || 0);

    const transactionId = `VK-TXN-${Date.now().toString().slice(-6)}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const booking = await prisma.booking.create({
      data: {
        propertyId,
        guestId: req.user.id,
        startDate: start,
        endDate: end,
        guestsCount: guests ? parseInt(guests) : 1,
        totalPrice,
        status: 'confirmed',
        paymentStatus: 'paid',
        paymentMethod: paymentMethod || 'UPI',
        transactionId,
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            city: true,
            state: true,
            country: true,
            address: true,
            pricePerNight: true,
            cleaningFee: true,
            images: { take: 1, orderBy: { orderIndex: 'asc' } },
            host: {
              select: {
                id: true,
                name: true,
                email: true,
                phoneNumber: true,
              },
            },
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: 'Reservation confirmed successfully.',
      booking,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Logged-in Guest's Trips
export const getMyTrips = async (req, res, next) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: { guestId: req.user.id },
      include: {
        property: {
          include: {
            images: { take: 1, orderBy: { orderIndex: 'asc' } },
            host: {
              select: {
                id: true,
                name: true,
                email: true,
                phoneNumber: true,
                avatarUrl: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const userReviews = await prisma.review.findMany({
      where: { userId: req.user.id },
      select: { propertyId: true, rating: true, comment: true },
    });

    const reviewMap = new Map(userReviews.map((r) => [r.propertyId, r]));

    const enriched = bookings.map((b) => ({
      ...b,
      userReview: reviewMap.get(b.propertyId) || null,
    }));

    res.status(200).json({
      success: true,
      count: enriched.length,
      bookings: enriched,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Cancel Guest's Upcoming Booking
export const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({ where: { id } });
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found.' });
    }

    if (booking.guestId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized.' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled.' });
    }

    const updated = await prisma.booking.update({
      where: { id },
      data: { status: 'cancelled' },
    });

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully.',
      booking: updated,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Get Guest Wishlist
export const getWishlist = async (req, res, next) => {
  try {
    const items = await prisma.wishlist.findMany({
      where: { userId: req.user.id },
      include: {
        property: {
          include: {
            images: { orderBy: { orderIndex: 'asc' } },
            reviews: { select: { rating: true } },
            host: { select: { id: true, name: true, avatarUrl: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const properties = items
      .filter((item) => item.property && item.property.status === 'approved')
      .map((item) => {
        const totalReviews = item.property.reviews.length;
        const averageRating =
          totalReviews > 0
            ? Number(
                (
                  item.property.reviews.reduce((s, r) => s + r.rating, 0) /
                  totalReviews
                ).toFixed(1)
              )
            : null;
        return {
          ...item.property,
          averageRating,
          totalReviews,
        };
      });

    res.status(200).json({
      success: true,
      propertyIds: properties.map((p) => p.id),
      properties,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Toggle Wishlist Item
export const toggleWishlist = async (req, res, next) => {
  try {
    const { propertyId } = req.body;
    if (!propertyId) {
      return res.status(400).json({ success: false, message: 'Property ID is required.' });
    }

    const existing = await prisma.wishlist.findFirst({
      where: {
        userId: req.user.id,
        propertyId,
      },
    });

    if (existing) {
      await prisma.wishlist.delete({ where: { id: existing.id } });
      return res.status(200).json({
        success: true,
        wishlisted: false,
        message: 'Removed from wishlist.',
      });
    }

    await prisma.wishlist.create({
      data: {
        userId: req.user.id,
        propertyId,
      },
    });

    res.status(201).json({
      success: true,
      wishlisted: true,
      message: 'Saved to wishlist.',
    });
  } catch (error) {
    next(error);
  }
};

// 6. Submit Property Review
export const createReview = async (req, res, next) => {
  try {
    const { propertyId, rating, comment } = req.body;

    if (!propertyId || !rating || !comment || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Property, rating (1-5), and review comment are required.',
      });
    }

    const numericRating = parseInt(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5.',
      });
    }

    const existingBooking = await prisma.booking.findFirst({
      where: {
        propertyId,
        guestId: req.user.id,
        status: { not: 'cancelled' },
      },
    });

    if (!existingBooking) {
      return res.status(403).json({
        success: false,
        message: 'Only guests who have booked this property can leave a review.',
      });
    }

    const existingReview = await prisma.review.findFirst({
      where: {
        propertyId,
        userId: req.user.id,
      },
    });

    let review;
    if (existingReview) {
      review = await prisma.review.update({
        where: { id: existingReview.id },
        data: { rating: numericRating, comment: comment.trim() },
      });
    } else {
      review = await prisma.review.create({
        data: {
          propertyId,
          userId: req.user.id,
          rating: numericRating,
          comment: comment.trim(),
        },
      });
    }

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully.',
      review,
    });
  } catch (error) {
    next(error);
  }
};
