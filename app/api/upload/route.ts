import fs from 'node:fs/promises';
import path from 'node:path';
import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';

export const runtime = 'nodejs';

const MAX = 4.2 * 1024 * 1024; // Vercel functions accept bodies up to 4.5 MB; the browser resizes images well below this.

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });

  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return NextResponse.json({ error: 'Use a JPEG, PNG or WebP image.' }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: 'That image is still too large after resizing. Try a smaller one.' }, { status: 413 });

  const base = (file.name || 'work').replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'work';

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`works/${base}.jpg`, file, { access: 'public', addRandomSuffix: true, contentType: file.type });
    return NextResponse.json({ url: blob.url });
  }

  if (process.env.VERCEL) {
    return NextResponse.json(
      { error: 'Image storage is not connected. In Vercel, open Storage, create a Blob store and connect it to this project.' },
      { status: 500 },
    );
  }

  // Local development only: keep uploads in public/uploads
  const dir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(dir, { recursive: true });
  const name = `${base}-${Date.now().toString(36)}.jpg`;
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${name}` });
}
