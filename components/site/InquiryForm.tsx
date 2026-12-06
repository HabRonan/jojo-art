'use client';

import { useActionState } from 'react';
import { sendInquiry, type FormState } from '@/app/actions';
import { button, input } from '@/lib/ui';

export default function InquiryForm({ workSlug, workTitle }: { workSlug?: string; workTitle?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendInquiry, {});

  if (state.ok) {
    return (
      <p className="font-serif text-xl font-light leading-snug" role="status">
        Thank you. Josephine will reply personally, usually within a few days.
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-5">
      {workSlug && <input type="hidden" name="work" value={workSlug} />}
      {workTitle && <input type="hidden" name="workTitle" value={workTitle} />}
      <div>
        <label htmlFor="inq-name" className="text-sm text-graphite">Your name</label>
        <input id="inq-name" name="name" required autoComplete="name" className={input} />
      </div>
      <div>
        <label htmlFor="inq-email" className="text-sm text-graphite">Email</label>
        <input id="inq-email" name="email" type="email" required autoComplete="email" className={input} />
      </div>
      <div>
        <label htmlFor="inq-message" className="text-sm text-graphite">Message</label>
        <textarea
          id="inq-message"
          name="message"
          required
          rows={4}
          defaultValue={workTitle ? `Hello, I am interested in “${workTitle}”. Could you share more about availability and shipping?` : ''}
          className={`${input} resize-y`}
        />
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state.error && (
        <p role="alert" className="text-sm">
          {state.error}
        </p>
      )}
      <div>
        <button type="submit" disabled={pending} className={button}>
          {pending ? 'Sending' : workTitle ? 'Send inquiry' : 'Send message'}
        </button>
      </div>
    </form>
  );
}
