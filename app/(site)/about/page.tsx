import type { Metadata } from 'next';
import Photo from '@/components/site/Photo';
import { getSite } from '@/lib/content';
import { h2, pageTitle, shell } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'About',
  description: 'Biography, artist statement and exhibition history.',
};

const paras = (t: string) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export default async function AboutPage() {
  const s = await getSite();
  const bio = paras(s.bio);
  const statement = paras(s.statement);

  return (
    <div className={`${shell} pb-8 pt-8`}>
      <h1 className={`${pageTitle} mb-16`}>About</h1>
      <div className={`grid gap-14 ${s.portrait ? 'md:grid-cols-12' : ''}`}>
        {s.portrait && (
          <div className="md:col-span-4 md:sticky md:top-8 md:self-start">
            <Photo img={s.portrait} alt={`${s.artistName} in the studio`} sizes="(min-width: 768px) 30vw, 90vw" />
          </div>
        )}
        <div className={`grid max-w-[42rem] content-start gap-6 ${s.portrait ? 'md:col-span-7 md:col-start-6' : ''}`}>
          {bio.map((p, i) => (
            <p key={i} className={i === 0 ? 'font-serif text-[clamp(1.35rem,2vw,1.75rem)] font-light leading-[1.4]' : 'text-lg'}>
              {p}
            </p>
          ))}

          {statement.length > 0 && (
            <>
              <h2 className={`${h2} mt-10`}>Artist statement</h2>
              {statement.map((p, i) => (
                <p key={i} className="text-lg">
                  {p}
                </p>
              ))}
            </>
          )}

          {s.cv.length > 0 && (
            <>
              <h2 className={`${h2} mt-10`}>Education and exhibitions</h2>
              <dl className="grid gap-3">
                {s.cv.map((row, i) => (
                  <div key={i} className="grid grid-cols-[4.5rem_1fr] gap-4">
                    <dt className="tnum text-graphite">{row.year}</dt>
                    <dd>{row.text}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
