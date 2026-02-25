import { Router } from 'express';
import { db } from '../db/connection';
import { packages } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createPackageSchema, updatePackageSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

// Get all packages for vendor
router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const allPackages = await db
      .select()
      .from(packages)
      .where(eq(packages.vendorId, vendorId));

    res.json({
      success: true,
      data: allPackages,
    });
  } catch (error) {
    next(error);
  }
});

// Get single package
router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const packageId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const [pkg] = await db
      .select()
      .from(packages)
      .where(and(eq(packages.id, packageId), eq(packages.vendorId, vendorId)))
      .limit(1);

    if (!pkg) {
      throw new ApiError(404, 'Package not found');
    }

    res.json({
      success: true,
      data: pkg,
    });
  } catch (error) {
    next(error);
  }
});

// Create new package
router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = createPackageSchema.parse(req.body);

    const [newPackage] = await db
      .insert(packages)
      .values({
        vendorId,
        name: data.name,
        description: data.description,
        basePrice: data.basePrice,
        currency: data.currency,
        features: data.features || [],
        tiers: data.tiers || [],
        images: [],
        isActive: true,
      })
      .returning();

    res.status(201).json({
      success: true,
      message: 'Package created successfully',
      data: newPackage,
    });
  } catch (error) {
    next(error);
  }
});

// Update package
router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const packageId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = updatePackageSchema.parse(req.body);

    const [updatedPackage] = await db
      .update(packages)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(and(eq(packages.id, packageId), eq(packages.vendorId, vendorId)))
      .returning();

    if (!updatedPackage) {
      throw new ApiError(404, 'Package not found');
    }

    res.json({
      success: true,
      message: 'Package updated successfully',
      data: updatedPackage,
    });
  } catch (error) {
    next(error);
  }
});

// Delete package
router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const packageId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const result = await db
      .delete(packages)
      .where(and(eq(packages.id, packageId), eq(packages.vendorId, vendorId)))
      .returning();

    if (!result.length) {
      throw new ApiError(404, 'Package not found');
    }

    res.json({
      success: true,
      message: 'Package deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
