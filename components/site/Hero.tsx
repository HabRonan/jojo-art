'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { mat } from '@/lib/format';
import type { Img } from '@/lib/types';

export interface Slide {
  slug: string;
  title: string;
  year: number | null;
  img: Img;
  alt: string;
}

/**
 * The one orchestrated moment on the site: featured works dissolve into each other slowly,
 * and the wash of colour behind them follows the painting on view.
 */
export default function Hero({ tagline, slides }: { tagline: string; slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStill(q.matches);
    const on = () => setStill(q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || paused || still) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length, paused, still]);

  const cur = slides[i];

  return (
    <section
      className="grid md:min-h-[calc(100svh-6.25rem)] md:grid-cols-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="order-2 mx-auto flex w-full max-w-page flex-col justify-end gap-8 px-[clamp(1.25rem,4vw,3.5rem)] py-10 md:order-1 md:col-span-5 md:mx-0 md:max-w-none md:pb-14 md:pr-10">
        <h1 className="font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] font-light leading-[1.04] tracking-[-0.015em]">{tagline}</h1>
        {cur && (
          <div className="grid gap-3">
            <p className="text-graphite" aria-live="off">
              <Link href={`/work/${cur.slug}`} className="border-b border-hairline pb-px transition-colors hover:border-ink hover:text-ink">
                <span className="font-serif italic">{cur.title}</span>
                {cur.year ? `, ${cur.year}` : ''}
              </Link>
            </p>
            {slides.length > 1 && (
              <div className="flex gap-2" role="group" aria-label="Choose a featured work">
                {slides.map((s, n) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setI(n)}
                    aria-label={`Show ${s.title}`}
                    aria-current={n === i ? 'true' : undefined}
                    className="group h-6 w-9 cursor-pointer"
                  >
                    <span className="block h-px w-full bg-graphite/40 transition-colors group-aria-[current=true]:h-0.5 group-aria-[current=true]:bg-ink group-hover:bg-ink" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div
        className="relative order-1 h-[68svh] transition-colors duration-[1400ms] ease-out md:order-2 md:col-span-7 md:h-auto"
        style={{ background: mat(cur?.img.color) }}
      >
        {slides.map((s, n) => (
          <div key={s.slug} className={`absolute inset-[7%] transition-opacity duration-[1400ms] ease-in-out ${n === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={n !== i}>
            <Image
              src={s.img.url}
              alt={s.alt}
              fill
              sizes="(min-width: 768px) 55vw, 90vw"
              priority={n === 0}
              placeholder={s.img.blur ? 'blur' : 'empty'}
              blurDataURL={s.img.blur || undefined}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
