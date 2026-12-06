'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { reorderWorks, setWorkFeatured, setWorkStatus } from '@/app/admin/actions';
import { formatPrice } from '@/lib/format';
import type { Status, Work } from '@/lib/types';

const statuses: { value: Status; label: string }[] = [
  { value: 'available', label: 'Available' },
  { value: 'reserved', label: 'Reserved' },
  { value: 'sold', label: 'Sold' },
];

export default function WorkRows({ initial, currency }: { initial: Work[]; currency: string }) {
  const [works, setWorks] = useState(initial);
  const [dragging, setDragging] = useState<number | null>(null);
  const [, start] = useTransition();

  function commit(next: Work[]) {
    setWorks(next);
    start(() => reorderWorks(next.map((w) => w.id)));
  }
  function move(from: number, to: number) {
    if (to < 0 || to >= works.length || from === to) return;
    const next = [...works];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    commit(next);
  }
  function status(id: number, s: Status) {
    setWorks((cur) => cur.map((w) => (w.id === id ? { ...w, status: s } : w)));
    start(() => setWorkStatus(id, s));
  }
  function feature(id: number, f: boolean) {
    setWorks((cur) => cur.map((w) => (w.id === id ? { ...w, featured: f } : w)));
    start(() => setWorkFeatured(id, f));
  }

  if (works.length === 0) {
    return <p className="border border-hairline bg-white p-8 text-graphite">No works yet. Choose “Add a work” to upload the first one.</p>;
  }

  return (
    <ul className="grid gap-3">
      {works.map((w, i) => (
        <li
          key={w.id}
          draggable
          onDragStart={() => setDragging(i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragging !== null) move(dragging, i);
            setDragging(null);
          }}
          onDragEnd={() => setDragging(null)}
          className={`grid gap-4 border border-hairline bg-white p-3 sm:grid-cols-[5rem_1fr_auto] sm:items-center ${dragging === i ? 'opacity-40' : ''}`}
        >
          <Link href={`/admin/works/${w.id}`} className="relative block aspect-square w-20 bg-wall">
            {w.images[0] && <Image src={w.images[0].url} alt="" fill sizes="80px" className="object-contain" />}
          </Link>

          <div className="min-w-0">
            <Link href={`/admin/works/${w.id}`} className="font-serif text-xl font-light italic hover:underline">
              {w.title}
            </Link>
            <p className="text-sm text-graphite">
              {[w.year, w.price != null ? formatPrice(w.price, currency) : 'Price on request'].filter(Boolean).join(', ')}
              {w.sample && ' (sample)'}
            </p>
            <div role="group" aria-label={`Status of ${w.title}`} className="mt-2 flex flex-wrap gap-1.5">
              {statuses.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  aria-pressed={w.status === s.value}
                  onClick={() => status(w.id, s.value)}
                  className="h-9 cursor-pointer border border-hairline px-3 text-sm transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="checkbox" checked={w.featured} onChange={(e) => feature(w.id, e.target.checked)} className="size-4 accent-ink" />
              On home page
            </label>
            <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label={`Move ${w.title} earlier`} className="size-9 border border-hairline disabled:opacity-30">
              ↑
            </button>
            <button type="button" onClick={() => move(i, i + 1)} disabled={i === works.length - 1} aria-label={`Move ${w.title} later`} className="size-9 border border-hairline disabled:opacity-30">
              ↓
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
