import { unstable_cache } from 'next/cache';
import { asc, desc } from 'drizzle-orm';
import { getDb, schema } from './db';
import { defaultSite } from './db/seed';
import type { Exhibition, SiteData, Status, Work } from './types';

export const CONTENT_TAG = 'content';

export function toWork(r: typeof schema.works.$inferSelect): Work {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    status: r.status as Status,
    price: r.price,
    year: r.year,
    medium: r.medium,
    widthCm: r.widthCm,
    heightCm: r.heightCm,
    description: r.description,
    alt: r.alt,
    featured: r.featured,
    position: r.position,
    sample: r.sample,
    images: r.images ?? [],
  };
}

export function toExhibition(r: typeof schema.exhibitions.$inferSelect): Exhibition {
  return { ...r, kind: r.kind as Exhibition['kind'], image: r.image ?? null };
}

/** Direct reads, used by the admin so changes show immediately. */
export async function readWorks(): Promise<Work[]> {
  const db = await getDb();
  const rows = await db.select().from(schema.works).orderBy(asc(schema.works.position), desc(schema.works.id));
  return rows.map(toWork);
}

export async function readExhibitions(): Promise<Exhibition[]> {
  const db = await getDb();
  const rows = await db.select().from(schema.exhibitions).orderBy(desc(schema.exhibitions.startDate));
  return rows.map(toExhibition);
}

export async function readSite(): Promise<SiteData> {
  const db = await getDb();
  const [row] = await db.select().from(schema.site).limit(1);
  return { ...defaultSite, ...(row?.data ?? {}) };
}

// Public reads are cached and cleared whenever Josephine saves something in the admin.
const opts = { tags: [CONTENT_TAG], revalidate: 3600 };

export const getWorks = unstable_cache(
  async () => (await readWorks()).filter((w) => w.images.length > 0),
  ['works'],
  opts,
);
export const getExhibitions = unstable_cache(readExhibitions, ['exhibitions'], opts);
export const getSite = unstable_cache(readSite, ['site'], opts);

export async function readMessages() {
  const db = await getDb();
  const rows = await db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt));
  return rows.map((m) => ({ ...m, kind: m.kind as 'inquiry' | 'subscribe' | 'contact', createdAt: m.createdAt.toISOString() }));
}
