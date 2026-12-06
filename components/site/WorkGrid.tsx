'use client';

import Link from 'next/link';
import { useState } from 'react';
import { mat } from '@/lib/format';
import type { Work } from '@/lib/types';
import Caption from './Caption';
import Photo from './Photo';

type Filter = 'all' | 'available' | 'sold';
const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'available', label: 'Available' },
  { value: 'sold', label: 'Sold' },
];

export default function WorkGrid({ works, currency }: { works: Work[]; currency: string }) {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = works.filter((w) => filter === 'all' || w.status === filter);

  return (
    <>
      <div className="mb-10 flex items-center justify-between gap-4 border-b border-hairline pb-4">
        <div role="group" aria-label="Filter by availability" className="flex gap-7">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="cursor-pointer border-b border-transparent pb-0.5 text-graphite transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
            >
              {label}
            </button>
          ))}
        </div>
        <p className="tnum text-graphite" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'work' : 'works'}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-graphite">No works match this filter.</p>
      ) : (
        <div className="grid gap-x-8 gap-y-14 min-[560px]:grid-cols-2 min-[960px]:grid-cols-3">
          {shown.map((w, i) => (
            <Link key={w.slug} href={`/work/${w.slug}`} className="group block">
              <span className="relative flex aspect-[4/5] items-center justify-center" style={{ background: mat(w.images[0].color) }}>
                <span className="block w-[84%]">
                  <Photo img={w.images[0]} alt={w.alt || w.title} sizes="(min-width: 960px) 28vw, (min-width: 560px) 45vw, 90vw" priority={i < 3} className="max-h-full object-contain" />
                </span>
              </span>
              <Caption work={w} currency={currency} />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
