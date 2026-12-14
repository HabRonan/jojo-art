import Link from 'next/link';
import Hang from '@/components/site/Hang';
import MemoryRing from '@/components/site/MemoryRing';
import Photo from '@/components/site/Photo';
import { getExhibitions, getSite, getWorks } from '@/lib/content';
import { formatRange, today } from '@/lib/format';
import { h2, link, shell } from '@/lib/ui';

export default async function Home() {
  const [site, works, exhibitions] = await Promise.all([getSite(), getWorks(), getExhibitions()]);

  const featured = works.filter((w) => w.featured);
  const picks = (featured.length ? featured : works).slice(0, 6);
  const ring = (featured.length ? featured : works).filter((w) => w.images[0]).map((w) => ({ slug: w.slug, title: w.title, img: w.images[0] }));

  const t = today();
  const upcoming = exhibitions.filter((e) => (e.endDate ?? e.startDate) >= t).sort((a, b) => a.startDate.localeCompare(b.startDate));
  const showing = upcoming[0] ?? exhibitions[0];
  const bio = site.bio.split(/\n\s*\n/).filter(Boolean);

  return (
    <>
      {ring.length > 0 ? (
        <MemoryRing tagline={site.tagline || site.artistName} works={ring} />
      ) : (
        <section className={`${shell} py-24`}>
          <h1 className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.05]">{site.tagline || site.artistName}</h1>
        </section>
      )}

      {picks.length > 0 && (
        <section className={`${shell} pt-28 md:pt-40`} aria-labelledby="selected">
          <div className="mb-12 flex items-baseline justify-between gap-6">
            <h2 id="selected" className={h2}>
              Selected work
            </h2>
            <Link href="/work" className={link}>
              View all work
            </Link>
          </div>
          <Hang works={picks} currency={site.currency} />
        </section>
      )}

      {site.pullQuote && (
        <section className={`${shell} py-32 md:py-48`}>
          <figure className="m-0 max-w-[62rem]">
            <blockquote className="m-0 font-serif text-[clamp(1.9rem,4.2vw,3.6rem)] font-light italic leading-[1.14] tracking-[-0.01em]">
              {site.pullQuote}
            </blockquote>
            <figcaption className="mt-6 text-graphite">{site.artistName}</figcaption>
          </figure>
        </section>
      )}

      <section className={`${shell} grid gap-14 md:grid-cols-12`} aria-label="About the artist">
        {site.portrait && (
          <div className="md:col-span-4">
            <Photo img={site.portrait} alt={`${site.artistName} in the studio`} sizes="(min-width: 768px) 30vw, 90vw" />
          </div>
        )}
        <div className={`grid content-start gap-6 ${site.portrait ? 'md:col-span-6 md:col-start-6' : 'md:col-span-7'}`}>
          {bio[0] && <p className="font-serif text-[clamp(1.35rem,2vw,1.75rem)] font-light leading-[1.4]">{bio[0]}</p>}
          <p>
            <Link href="/about" className={link}>
              About the artist
            </Link>
          </p>
        </div>
      </section>

      {showing && (
        <section className={`${shell} pt-28 md:pt-40`} aria-labelledby="showing">
          <h2 id="showing" className={`${h2} mb-8`}>
            {(showing.endDate ?? showing.startDate) >= t ? 'On view' : 'Most recent exhibition'}
          </h2>
          <p className="max-w-2xl text-lg">
            <span className="font-serif text-2xl font-light">{showing.title}</span>
            <br />
            <span className="text-graphite">
              {[showing.venue, showing.city].filter(Boolean).join(', ')}
              <br />
              {formatRange(showing.startDate, showing.endDate)}
            </span>
          </p>
          <p className="mt-6">
            <Link href="/exhibitions" className={link}>
              All exhibitions
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
