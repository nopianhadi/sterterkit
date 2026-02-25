import { z } from 'zod';

// Auth Schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
  companyName: z.string().min(1, 'Company name is required'),
  category: z.enum([
    'catering',
    'photography',
    'videography',
    'florist',
    'decoration',
    'venue',
    'music',
    'makeup',
    'invitation',
    'transportation',
    'other',
  ]),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Vendor Schemas
export const updateVendorSchema = z.object({
  companyName: z.string().optional(),
  category: z.string().optional(),
  description: z.string().optional(),
  phoneNumber: z.string().optional(),
  whatsappNumber: z.string().optional(),
  website: z.string().optional(),
  instagram: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  minBudget: z.string().optional(),
  maxBudget: z.string().optional(),
});

// Client Schemas
export const createClientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  weddingDate: z.string().datetime().optional(),
  eventName: z.string().optional(),
  partnerName: z.string().optional(),
  budget: z.string().optional(),
  notes: z.string().optional(),
});

export const updateClientSchema = createClientSchema.partial();

// Package Schemas
export const createPackageSchema = z.object({
  name: z.string().min(1, 'Package name is required'),
  description: z.string().optional(),
  basePrice: z.string().min(1, 'Base price is required'),
  currency: z.string().default('INR'),
  features: z.array(z.string()).optional(),
  tiers: z.array(z.object({
    name: z.string(),
    price: z.string(),
  })).optional(),
});

export const updatePackageSchema = createPackageSchema.partial();

// Addon Schemas
export const createAddonSchema = z.object({
  packageId: z.number().optional(),
  name: z.string().min(1, 'Add-on name is required'),
  description: z.string().optional(),
  price: z.string().min(1, 'Price is required'),
});

export const updateAddonSchema = createAddonSchema.partial();

// Payment Schemas
export const createPaymentSchema = z.object({
  clientId: z.number().min(1, 'Client ID is required'),
  amount: z.string().min(1, 'Amount is required'),
  status: z.enum(['pending', 'completed', 'failed', 'refunded']).optional(),
  paymentDate: z.string().datetime().optional(),
  dueDate: z.string().datetime().optional(),
  description: z.string().optional(),
});

export const updatePaymentSchema = createPaymentSchema.partial();

// Expense Schemas
export const createExpenseSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  amount: z.string().min(1, 'Amount is required'),
  category: z.string().min(1, 'Category is required'),
  date: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export const updateExpenseSchema = createExpenseSchema.partial();

// Agenda Schemas
export const createAgendaSchema = z.object({
  clientId: z.number().min(1, 'Client ID is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  date: z.string().datetime('Invalid date format'),
  location: z.string().optional(),
});

export const updateAgendaSchema = createAgendaSchema.partial();

// Voucher Schemas
export const createVoucherSchema = z.object({
  code: z.string().min(1, 'Voucher code is required'),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.string().min(1, 'Discount value is required'),
  maxUsage: z.number().optional(),
  expiryDate: z.string().datetime().optional(),
});

export const updateVoucherSchema = createVoucherSchema.partial();

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateVendorInput = z.infer<typeof updateVendorSchema>;
export type CreateClientInput = z.infer<typeof createClientSchema>;
export type UpdateClientInput = z.infer<typeof updateClientSchema>;
export type CreatePackageInput = z.infer<typeof createPackageSchema>;
export type UpdatePackageInput = z.infer<typeof updatePackageSchema>;
export type CreateAddonInput = z.infer<typeof createAddonSchema>;
export type UpdateAddonInput = z.infer<typeof updateAddonSchema>;
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
export type UpdatePaymentInput = z.infer<typeof updatePaymentSchema>;
export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
export type UpdateExpenseInput = z.infer<typeof updateExpenseSchema>;
export type CreateAgendaInput = z.infer<typeof createAgendaSchema>;
export type UpdateAgendaInput = z.infer<typeof updateAgendaSchema>;
export type CreateVoucherInput = z.infer<typeof createVoucherSchema>;
export type UpdateVoucherInput = z.infer<typeof updateVoucherSchema>;
