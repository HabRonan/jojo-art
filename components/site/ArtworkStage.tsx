'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { deep, mat } from '@/lib/format';
import type { Img } from '@/lib/types';
import RoomView from './RoomView';

/**
 * The work, large, on a wash of its own colour. Click to open a full-screen viewer;
 * click again to zoom to the spot you clicked, so texture and metallic leaf can be seen up close.
 */
export default function ArtworkStage({
  images,
  alt,
  widthCm,
  heightCm,
}: {
  images: Img[];
  alt: string;
  widthCm: number | null;
  heightCm: number | null;
}) {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<'image' | 'room'>('image');
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const cur = images[index];
  const hasRoom = !!widthCm && !!heightCm;

  const close = useCallback(() => {
    setOpen(false);
    setZoomed(false);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closer.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') { setZoomed(false); setIndex((i) => (i + 1) % images.length); }
      if (e.key === 'ArrowLeft') { setZoomed(false); setIndex((i) => (i - 1 + images.length) % images.length); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, images.length]);

  function toggleZoom(e: React.MouseEvent<HTMLImageElement>) {
    if (zoomed) return setZoomed(false);
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const fy = (e.clientY - r.top) / r.height;
    setZoomed(true);
    requestAnimationFrame(() => {
      const el = scroller.current;
      const img = el?.querySelector('img');
      if (!el || !img) return;
      el.scrollLeft = fx * img.offsetWidth - el.clientWidth / 2;
      el.scrollTop = fy * img.offsetHeight - el.clientHeight / 2;
    });
  }

  return (
    <div className="min-w-0">
      {hasRoom && (
        <div role="group" aria-label="How to view this work" className="mb-4 flex gap-7">
          {(['image', 'room'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className="cursor-pointer border-b border-transparent pb-0.5 text-graphite transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
            >
              {v === 'image' ? 'The work' : 'In a room'}
            </button>
          ))}
        </div>
      )}

      {view === 'room' && hasRoom ? (
        <RoomView img={images[0]} widthCm={widthCm!} heightCm={heightCm!} alt={alt} />
      ) : (
        <>
          <button
            ref={opener}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="View larger"
            className="block w-full cursor-zoom-in p-0 transition-colors duration-700"
            style={{ background: mat(cur.color), padding: '7%' }}
          >
            <Image
              key={cur.url}
              src={cur.url}
              alt={index === 0 ? alt : `${alt}, detail ${index}`}
              width={cur.w}
              height={cur.h}
              sizes="(min-width: 960px) 55vw, 100vw"
              priority
              placeholder={cur.blur ? 'blur' : 'empty'}
              blurDataURL={cur.blur || undefined}
              className="mx-auto h-auto max-h-[82vh] w-auto max-w-full"
            />
          </button>

          {images.length > 1 && (
            <ul className="mt-3 flex flex-wrap gap-3" aria-label="More images">
              {images.map((im, n) => (
                <li key={im.url}>
                  <button
                    type="button"
                    aria-label={`Show image ${n + 1} of ${images.length}`}
                    aria-current={n === index ? 'true' : undefined}
                    onClick={() => setIndex(n)}
                    className="block cursor-pointer border border-transparent p-0 aria-[current=true]:border-ink"
                  >
                    <Image src={im.url} alt="" width={96} height={96} sizes="96px" className="size-[4.5rem] object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-50 flex flex-col" style={{ background: deep(cur.color) }}>
          <button ref={closer} type="button" onClick={close} className="absolute right-4 top-4 z-10 cursor-pointer bg-paper/95 px-4 py-2 text-ink hover:bg-paper">
            Close
          </button>
          <div ref={scroller} className={`flex-1 overflow-auto ${zoomed ? 'block' : 'grid place-items-center p-4 sm:p-8'}`}>
            <Image
              src={cur.url}
              alt={index === 0 ? alt : `${alt}, detail ${index}`}
              width={cur.w}
              height={cur.h}
              sizes={zoomed ? '250vw' : '100vw'}
              quality={90}
              onClick={toggleZoom}
              className={zoomed ? 'h-auto w-[250vw] max-w-none cursor-zoom-out' : 'h-auto max-h-[calc(100vh-6rem)] w-auto max-w-full cursor-zoom-in'}
            />
          </div>
          <p className="p-3 text-center text-sm text-paper/70">
            {zoomed ? 'Click to zoom out' : 'Click the image to look closely'}
            {images.length > 1 ? '. Arrow keys move between images.' : ''}
          </p>
        </div>
      )}
    </div>
  );
}
