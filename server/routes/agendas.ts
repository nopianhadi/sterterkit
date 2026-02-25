import { Router } from 'express';
import { db } from '../db/connection';
import { agendas } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createAgendaSchema, updateAgendaSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const allAgendas = await db.select().from(agendas).where(eq(agendas.vendorId, req.vendorId));
    res.json({ success: true, data: allAgendas });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const [agenda] = await db.select().from(agendas)
      .where(and(eq(agendas.id, parseInt(req.params.id)), eq(agendas.vendorId, req.vendorId))).limit(1);
    if (!agenda) throw new ApiError(404, 'Agenda not found');
    res.json({ success: true, data: agenda });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = createAgendaSchema.parse(req.body);
    const [newAgenda] = await db.insert(agendas).values({
      vendorId: req.vendorId,
      ...data,
      date: new Date(data.date),
    }).returning();
    res.status(201).json({ success: true, message: 'Agenda created', data: newAgenda });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const data = updateAgendaSchema.parse(req.body);
    const [updated] = await db.update(agendas).set({
      ...data,
      date: data.date ? new Date(data.date) : undefined,
      updatedAt: new Date(),
    }).where(and(eq(agendas.id, parseInt(req.params.id)), eq(agendas.vendorId, req.vendorId))).returning();
    if (!updated) throw new ApiError(404, 'Agenda not found');
    res.json({ success: true, message: 'Agenda updated', data: updated });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    if (!req.vendorId) throw new ApiError(400, 'Vendor ID not found');
    const result = await db.delete(agendas)
      .where(and(eq(agendas.id, parseInt(req.params.id)), eq(agendas.vendorId, req.vendorId))).returning();
    if (!result.length) throw new ApiError(404, 'Agenda not found');
    res.json({ success: true, message: 'Agenda deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
