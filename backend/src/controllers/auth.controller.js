import bcrypt from 'bcrypt';
import cloudinary from '../config/cloudinary.js';
import { prisma } from '../config/db.js';
import { generateTokenAndSetCookie } from '../utils/token.js';
import { registerSchema, loginSchema } from '../validations/auth.schema.js';

export const register = async (req, res, next) => {
  try {
    const parseResult = registerSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        message: parseResult.error.errors[0]?.message || 'Invalid registration details',
        errors: parseResult.error.errors,
      });
    }

    const { name, email, password, phoneNumber } = parseResult.data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    // Hash password with bcrypt
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create user with default 'guest' role
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash,
        phoneNumber: phoneNumber || null,
        role: 'guest',
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        phoneNumber: true,
        createdAt: true,
      },
    });

    generateTokenAndSetCookie(res, user);

    res.status(201).json({
      success: true,
      message: 'Account created successfully on VelvetKey!',
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const parseResult = loginSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        message: parseResult.error.errors[0]?.message || 'Invalid login details',
      });
    }

    const { email, password } = parseResult.data;

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // Compare bcrypt password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    generateTokenAndSetCookie(res, user);

    res.status(200).json({
      success: true,
      message: 'Signed in successfully to VelvetKey!',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatarUrl,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  res.status(200).json({
    success: true,
    message: 'Signed out successfully from VelvetKey.',
  });
};

export const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

export const becomeHost = async (req, res, next) => {
  try {
    if (req.user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Admin account cannot switch to Host.',
      });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: { role: 'host' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        phoneNumber: true,
      },
    });

    generateTokenAndSetCookie(res, updatedUser);

    res.status(200).json({
      success: true,
      message: 'Congratulations! You are now a registered VelvetKey Host.',
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phoneNumber, avatarUrl } = req.body;
    const updateData = {};
    if (name) updateData.name = name;
    if (phoneNumber !== undefined) updateData.phoneNumber = phoneNumber;
    if (avatarUrl) {
      let finalAvatarUrl = avatarUrl;
      const hasValidCloudinary =
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_KEY !== '123456789012345' &&
        process.env.CLOUDINARY_CLOUD_NAME !== 'velvetkey';

      if (hasValidCloudinary && avatarUrl.startsWith('data:image')) {
        try {
          const result = await cloudinary.uploader.upload(avatarUrl, {
            folder: 'velvetkey_avatars',
            transformation: [{ width: 400, height: 400, crop: 'fill', gravity: 'face' }],
          });
          finalAvatarUrl = result.secure_url;
        } catch (uploadError) {
          console.warn('Cloudinary avatar upload warning:', uploadError.message);
        }
      }
      updateData.avatarUrl = finalAvatarUrl;
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatarUrl: true,
        phoneNumber: true,
        createdAt: true,
      },
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};
