import { Router } from 'express';
import { db } from '../db/connection';
import { payments } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createPaymentSchema, updatePaymentSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

// Get all payments for vendor
router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const allPayments = await db
      .select()
      .from(payments)
      .where(eq(payments.vendorId, vendorId));

    res.json({
      success: true,
      data: allPayments,
    });
  } catch (error) {
    next(error);
  }
});

// Get single payment
router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const paymentId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const [payment] = await db
      .select()
      .from(payments)
      .where(and(eq(payments.id, paymentId), eq(payments.vendorId, vendorId)))
      .limit(1);

    if (!payment) {
      throw new ApiError(404, 'Payment not found');
    }

    res.json({
      success: true,
      data: payment,
    });
  } catch (error) {
    next(error);
  }
});

// Create new payment
router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = createPaymentSchema.parse(req.body);

    // Generate invoice number
    const invoiceNumber = `INV-${Date.now()}`;

    const [newPayment] = await db
      .insert(payments)
      .values({
        vendorId,
        clientId: data.clientId,
        amount: data.amount,
        status: data.status || 'pending',
        description: data.description,
        invoiceNumber,
        paymentDate: data.paymentDate ? new Date(data.paymentDate) : undefined,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      })
      .returning();

    res.status(201).json({
      success: true,
      message: 'Payment created successfully',
      data: newPayment,
    });
  } catch (error) {
    next(error);
  }
});

// Update payment
router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const paymentId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = updatePaymentSchema.parse(req.body);

    const [updatedPayment] = await db
      .update(payments)
      .set({
        ...data,
        paymentDate: data.paymentDate ? new Date(data.paymentDate) : undefined,
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        updatedAt: new Date(),
      })
      .where(and(eq(payments.id, paymentId), eq(payments.vendorId, vendorId)))
      .returning();

    if (!updatedPayment) {
      throw new ApiError(404, 'Payment not found');
    }

    res.json({
      success: true,
      message: 'Payment updated successfully',
      data: updatedPayment,
    });
  } catch (error) {
    next(error);
  }
});

// Delete payment
router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const paymentId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const result = await db
      .delete(payments)
      .where(and(eq(payments.id, paymentId), eq(payments.vendorId, vendorId)))
      .returning();

    if (!result.length) {
      throw new ApiError(404, 'Payment not found');
    }

    res.json({
      success: true,
      message: 'Payment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
