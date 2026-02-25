import { Router } from 'express';
import { db } from '../db/connection';
import { clients } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { createClientSchema, updateClientSchema } from '../validation/schemas';
import { ApiError } from '../middleware/errorHandler';

const router = Router();

// Get all clients for vendor
router.get('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const allClients = await db
      .select()
      .from(clients)
      .where(eq(clients.vendorId, vendorId));

    res.json({
      success: true,
      data: allClients,
    });
  } catch (error) {
    next(error);
  }
});

// Get single client
router.get('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const clientId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const [client] = await db
      .select()
      .from(clients)
      .where(and(eq(clients.id, clientId), eq(clients.vendorId, vendorId)))
      .limit(1);

    if (!client) {
      throw new ApiError(404, 'Client not found');
    }

    res.json({
      success: true,
      data: client,
    });
  } catch (error) {
    next(error);
  }
});

// Create new client
router.post('/', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = createClientSchema.parse(req.body);

    const [newClient] = await db
      .insert(clients)
      .values({
        vendorId,
        ...data,
        weddingDate: data.weddingDate ? new Date(data.weddingDate) : undefined,
        status: 'lead',
        progress: 0,
        checklist: [],
      })
      .returning();

    res.status(201).json({
      success: true,
      message: 'Client created successfully',
      data: newClient,
    });
  } catch (error) {
    next(error);
  }
});

// Update client
router.put('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const clientId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const data = updateClientSchema.parse(req.body);

    const [updatedClient] = await db
      .update(clients)
      .set({
        ...data,
        weddingDate: data.weddingDate ? new Date(data.weddingDate) : undefined,
        updatedAt: new Date(),
      })
      .where(and(eq(clients.id, clientId), eq(clients.vendorId, vendorId)))
      .returning();

    if (!updatedClient) {
      throw new ApiError(404, 'Client not found');
    }

    res.json({
      success: true,
      message: 'Client updated successfully',
      data: updatedClient,
    });
  } catch (error) {
    next(error);
  }
});

// Delete client
router.delete('/:id', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const clientId = parseInt(req.params.id);

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    const result = await db
      .delete(clients)
      .where(and(eq(clients.id, clientId), eq(clients.vendorId, vendorId)))
      .returning();

    if (!result.length) {
      throw new ApiError(404, 'Client not found');
    }

    res.json({
      success: true,
      message: 'Client deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

// Update client progress
router.patch('/:id/progress', authenticateToken, async (req: AuthRequest, res, next) => {
  try {
    const vendorId = req.vendorId;
    const clientId = parseInt(req.params.id);
    const { progress } = req.body;

    if (!vendorId) {
      throw new ApiError(400, 'Vendor ID not found');
    }

    if (progress < 0 || progress > 100) {
      throw new ApiError(400, 'Progress must be between 0 and 100');
    }

    const [updatedClient] = await db
      .update(clients)
      .set({ progress, updatedAt: new Date() })
      .where(and(eq(clients.id, clientId), eq(clients.vendorId, vendorId)))
      .returning();

    if (!updatedClient) {
      throw new ApiError(404, 'Client not found');
    }

    res.json({
      success: true,
      message: 'Client progress updated successfully',
      data: updatedClient,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
