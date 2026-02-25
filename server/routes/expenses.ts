import { Router } from 'express';
import { db } from '../db/connection';
import { expenses } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createExpenseSchema, updateExpenseSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const allExpenses = await db.select().from(expenses).where(eq(expenses.vendorId, req.vendorId));
    res.json({ success: true, data: allExpenses });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const [expense] = await db.select().from(expenses)
      .where(and(eq(expenses.id, parseInt(req.params.id)), eq(expenses.vendorId, req.vendorId))).limit(1);
    if (!expense) throw new ApiError(404, 'Expense not found');
    res.json({ success: true, data: expense });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = createExpenseSchema.parse(req.body);
    const [newExpense] = await db.insert(expenses).values({
      vendorId: req.vendorId,
      ...data,
      date: data.date ? new Date(data.date) : new Date(),
    }).returning();
    res.status(201).json({ success: true, message: 'Expense created', data: newExpense });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = updateExpenseSchema.parse(req.body);
    const [updated] = await db.update(expenses).set({
      ...data,
      date: data.date ? new Date(data.date) : undefined,
      updatedAt: new Date(),
    }).where(and(eq(expenses.id, parseInt(req.params.id)), eq(expenses.vendorId, req.vendorId))).returning();
    if (!updated) throw new ApiError(404, 'Expense not found');
    res.json({ success: true, message: 'Expense updated', data: updated });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const result = await db.delete(expenses)
      .where(and(eq(expenses.id, parseInt(req.params.id)), eq(expenses.vendorId, req.vendorId))).returning();
    if (!result.length) throw new ApiError(404, 'Expense not found');
    res.json({ success: true, message: 'Expense deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
