'use server';

import { and, asc, eq, ne, sql } from 'drizzle-orm';
import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { endSession, passwordMatches, requireAdmin, startSession } from '@/lib/auth';
import { CONTENT_TAG, readSite } from '@/lib/content';
import { getDb, schema } from '@/lib/db';
import { slugify } from '@/lib/format';
import type { CvRow, Img, SiteData, Status } from '@/lib/types';

const { works, exhibitions, site, messages } = schema;

function refresh() {
  revalidateTag(CONTENT_TAG);
  revalidatePath('/', 'layout');
}

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
function num(f: FormData, k: string): number | null {
  const v = str(f, k).replace(',', '.');
  if (v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
function img(v: unknown): Img | null {
  const o = v as Img;
  return o && typeof o.url === 'string' && o.url ? { url: o.url, w: Number(o.w) || 1200, h: Number(o.h) || 1500, blur: String(o.blur ?? ''), color: String(o.color ?? '#d8d4cc') } : null;
}
function imgList(raw: string): Img[] {
  try {
    const a = JSON.parse(raw);
    return Array.isArray(a) ? (a.map(img).filter(Boolean) as Img[]) : [];
  } catch {
    return [];
  }
}
function oneImg(raw: string): Img | null {
  try {
    return img(JSON.parse(raw));
  } catch {
    return null;
  }
}

/* ------------------------------ session ------------------------------ */

export async function loginAction(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  await new Promise((r) => setTimeout(r, 450)); // slows down password guessing
  if (!passwordMatches(String(form.get('password') ?? ''))) return { error: 'That password is not right.' };
  await startSession();
  redirect('/admin');
}

export async function logoutAction() {
  await endSession();
  redirect('/admin/login');
}

/* ------------------------------- works ------------------------------- */

async function uniqueSlug(base: string, exceptId?: number) {
  const db = await getDb();
  let slug = base;
  for (let n = 2; ; n++) {
    const clash = await db
      .select({ id: works.id })
      .from(works)
      .where(exceptId ? and(eq(works.slug, slug), ne(works.id, exceptId)) : eq(works.slug, slug))
      .limit(1);
    if (clash.length === 0) return slug;
    slug = `${base}-${n}`;
  }
}

export async function saveWork(form: FormData) {
  await requireAdmin();
  const db = await getDb();
  const id = Number(form.get('id')) || null;
  const title = str(form, 'title');
  const images = imgList(String(form.get('images') ?? '[]'));
  const back = id ? `/admin/works/${id}` : '/admin/works/new';

  if (!title) redirect(`${back}?error=${encodeURIComponent('Give the work a title.')}`);
  if (images.length === 0) redirect(`${back}?error=${encodeURIComponent('Add at least one photo of the work.')}`);

  const status = (['available', 'reserved', 'sold', 'nfs'].includes(str(form, 'status')) ? str(form, 'status') : 'available') as Status;
  const values = {
    title,
    status,
    price: num(form, 'price'),
    year: num(form, 'year'),
    medium: str(form, 'medium'),
    widthCm: num(form, 'widthCm'),
    heightCm: num(form, 'heightCm'),
    description: str(form, 'description'),
    alt: str(form, 'alt'),
    featured: form.get('featured') === 'on',
    images,
  };

  if (id) {
    await db.update(works).set({ ...values, sample: false }).where(eq(works.id, id));
  } else {
    const [{ min }] = await db.select({ min: sql<number>`coalesce(min(${works.position}), 0)` }).from(works);
    await db.insert(works).values({ ...values, slug: await uniqueSlug(slugify(title)), position: Number(min) - 1 });
  }
  refresh();
  redirect('/admin/works?saved=1');
}

export async function deleteWork(form: FormData) {
  await requireAdmin();
  await (await getDb()).delete(works).where(eq(works.id, Number(form.get('id'))));
  refresh();
  redirect('/admin/works?deleted=1');
}

export async function setWorkStatus(id: number, status: Status) {
  await requireAdmin();
  await (await getDb()).update(works).set({ status }).where(eq(works.id, id));
  refresh();
}

export async function setWorkFeatured(id: number, featured: boolean) {
  await requireAdmin();
  await (await getDb()).update(works).set({ featured }).where(eq(works.id, id));
  refresh();
}

export async function reorderWorks(ids: number[]) {
  await requireAdmin();
  const db = await getDb();
  await Promise.all(ids.map((id, i) => db.update(works).set({ position: i }).where(eq(works.id, id))));
  refresh();
}

export async function removeSamples() {
  await requireAdmin();
  const db = await getDb();
  await db.delete(works).where(eq(works.sample, true));
  await db.delete(exhibitions).where(eq(exhibitions.sample, true));
  refresh();
  redirect('/admin/works?saved=1');
}

/* ---------------------------- exhibitions ---------------------------- */

export async function saveExhibition(form: FormData) {
  await requireAdmin();
  const db = await getDb();
  const id = Number(form.get('id')) || null;
  const back = id ? `/admin/exhibitions/${id}` : '/admin/exhibitions/new';
  const title = str(form, 'title');
  const startDate = str(form, 'startDate');
  if (!title) redirect(`${back}?error=${encodeURIComponent('Give the exhibition a title.')}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) redirect(`${back}?error=${encodeURIComponent('Choose the opening date.')}`);
  const endDate = /^\d{4}-\d{2}-\d{2}$/.test(str(form, 'endDate')) ? str(form, 'endDate') : null;
  const link = str(form, 'link');

  const values = {
    title,
    kind: ['group', 'solo', 'other'].includes(str(form, 'kind')) ? str(form, 'kind') : 'group',
    venue: str(form, 'venue'),
    city: str(form, 'city'),
    startDate,
    endDate,
    description: str(form, 'description'),
    link: link && !/^https?:\/\//i.test(link) ? `https://${link}` : link,
    image: oneImg(String(form.get('image') ?? 'null')),
    sample: false,
  };
  if (id) await db.update(exhibitions).set(values).where(eq(exhibitions.id, id));
  else await db.insert(exhibitions).values(values);
  refresh();
  redirect('/admin/exhibitions?saved=1');
}

export async function deleteExhibition(form: FormData) {
  await requireAdmin();
  await (await getDb()).delete(exhibitions).where(eq(exhibitions.id, Number(form.get('id'))));
  refresh();
  redirect('/admin/exhibitions?deleted=1');
}

/* ------------------------------- site -------------------------------- */

export async function saveSite(form: FormData) {
  await requireAdmin();
  const db = await getDb();
  const current = await readSite();
  let cv: CvRow[] = [];
  try {
    cv = (JSON.parse(String(form.get('cv') ?? '[]')) as CvRow[])
      .map((r) => ({ year: String(r.year ?? '').trim(), text: String(r.text ?? '').trim() }))
      .filter((r) => r.text);
  } catch {}
  const data: SiteData = {
    ...current,
    artistName: str(form, 'artistName') || current.artistName,
    tagline: str(form, 'tagline'),
    location: str(form, 'location'),
    bio: String(form.get('bio') ?? '').trim(),
    statement: String(form.get('statement') ?? '').trim(),
    pullQuote: str(form, 'pullQuote'),
    portrait: oneImg(String(form.get('portrait') ?? 'null')),
    currency: ['USD', 'IDR', 'EUR', 'SGD', 'AUD', 'GBP'].includes(str(form, 'currency')) ? str(form, 'currency') : 'USD',
    email: str(form, 'email'),
    whatsapp: str(form, 'whatsapp').replace(/\D/g, ''),
    instagram: str(form, 'instagram').replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, ''),
    cv,
  };
  await db.insert(site).values({ id: 1, data }).onConflictDoUpdate({ target: site.id, set: { data } });
  refresh();
  redirect('/admin/site?saved=1');
}

/* ------------------------------ messages ----------------------------- */

export async function setHandled(id: number, handled: boolean) {
  await requireAdmin();
  await (await getDb()).update(messages).set({ handled }).where(eq(messages.id, id));
  revalidatePath('/admin', 'layout');
}

export async function deleteMessage(id: number) {
  await requireAdmin();
  await (await getDb()).delete(messages).where(eq(messages.id, id));
  revalidatePath('/admin', 'layout');
}

export async function listWorkIdsInOrder() {
  await requireAdmin();
  return (await (await getDb()).select({ id: works.id }).from(works).orderBy(asc(works.position))).map((r) => r.id);
}
