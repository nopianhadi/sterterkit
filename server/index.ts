import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import 'express-async-errors';
import { handleError } from './middleware/errorHandler';
import { authenticateToken } from './middleware/auth';
import authRoutes from './routes/auth';
import vendorRoutes from './routes/vendors';
import clientRoutes from './routes/clients';
import packageRoutes from './routes/packages';
import paymentRoutes from './routes/payments';
import addonRoutes from './routes/addons';
import voucherRoutes from './routes/vouchers';
import expenseRoutes from './routes/expenses';
import agendaRoutes from './routes/agendas';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/vendors', authenticateToken, vendorRoutes);
app.use('/api/clients', authenticateToken, clientRoutes);
app.use('/api/packages', authenticateToken, packageRoutes);
app.use('/api/payments', authenticateToken, paymentRoutes);
app.use('/api/addons', authenticateToken, addonRoutes);
app.use('/api/vouchers', authenticateToken, voucherRoutes);
app.use('/api/expenses', authenticateToken, expenseRoutes);
app.use('/api/agendas', authenticateToken, agendaRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handler
app.use(handleError);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
