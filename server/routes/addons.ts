import { Router } from 'express';
import { db } from '../db/connection';
import { addons } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createAddonSchema, updateAddonSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const allAddons = await db.select().from(addons).where(eq(addons.vendorId, req.vendorId));
    res.json({ success: true, data: allAddons });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const [addon] = await db.select().from(addons)
      .where(and(eq(addons.id, parseInt(req.params.id)), eq(addons.vendorId, req.vendorId))).limit(1);
    if (!addon) throw new ApiError(404, 'Addon not found');
    res.json({ success: true, data: addon });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = createAddonSchema.parse(req.body);
    const [newAddon] = await db.insert(addons).values({
      vendorId: req.vendorId,
      ...data,
      isActive: true,
    }).returning();
    res.status(201).json({ success: true, message: 'Addon created', data: newAddon });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = updateAddonSchema.parse(req.body);
    const [updated] = await db.update(addons).set({
      ...data,
      updatedAt: new Date(),
    }).where(and(eq(addons.id, parseInt(req.params.id)), eq(addons.vendorId, req.vendorId))).returning();
    if (!updated) throw new ApiError(404, 'Addon not found');
    res.json({ success: true, message: 'Addon updated', data: updated });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const result = await db.delete(addons)
      .where(and(eq(addons.id, parseInt(req.params.id)), eq(addons.vendorId, req.vendorId))).returning();
    if (!result.length) throw new ApiError(404, 'Addon not found');
    res.json({ success: true, message: 'Addon deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
