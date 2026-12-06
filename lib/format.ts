import type { Status } from './types';

export function formatPrice(price: number | null, currency: string): string {
  if (price == null) return 'Price on request';
  return new Intl.NumberFormat('en', { style: 'currency', currency, maximumFractionDigits: 0 }).format(price);
}

export function statusLabel(status: Status): string {
  return { available: 'Available', reserved: 'Reserved', sold: 'Sold', nfs: 'Not for sale' }[status];
}

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(d);

/** "1 Sep to 15 Nov 2026", "12 Mar 2026", "28 Dec 2026 to 14 Feb 2027" */
export function formatRange(start: string, end?: string | null): string {
  const s = day(start);
  if (!end || end === start) return fmt(s, { day: 'numeric', month: 'short', year: 'numeric' });
  const e = day(end);
  const same = s.getUTCFullYear() === e.getUTCFullYear();
  const left = fmt(s, same ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' });
  return `${left} to ${fmt(e, { day: 'numeric', month: 'short', year: 'numeric' })}`;
}

export function formatSize(w: number | null, h: number | null): string {
  if (!w || !h) return '';
  const inch = (cm: number) => Math.round((cm / 2.54) * 10) / 10;
  return `${w} × ${h} cm (${inch(w)} × ${inch(h)} in)`;
}

export function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'work'
  );
}

/** A soft wash of the work's own colour, used behind each image. */
export function mat(color: string | undefined): string {
  return `color-mix(in oklab, ${color || '#d8d4cc'} 14%, #fbfbf9)`;
}

/** A deep version of the work's colour, used behind the full-screen viewer. */
export function deep(color: string | undefined): string {
  return `color-mix(in oklab, ${color || '#6b665d'} 22%, #0f0e0d)`;
}

export const today = () => new Date().toISOString().slice(0, 10);
