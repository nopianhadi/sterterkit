import { Router } from 'express';
import { db } from '../db/connection';
import { vouchers } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createVoucherSchema, updateVoucherSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const allVouchers = await db.select().from(vouchers).where(eq(vouchers.vendorId, req.vendorId));
    res.json({ success: true, data: allVouchers });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const [voucher] = await db.select().from(vouchers)
      .where(and(eq(vouchers.id, parseInt(req.params.id)), eq(vouchers.vendorId, req.vendorId))).limit(1);
    if (!voucher) throw new ApiError(404, 'Voucher not found');
    res.json({ success: true, data: voucher });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = createVoucherSchema.parse(req.body);
    const [newVoucher] = await db.insert(vouchers).values({
      vendorId: req.vendorId,
      ...data,
      expiryDate: data.expiryDate ? new Date(data.expiryDate) : undefined,
      usageCount: 0,
      isActive: true,
    }).returning();
    res.status(201).json({ success: true, message: 'Voucher created', data: newVoucher });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = updateVoucherSchema.parse(req.body);
    const [updated] = await db.update(vouchers).set({
      ...data,
      expiryDate: data.expiryDate ? new Date(data.expiryDate) : undefined,
      updatedAt: new Date(),
    }).where(and(eq(vouchers.id, parseInt(req.params.id)), eq(vouchers.vendorId, req.vendorId))).returning();
    if (!updated) throw new ApiError(404, 'Voucher not found');
    res.json({ success: true, message: 'Voucher updated', data: updated });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const result = await db.delete(vouchers)
      .where(and(eq(vouchers.id, parseInt(req.params.id)), eq(vouchers.vendorId, req.vendorId))).returning();
    if (!result.length) throw new ApiError(404, 'Voucher not found');
    res.json({ success: true, message: 'Voucher deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
