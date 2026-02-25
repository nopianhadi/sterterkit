import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  numeric,
  integer,
  boolean,
  json,
  pgEnum,
  uniqueIndex,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['vendor', 'client', 'admin']);
export const vendorCategoryEnum = pgEnum('vendor_category', [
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
]);
export const paymentStatusEnum = pgEnum('payment_status', [
  'pending',
  'completed',
  'failed',
  'refunded',
]);
export const clientStatusEnum = pgEnum('client_status', [
  'lead',
  'active',
  'completed',
  'cancelled',
]);

// Users Table
export const users = pgTable(
  'users',
  {
    id: serial('id').primaryKey(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    role: userRoleEnum('role').notNull().default('vendor'),
    vendorId: integer('vendor_id'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: uniqueIndex('users_email_idx').on(table.email),
  })
);

// Vendors Table
export const vendors = pgTable('vendors', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull(),
  companyName: varchar('company_name', { length: 255 }).notNull(),
  category: vendorCategoryEnum('category').notNull(),
  description: text('description'),
  phoneNumber: varchar('phone_number', { length: 20 }),
  whatsappNumber: varchar('whatsapp_number', { length: 20 }),
  email: varchar('email', { length: 255 }).notNull(),
  website: varchar('website', { length: 255 }),
  instagram: varchar('instagram', { length: 255 }),
  address: text('address'),
  city: varchar('city', { length: 100 }),
  state: varchar('state', { length: 100 }),
  zipCode: varchar('zip_code', { length: 20 }),
  bankName: varchar('bank_name', { length: 255 }),
  accountNumber: varchar('account_number', { length: 255 }),
  accountHolderName: varchar('account_holder_name', { length: 255 }),
  ifscCode: varchar('ifsc_code', { length: 20 }),
  minBudget: numeric('min_budget', { precision: 15, scale: 2 }),
  maxBudget: numeric('max_budget', { precision: 15, scale: 2 }),
  isVerified: boolean('is_verified').default(false),
  isActive: boolean('is_active').default(true),
  logoUrl: varchar('logo_url', { length: 255 }),
  coverImageUrl: varchar('cover_image_url', { length: 255 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Clients Table
export const clients = pgTable('clients', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phoneNumber: varchar('phone_number', { length: 20 }).notNull(),
  weddingDate: timestamp('wedding_date'),
  eventName: varchar('event_name', { length: 255 }),
  partnerName: varchar('partner_name', { length: 255 }),
  status: clientStatusEnum('status').notNull().default('lead'),
  budget: numeric('budget', { precision: 15, scale: 2 }),
  notes: text('notes'),
  progress: integer('progress').default(0),
  checklist: json('checklist').default('[]'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Packages Table
export const packages = pgTable('packages', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  basePrice: numeric('base_price', { precision: 15, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 3 }).default('INR'),
  features: json('features').default('[]'),
  tiers: json('tiers').default('[]'),
  images: json('images').default('[]'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Add-ons Table
export const addons = pgTable('addons', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  packageId: integer('package_id'),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  price: numeric('price', { precision: 15, scale: 2 }).notNull(),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Payments Table
export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  clientId: integer('client_id').notNull(),
  amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
  status: paymentStatusEnum('status').notNull().default('pending'),
  paymentDate: timestamp('payment_date'),
  dueDate: timestamp('due_date'),
  description: varchar('description', { length: 255 }),
  invoiceNumber: varchar('invoice_number', { length: 100 }).unique(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Expenses Table
export const expenses = pgTable('expenses', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  description: varchar('description', { length: 255 }).notNull(),
  amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  date: timestamp('date').notNull().defaultNow(),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Agendas/Events Table
export const agendas = pgTable('agendas', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  clientId: integer('client_id').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  date: timestamp('date').notNull(),
  location: varchar('location', { length: 255 }),
  isCompleted: boolean('is_completed').default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Vouchers Table
export const vouchers = pgTable('vouchers', {
  id: serial('id').primaryKey(),
  vendorId: integer('vendor_id').notNull(),
  code: varchar('code', { length: 50 }).notNull().unique(),
  discountType: varchar('discount_type', { length: 20 }).notNull(), // 'percentage' or 'fixed'
  discountValue: numeric('discount_value', { precision: 10, scale: 2 }).notNull(),
  maxUsage: integer('max_usage'),
  usageCount: integer('usage_count').default(0),
  expiryDate: timestamp('expiry_date'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  vendor: one(vendors, {
    fields: [users.vendorId],
    references: [vendors.id],
  }),
}));

export const vendorsRelations = relations(vendors, ({ one, many }) => ({
  user: one(users, {
    fields: [vendors.userId],
    references: [users.id],
  }),
  clients: many(clients),
  packages: many(packages),
  addons: many(addons),
  payments: many(payments),
  expenses: many(expenses),
  agendas: many(agendas),
  vouchers: many(vouchers),
}));

export const clientsRelations = relations(clients, ({ one, many }) => ({
  vendor: one(vendors, {
    fields: [clients.vendorId],
    references: [vendors.id],
  }),
  payments: many(payments),
  agendas: many(agendas),
}));

export const packagesRelations = relations(packages, ({ one, many }) => ({
  vendor: one(vendors, {
    fields: [packages.vendorId],
    references: [vendors.id],
  }),
  addons: many(addons),
}));

export const addonsRelations = relations(addons, ({ one }) => ({
  vendor: one(vendors, {
    fields: [addons.vendorId],
    references: [vendors.id],
  }),
  package: one(packages, {
    fields: [addons.packageId],
    references: [packages.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  vendor: one(vendors, {
    fields: [payments.vendorId],
    references: [vendors.id],
  }),
  client: one(clients, {
    fields: [payments.clientId],
    references: [clients.id],
  }),
}));

export const expensesRelations = relations(expenses, ({ one }) => ({
  vendor: one(vendors, {
    fields: [expenses.vendorId],
    references: [vendors.id],
  }),
}));

export const agendasRelations = relations(agendas, ({ one }) => ({
  vendor: one(vendors, {
    fields: [agendas.vendorId],
    references: [vendors.id],
  }),
  client: one(clients, {
    fields: [agendas.clientId],
    references: [clients.id],
  }),
}));

export const vouchersRelations = relations(vouchers, ({ one }) => ({
  vendor: one(vendors, {
    fields: [vouchers.vendorId],
    references: [vendors.id],
  }),
}));

// Type exports
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Vendor = typeof vendors.$inferSelect;
export type NewVendor = typeof vendors.$inferInsert;

export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;

export type Package = typeof packages.$inferSelect;
export type NewPackage = typeof packages.$inferInsert;

export type Addon = typeof addons.$inferSelect;
export type NewAddon = typeof addons.$inferInsert;

export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;

export type Expense = typeof expenses.$inferSelect;
export type NewExpense = typeof expenses.$inferInsert;

export type Agenda = typeof agendas.$inferSelect;
export type NewAgenda = typeof agendas.$inferInsert;

export type Voucher = typeof vouchers.$inferSelect;
export type NewVoucher = typeof vouchers.$inferInsert;
