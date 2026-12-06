'use client';

import { useState } from 'react';
import type { CvRow } from '@/lib/types';
import { field } from '@/lib/ui';

export default function CvEditor({ initial }: { initial: CvRow[] }) {
  const [rows, setRows] = useState<CvRow[]>(initial);
  const set = (i: number, patch: Partial<CvRow>) => setRows((r) => r.map((row, n) => (n === i ? { ...row, ...patch } : row)));
  return (
    <div>
      <input type="hidden" name="cv" value={JSON.stringify(rows)} />
      <ul className="grid gap-3">
        {rows.map((r, i) => (
          <li key={i} className="grid grid-cols-[5.5rem_1fr_auto] gap-2">
            <input aria-label="Year" value={r.year} onChange={(e) => set(i, { year: e.target.value })} placeholder="Year" className={field} />
            <input aria-label="Entry" value={r.text} onChange={(e) => set(i, { text: e.target.value })} placeholder="Exhibition, school or award" className={field} />
            <button type="button" onClick={() => setRows((cur) => cur.filter((_, n) => n !== i))} className="cursor-pointer border border-hairline px-3 hover:border-ink">
              Remove
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setRows((r) => [...r, { year: '', text: '' }])} className="mt-3 cursor-pointer border border-hairline bg-white px-4 py-2.5 hover:border-ink">
        Add a line
      </button>
    </div>
  );
}
