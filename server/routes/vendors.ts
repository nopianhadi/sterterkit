import { Router } from 'express';
import { db } from '../db/connection';
import { vendors, users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { updateVendorSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

// Get vendor profile
router.get('/profile', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const [vendor] = await db
      .select()
      .from(vendors)
      .where(eq(vendors.id, vendorId))
      .limit(1);

    if (!vendor) {
      throw new ApiError(404, 'Vendor not found');
    }

    res.json({
      success: true,
      data: vendor,
    });
  } catch (error) {
    next(error);
  }
});

// Update vendor profile
router.put('/profile', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = updateVendorSchema.parse(req.body);

    const [updatedVendor] = await db
      .update(vendors)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(vendors.id, vendorId))
      .returning();

    if (!updatedVendor) {
      throw new ApiError(404, 'Vendor not found');
    }

    res.json({
      success: true,
      message: 'Vendor profile updated successfully',
      data: updatedVendor,
    });
  } catch (error) {
    next(error);
  }
});

// Get vendor stats
router.get('/stats', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    // Mock stats - will be replaced with actual calculations
    const stats = {
      totalLeads: 24,
      activeClients: 8,
      totalRevenue: 2450000,
      upcomingEvents: 5,
      completedProjects: 12,
    };

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
