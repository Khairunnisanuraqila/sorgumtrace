import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  name: text('name'),
  role: text('role').default('User'),
  phone: text('phone'),
  address: text('address'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  category: text('category'),
  weight: text('weight'),
  imageUrl: text('image_url'),
  farmerId: integer('farmer_id').references(() => users.id),
  harvestDate: timestamp('harvest_date'),
  batchNumber: text('batch_number').unique(),
  status: text('status'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const product_journey = pgTable('product_journey', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').references(() => products.id).notNull(),
  stage: text('stage').notNull(),
  description: text('description'),
  date: timestamp('date').defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  farmer: one(users, {
    fields: [products.farmerId],
    references: [users.id],
  }),
  journey: many(product_journey),
}));
