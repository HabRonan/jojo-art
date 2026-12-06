'use client';

import { useActionState } from 'react';
import { joinList, type FormState } from '@/app/actions';
import { input } from '@/lib/ui';

export default function SubscribeForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(joinList, {});

  if (state.ok) {
    return <p className="font-serif text-xl font-light">Thank you. You will hear when new work is released.</p>;
  }

  return (
    <form action={action} className="grid gap-3 sm:max-w-md">
      <label htmlFor="list-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-end gap-4">
        <input id="list-email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className={input} />
        <button type="submit" disabled={pending} className="shrink-0 border-b border-ink pb-2.5 hover:text-graphite disabled:opacity-50">
          {pending ? 'Sending' : 'Join'}
        </button>
      </div>
      {/* Honeypot: hidden from people, filled in by bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state.error && (
        <p role="alert" className="text-sm text-graphite">
          {state.error}
        </p>
      )}
    </form>
  );
}
