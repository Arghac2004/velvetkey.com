import { prisma } from '../config/db.js';

// 1. Get Platform-Wide Admin KPIs & Stats
export const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalHosts,
      totalGuests,
      totalProperties,
      pendingProperties,
      approvedProperties,
      rejectedProperties,
      suspendedProperties,
      totalBookings,
      confirmedBookings,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'host' } }),
      prisma.user.count({ where: { role: 'guest' } }),
      prisma.property.count(),
      prisma.property.count({ where: { status: 'pending' } }),
      prisma.property.count({ where: { status: 'approved' } }),
      prisma.property.count({ where: { status: 'rejected' } }),
      prisma.property.count({ where: { status: 'suspended' } }),
      prisma.booking.count(),
      prisma.booking.findMany({
        where: { status: { not: 'cancelled' } },
        select: { totalPrice: true },
      }),
    ]);

    const totalRevenue = confirmedBookings.reduce(
      (sum, b) => sum + Number(b.totalPrice || 0),
      0
    );

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalHosts,
        totalGuests,
        totalProperties,
        pendingProperties,
        approvedProperties,
        rejectedProperties,
        suspendedProperties,
        totalBookings,
        totalRevenue,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get Properties for Admin Review (supports ?status=pending|approved|rejected|suspended|all)
export const getAdminProperties = async (req, res, next) => {
  try {
    const { status, search } = req.query;

    const where = {};
    if (status && status !== 'all') {
      where.status = status;
    }
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
        { state: { contains: search, mode: 'insensitive' } },
        { country: { contains: search, mode: 'insensitive' } },
        { host: { name: { contains: search, mode: 'insensitive' } } },
        { host: { email: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        host: {
          select: {
            id: true,
            name: true,
            email: true,
            phoneNumber: true,
            avatarUrl: true,
          },
        },
        images: {
          orderBy: { orderIndex: 'asc' },
        },
        amenities: {
          include: { amenity: true },
        },
        _count: {
          select: {
            bookings: true,
            reviews: true,
          },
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

// 3. Approve, Reject, or Suspend a Property Listing
export const updatePropertyStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    const allowedStatuses = ['pending', 'approved', 'rejected', 'suspended'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid property status. Must be pending, approved, rejected, or suspended.',
      });
    }

    const existing = await prisma.property.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Property not found.',
      });
    }

    const updateData = {
      status,
      rejectionReason:
        status === 'rejected' || status === 'suspended'
          ? (rejectionReason && rejectionReason.trim()) ||
            (status === 'rejected'
              ? 'Listing did not meet VelvetKey verification standards.'
              : 'Listing temporarily suspended by administration.')
          : null,
    };

    const updatedProperty = await prisma.property.update({
      where: { id },
      data: updateData,
      include: {
        host: {
          select: { id: true, name: true, email: true },
        },
        images: { orderBy: { orderIndex: 'asc' } },
      },
    });

    res.status(200).json({
      success: true,
      message: `Property status updated to ${status}.`,
      property: updatedProperty,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Get All Users & Hosts for Admin Directory
export const getAdminUsers = async (req, res, next) => {
  try {
    const { role } = req.query;
    const where = {};
    if (role && role !== 'all') {
      where.role = role;
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        phoneNumber: true,
        avatarUrl: true,
        createdAt: true,
        _count: {
          select: {
            properties: true,
            bookings: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Activate or Deactivate a User/Host Account
export const toggleUserActiveStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (id === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot deactivate your own Super Admin account.',
      });
    }

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    const nextActive = typeof isActive === 'boolean' ? isActive : !existing.isActive;

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isActive: nextActive },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    res.status(200).json({
      success: true,
      message: `Account ${nextActive ? 'activated' : 'deactivated'} successfully.`,
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};
