import Link from 'next/link';
import { mat } from '@/lib/format';
import type { Work } from '@/lib/types';
import Caption from './Caption';
import Photo from './Photo';

// A loose "salon hang": works keep their own proportions and sit at different heights, like a wall in a house.
const places = [
  'md:col-start-1 md:col-span-5',
  'md:col-start-7 md:col-span-5 md:mt-44',
  'md:col-start-2 md:col-span-4 md:-mt-8',
  'md:col-start-7 md:col-span-6 md:mt-20',
  'md:col-start-1 md:col-span-6 md:mt-4',
  'md:col-start-8 md:col-span-4 md:mt-36',
];

export default function Hang({ works, currency }: { works: Work[]; currency: string }) {
  return (
    <div className="grid items-start gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-12">
      {works.map((w, i) => (
        <Link key={w.slug} href={`/work/${w.slug}`} className={`group block ${places[i % places.length]}`}>
          <div style={{ background: mat(w.images[0].color), padding: '6%' }}>
            <Photo img={w.images[0]} alt={w.alt || w.title} sizes="(min-width: 768px) 40vw, 90vw" />
          </div>
          <Caption work={w} currency={currency} />
        </Link>
      ))}
    </div>
  );
}
