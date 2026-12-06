import type { Img } from './types';

/** Resize and compress in the browser, so a 12 MB phone photo uploads as a ~1 MB web image. */
export async function prepareImage(file: File, max = 2400): Promise<{ blob: Blob; meta: Omit<Img, 'url'> }> {
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(file);
  } catch {
    throw new Error('That file could not be read. Please use a JPEG or PNG photo.');
  }
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bmp, 0, 0, w, h);

  const toBlob = (q: number) => new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('Could not process image'))), 'image/jpeg', q));
  let q = 0.88;
  let blob = await toBlob(q);
  while (blob.size > 3.8 * 1024 * 1024 && q > 0.5) {
    q -= 0.08;
    blob = await toBlob(q);
  }

  // tiny blurred placeholder
  const tw = 16;
  const th = Math.max(1, Math.round((16 * h) / w));
  const t = document.createElement('canvas');
  t.width = tw;
  t.height = th;
  t.getContext('2d')!.drawImage(bmp, 0, 0, tw, th);
  const blur = t.toDataURL('image/jpeg', 0.5);

  // a colour that represents the painting: average of a 6x6 sample, weighted toward saturated areas
  const s = document.createElement('canvas');
  s.width = 6;
  s.height = 6;
  const sctx = s.getContext('2d')!;
  sctx.drawImage(bmp, 0, 0, 6, 6);
  const px = sctx.getImageData(0, 0, 6, 6).data;
  let r = 0, g = 0, b = 0, wsum = 0;
  for (let i = 0; i < px.length; i += 4) {
    const mx = Math.max(px[i], px[i + 1], px[i + 2]);
    const mn = Math.min(px[i], px[i + 1], px[i + 2]);
    const sat = mx === 0 ? 0 : (mx - mn) / mx;
    const wt = 0.15 + sat;
    r += px[i] * wt; g += px[i + 1] * wt; b += px[i + 2] * wt; wsum += wt;
  }
  const hex = (v: number) => Math.round(v / wsum).toString(16).padStart(2, '0');
  bmp.close?.();

  return { blob, meta: { w, h, blur, color: `#${hex(r)}${hex(g)}${hex(b)}` } };
}

export async function uploadImage(file: File): Promise<Img> {
  const { blob, meta } = await prepareImage(file);
  const form = new FormData();
  form.append('file', new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }));
  const res = await fetch('/api/upload', { method: 'POST', body: form });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.url) throw new Error(json.error || 'The upload did not finish. Please try again.');
  return { url: json.url, ...meta };
}
