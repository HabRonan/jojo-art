'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { uploadImage } from '@/lib/clientImage';
import type { Img } from '@/lib/types';
import { field, hint } from '@/lib/ui';

/**
 * Upload one or several photos. The first photo is the main image.
 * Submits as JSON in a hidden input named `name`.
 */
export default function ImageField({
  name,
  initial,
  multiple = false,
  label,
  help,
}: {
  name: string;
  initial: Img[];
  multiple?: boolean;
  label: string;
  help?: string;
}) {
  const [images, setImages] = useState<Img[]>(initial);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState('');
  const input = useRef<HTMLInputElement>(null);

  async function add(files: FileList | null) {
    if (!files?.length) return;
    setError('');
    const list = Array.from(files).slice(0, multiple ? 12 : 1);
    setBusy((n) => n + list.length);
    for (const f of list) {
      try {
        const img = await uploadImage(f);
        setImages((cur) => (multiple ? [...cur, img] : [img]));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Upload failed.');
      } finally {
        setBusy((n) => n - 1);
      }
    }
    if (input.current) input.current.value = '';
  }

  const move = (i: number, d: number) =>
    setImages((cur) => {
      const next = [...cur];
      const j = i + d;
      if (j < 0 || j >= next.length) return cur;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const value = multiple ? JSON.stringify(images) : JSON.stringify(images[0] ?? null);

  return (
    <div>
      <span className="mb-1.5 block text-sm text-graphite">{label}</span>
      <input type="hidden" name={name} value={value} />

      {images.length > 0 && (
        <ul className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((im, i) => (
            <li key={im.url} className="border border-hairline bg-white p-2">
              <div className="relative aspect-square" style={{ background: im.color + '22' }}>
                <Image src={im.url} alt="" fill sizes="160px" className="object-contain" />
              </div>
              <div className="mt-2 flex items-center justify-between gap-1 text-sm">
                <span className="text-graphite">{multiple ? (i === 0 ? 'Main photo' : `Photo ${i + 1}`) : ''}</span>
                <span className="flex gap-1">
                  {multiple && images.length > 1 && (
                    <>
                      <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="size-8 border border-hairline disabled:opacity-30">
                        ←
                      </button>
                      <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} aria-label="Move later" className="size-8 border border-hairline disabled:opacity-30">
                        →
                      </button>
                    </>
                  )}
                  <button type="button" onClick={() => setImages((c) => c.filter((_, n) => n !== i))} className="h-8 border border-hairline px-2.5 hover:border-ink">
                    Remove
                  </button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={() => input.current?.click()}
        disabled={busy > 0}
        className={`${field} cursor-pointer text-left text-graphite hover:border-ink disabled:opacity-60`}
      >
        {busy > 0 ? 'Uploading…' : images.length ? (multiple ? 'Add more photos' : 'Replace photo') : multiple ? 'Choose photos' : 'Choose a photo'}
      </button>
      <input ref={input} type="file" accept="image/*" multiple={multiple} hidden onChange={(e) => add(e.target.files)} />
      {help && <p className={hint}>{help}</p>}
      {error && (
        <p role="alert" className="mt-2 text-sm text-[#a2342b]">
          {error}
        </p>
      )}
    </div>
  );
}
