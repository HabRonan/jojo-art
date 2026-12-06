import type { Metadata } from 'next';
import Photo from '@/components/site/Photo';
import { getExhibitions } from '@/lib/content';
import { formatRange, today } from '@/lib/format';
import { h2, link, pageTitle, shell } from '@/lib/ui';
import type { Exhibition } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Exhibitions',
  description: 'Current, upcoming and past exhibitions.',
};

function Row({ e }: { e: Exhibition }) {
  return (
    <li className="grid gap-6 border-t border-hairline py-10 md:grid-cols-[7rem_1fr_minmax(0,22rem)] md:gap-12">
      <p className="tnum font-serif text-3xl font-light leading-none text-graphite">{e.startDate.slice(0, 4)}</p>
      <div className="grid content-start gap-3">
        <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-tight">{e.title}</h3>
        <p className="text-graphite">
          {[e.venue, e.city].filter(Boolean).join(', ')}
          <br />
          {formatRange(e.startDate, e.endDate)}
          {e.kind === 'solo' && (
            <>
              <br />
              Solo exhibition
            </>
          )}
        </p>
        {e.description && <p className="max-w-xl">{e.description}</p>}
        {e.link && (
          <p>
            <a href={e.link} target="_blank" rel="noopener noreferrer" className={link}>
              Read more
            </a>
          </p>
        )}
      </div>
      {e.image && <Photo img={e.image} alt="" sizes="(min-width: 768px) 22rem, 90vw" />}
    </li>
  );
}

export default async function ExhibitionsPage() {
  const all = await getExhibitions();
  const t = today();
  const isPast = (e: Exhibition) => (e.endDate ?? e.startDate) < t;
  const now = all.filter((e) => !isPast(e)).sort((a, b) => a.startDate.localeCompare(b.startDate));
  const past = all.filter(isPast);

  return (
    <div className={`${shell} pb-8 pt-8`}>
      <h1 className={`${pageTitle} mb-16`}>Exhibitions</h1>
      {all.length === 0 && <p className="text-graphite">Exhibitions will be listed here.</p>}
      {now.length > 0 && (
        <section className="mb-20" aria-labelledby="now">
          <h2 id="now" className={`${h2} mb-6`}>
            Current and upcoming
          </h2>
          <ul>{now.map((e) => <Row key={e.id} e={e} />)}</ul>
        </section>
      )}
      {past.length > 0 && (
        <section aria-labelledby="past">
          <h2 id="past" className={`${h2} mb-6`}>
            Past
          </h2>
          <ul>{past.map((e) => <Row key={e.id} e={e} />)}</ul>
        </section>
      )}
    </div>
  );
}
