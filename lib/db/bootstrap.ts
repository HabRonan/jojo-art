import { sql } from 'drizzle-orm';
import type { PgDatabase } from 'drizzle-orm/pg-core';
import fs from 'node:fs';
import path from 'node:path';
import { exhibitions, site, works } from './schema';
import { defaultSite, sampleWorks } from './seed';
import type { Img } from '../types';

type AnyDb = PgDatabase<any, any>;

const TABLES = [
  `CREATE TABLE IF NOT EXISTS works (
    id serial PRIMARY KEY, slug text NOT NULL UNIQUE, title text NOT NULL,
    status text NOT NULL DEFAULT 'available', price integer, year integer,
    medium text NOT NULL DEFAULT '', width_cm real, height_cm real,
    description text NOT NULL DEFAULT '', alt text NOT NULL DEFAULT '',
    featured boolean NOT NULL DEFAULT false, position integer NOT NULL DEFAULT 0,
    sample boolean NOT NULL DEFAULT false, images jsonb NOT NULL DEFAULT '[]'::jsonb,
    created_at timestamptz NOT NULL DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS exhibitions (
    id serial PRIMARY KEY, title text NOT NULL, kind text NOT NULL DEFAULT 'group',
    venue text NOT NULL DEFAULT '', city text NOT NULL DEFAULT '',
    start_date date NOT NULL, end_date date, description text NOT NULL DEFAULT '',
    link text NOT NULL DEFAULT '', image jsonb, sample boolean NOT NULL DEFAULT false)`,
  `CREATE TABLE IF NOT EXISTS site (id integer PRIMARY KEY, data jsonb NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS messages (
    id serial PRIMARY KEY, kind text NOT NULL, name text NOT NULL DEFAULT '',
    email text NOT NULL, work_slug text, body text NOT NULL DEFAULT '',
    handled boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`,
];

/** Reads a sample image's size and colour from the small meta file written by the sample generator. */
function sampleImg(file: string): Img {
  const meta = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/samples/meta.json'), 'utf8'));
  const m = meta[file];
  return { url: `/samples/${file}.jpg`, w: m.w, h: m.h, blur: m.blur, color: m.color };
}

/**
 * Creates the tables on first run and fills an empty database with sample content.
 * Safe to run on every cold start: every statement is idempotent.
 */
export async function bootstrap(db: AnyDb) {
  for (const stmt of TABLES) await db.execute(sql.raw(stmt));

  // The site row is the gate: only the process that inserts it seeds the rest.
  const inserted = await db
    .insert(site)
    .values({ id: 1, data: defaultSite })
    .onConflictDoNothing()
    .returning({ id: site.id });
  if (inserted.length === 0) return;

  await db.insert(exhibitions).values({
    title: 'Ready to Be Seen n.1',
    kind: 'group',
    venue: 'BIASA Art Ubud',
    city: 'Ubud, Bali',
    startDate: '2026-09-01',
    endDate: '2026-11-15',
    description:
      'The first of a nine-exhibition series presenting artists and practices new to the public eye, shown alongside Jasmine Ansori.',
    link: 'https://bali.com/news/press-releases/ready-to-be-seen-n-1/',
    image: null,
    sample: false,
  });

  try {
    await db.insert(works).values(
      sampleWorks.map((w, i) => ({
        slug: w.slug,
        title: w.title,
        status: w.status,
        price: w.price,
        year: w.year,
        medium: w.medium,
        widthCm: w.widthCm,
        heightCm: w.heightCm,
        featured: w.featured,
        position: i,
        sample: true,
        alt: 'Placeholder painting. Replace it with a photograph of the real work.',
        images: [sampleImg(w.file)],
      })),
    );
  } catch {
    // Sample images are optional; an empty gallery is still valid.
  }
}
