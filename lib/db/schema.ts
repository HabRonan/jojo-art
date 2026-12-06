import { boolean, date, integer, jsonb, pgTable, real, serial, text, timestamp } from 'drizzle-orm/pg-core';
import type { Img, SiteData } from '../types';

export const works = pgTable('works', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  status: text('status').notNull().default('available'),
  price: integer('price'),
  year: integer('year'),
  medium: text('medium').notNull().default(''),
  widthCm: real('width_cm'),
  heightCm: real('height_cm'),
  description: text('description').notNull().default(''),
  alt: text('alt').notNull().default(''),
  featured: boolean('featured').notNull().default(false),
  position: integer('position').notNull().default(0),
  sample: boolean('sample').notNull().default(false),
  images: jsonb('images').$type<Img[]>().notNull().default([]),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const exhibitions = pgTable('exhibitions', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  kind: text('kind').notNull().default('group'),
  venue: text('venue').notNull().default(''),
  city: text('city').notNull().default(''),
  startDate: date('start_date', { mode: 'string' }).notNull(),
  endDate: date('end_date', { mode: 'string' }),
  description: text('description').notNull().default(''),
  link: text('link').notNull().default(''),
  image: jsonb('image').$type<Img | null>(),
  sample: boolean('sample').notNull().default(false),
});

export const site = pgTable('site', {
  id: integer('id').primaryKey(),
  data: jsonb('data').$type<SiteData>().notNull(),
});

export const messages = pgTable('messages', {
  id: serial('id').primaryKey(),
  kind: text('kind').notNull(),
  name: text('name').notNull().default(''),
  email: text('email').notNull(),
  workSlug: text('work_slug'),
  body: text('body').notNull().default(''),
  handled: boolean('handled').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});
