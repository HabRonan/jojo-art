import { formatPrice, statusLabel } from '@/lib/format';
import type { Work } from '@/lib/types';

export default function Caption({ work, currency }: { work: Work; currency: string }) {
  const detail = work.status === 'available' ? formatPrice(work.price, currency) : statusLabel(work.status);
  return (
    <span className="mt-4 grid gap-0.5">
      <span className="font-serif text-xl font-light italic leading-snug underline-offset-4 group-hover:underline">{work.title}</span>
      <span className="text-[0.9rem] text-graphite">{[work.year, work.medium].filter(Boolean).join(', ')}</span>
      <span className="dot tnum text-[0.9rem] text-graphite" data-status={work.status}>
        {detail}
      </span>
    </span>
  );
}
