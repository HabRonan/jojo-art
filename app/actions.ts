'use server';

import { getDb, schema } from '@/lib/db';
import { readSite } from '@/lib/content';

export interface FormState {
  ok?: boolean;
  error?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: FormDataEntryValue | null, n: number) => String(v ?? '').trim().slice(0, n);

async function notify(subject: string, text: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  try {
    const { email } = await readSite();
    if (!email) return;
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? 'Website <onboarding@resend.dev>',
        to: [email],
        reply_to: replyTo,
        subject,
        text,
      }),
    });
  } catch {
    // The message is already saved in the admin inbox; an email failure should not lose it.
  }
}

export async function sendInquiry(_: FormState, form: FormData): Promise<FormState> {
  if (clip(form.get('website'), 50)) return { ok: true }; // honeypot: real visitors never fill this in
  const name = clip(form.get('name'), 120);
  const email = clip(form.get('email'), 200);
  const body = clip(form.get('message'), 4000);
  const workSlug = clip(form.get('work'), 120) || null;
  const workTitle = clip(form.get('workTitle'), 200);

  if (!name) return { error: 'Please add your name.' };
  if (!EMAIL.test(email)) return { error: 'That email address looks incomplete.' };
  if (!body) return { error: 'Please write a short message.' };

  const db = await getDb();
  await db.insert(schema.messages).values({ kind: workSlug ? 'inquiry' : 'contact', name, email, workSlug, body });
  await notify(workTitle ? `Inquiry: ${workTitle}` : 'New message from your website', `From ${name} <${email}>\n\n${body}`, email);
  return { ok: true };
}

export async function joinList(_: FormState, form: FormData): Promise<FormState> {
  if (clip(form.get('website'), 50)) return { ok: true };
  const email = clip(form.get('email'), 200);
  if (!EMAIL.test(email)) return { error: 'That email address looks incomplete.' };
  const db = await getDb();
  await db.insert(schema.messages).values({ kind: 'subscribe', email });
  await notify('New subscriber', `${email} joined your list.`);
  return { ok: true };
}
