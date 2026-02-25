import { Router } from 'express';
import bcryptjs from 'bcryptjs';
import { db } from '../db/connection';
import { users, vendors } from '../db/schema';
import { eq } from 'drizzle-orm';
import { registerSchema, loginSchema } from '../validation/schemas';
import { generateToken } from '../middleware/auth';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

// Register
router.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email))
      .limit(1);

    if (existingUser.length > 0) {
      throw new ApiError(409, 'User already exists');
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(data.password, 10);

    // Create user and vendor in transaction
    const result = await db.transaction(async (tx) => {
      const [newUser] = await tx
        .insert(users)
        .values({
          email: data.email,
          password: hashedPassword,
          name: data.name,
          role: 'vendor',
        })
        .returning();

      const [newVendor] = await tx
        .insert(vendors)
        .values({
          userId: newUser.id,
          companyName: data.companyName,
          category: data.category,
          email: data.email,
        })
        .returning();

      // Update user with vendorId
      await tx
        .update(users)
        .set({ vendorId: newVendor.id })
        .where(eq(users.id, newUser.id));

      return { user: newUser, vendor: newVendor };
    });

    const token = generateToken(
      result.user.id,
      result.vendor.id,
      'vendor'
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: {
          id: result.user.id,
          email: result.user.email,
          name: result.user.name,
          role: result.user.role,
        },
        vendor: {
          id: result.vendor.id,
          companyName: result.vendor.companyName,
          category: result.vendor.category,
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Login
router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);

    // Find user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email))
      .limit(1);

    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Compare password
    const isPasswordValid = await bcryptjs.compare(
      data.password,
      user.password
    );

    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const token = generateToken(
      user.id,
      user.vendorId || 0,
      user.role
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          vendorId: user.vendorId,
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Verify token
router.get('/me', async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      throw new ApiError(401, 'Access token required');
    }

    // Token verification is done by authenticateToken middleware
    const userId = (req as any).userId;

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        vendorId: user.vendorId,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
