import Image from 'next/image';
import Link from 'next/link';
import { mat } from '@/lib/format';
import type { Img } from '@/lib/types';

export interface RingWork {
  slug: string;
  title: string;
  img: Img;
}

const MIN_CARDS = 20;

/**
 * Opening moment: her paintings gather from the centre into a slowly turning ring around the
 * tagline, like a memory being recalled. Pure CSS (no scripts), still under reduced motion.
 * Only the first lap of cards is focusable; repeats are decorative.
 */
export default function MemoryRing({ tagline, works }: { tagline: string; works: RingWork[] }) {
  const count = Math.max(MIN_CARDS, works.length);
  const cards = Array.from({ length: count }, (_, i) => ({ w: works[i % works.length], first: i < works.length, i }));

  return (
    <section className="ring-stage" aria-label="Josephine Kingsley, selected paintings">
      <div className="ring-scene" aria-hidden={false}>
        <div className="ring-tilt">
          <div className="ring-spin">
            {cards.map(({ w, first, i }) => (
              <div
                key={i}
                className="ring-card"
                style={{ ['--a' as string]: `${(360 / count) * i}deg`, ['--i' as string]: i }}
                aria-hidden={first ? undefined : true}
              >
                <Link
                  href={`/work/${w.slug}`}
                  tabIndex={first ? 0 : -1}
                  aria-label={first ? w.title : undefined}
                  className="ring-face"
                  style={{ background: mat(w.img.color) }}
                >
                  <Image src={w.img.url} alt="" fill sizes="140px" className="object-contain" placeholder={w.img.blur ? 'blur' : 'empty'} blurDataURL={w.img.blur || undefined} />
                </Link>
                <Link
                  href={`/work/${w.slug}`}
                  tabIndex={-1}
                  aria-hidden
                  className="ring-face ring-back"
                  style={{ background: mat(w.img.color) }}
                >
                  <Image src={w.img.url} alt="" fill sizes="140px" className="object-contain" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ring-copy">
        <h1 className="font-serif text-[clamp(1.6rem,min(3.1vw,5.2svh),2.9rem)] font-light leading-[1.06] tracking-[-0.015em]">{tagline}</h1>
        <a href="#selected" className="mt-7 inline-block border-b border-hairline pb-px text-graphite transition-colors hover:border-ink hover:text-ink">
          Enter the work
        </a>
      </div>
    </section>
  );
}
