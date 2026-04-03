import { pgTable, serial, varchar, timestamp, boolean, integer, text } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  role: varchar('role', { length: 50 }).notNull(),
  name: varchar('name', { length: 255 }),
  phone: varchar('phone', { length: 20 }),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const landlords = pgTable('landlords', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  companyName: varchar('company_name', { length: 255 }),
  taxId: varchar('tax_id', { length: 100 }),
  address: varchar('address', { length: 500 }),
});

export const properties = pgTable('properties', {
  id: serial('id').primaryKey(),
  landlordId: integer('landlord_id').references(() => landlords.id),
  name: varchar('name', { length: 255 }).notNull(),
  address: varchar('address', { length: 500 }).notNull(),
  city: varchar('city', { length: 100 }),
  totalUnits: integer('total_units').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const units = pgTable('units', {
  id: serial('id').primaryKey(),
  propertyId: integer('property_id').references(() => properties.id),
  unitNumber: varchar('unit_number', { length: 50 }).notNull(),
  floor: integer('floor'),
  bedrooms: integer('bedrooms'),
  bathrooms: integer('bathrooms'),
  rent: integer('rent'),
  status: varchar('status', { length: 50 }).default('vacant'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const tenants = pgTable('tenants', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  unitId: integer('unit_id').references(() => units.id),
  leaseStart: timestamp('lease_start'),
  leaseEnd: timestamp('lease_end'),
  deposit: integer('deposit'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const invitations = pgTable('invitations', {
  id: serial('id').primaryKey(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  landlordId: integer('landlord_id').references(() => landlords.id),
  unitId: integer('unit_id').references(() => units.id),
  email: varchar('email', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  used: boolean('used').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id),
  amount: integer('amount').notNull(),
  month: integer('month'),
  year: integer('year'),
  status: varchar('status', { length: 50 }).default('pending'),
  transactionId: varchar('transaction_id', { length: 255 }),
  receiptUrl: varchar('receipt_url', { length: 500 }),
  paidAt: timestamp('paid_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const messages = pgTable('messages', {
  id: serial('id').primaryKey(),
  fromUserId: integer('from_user_id').references(() => users.id),
  toUserId: integer('to_user_id').references(() => users.id),
  subject: varchar('subject', { length: 255 }),
  content: text('content'),
  type: varchar('type', { length: 50 }).default('manual'),
  read: boolean('read').default(false),
  createdAt: timestamp('created_at').defaultNow(),
});