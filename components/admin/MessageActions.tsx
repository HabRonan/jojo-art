'use client';

import { useTransition } from 'react';
import { deleteMessage, setHandled } from '@/app/admin/actions';

export default function MessageActions({ id, handled }: { id: number; handled: boolean }) {
  const [pending, start] = useTransition();
  return (
    <span className="flex gap-2 text-sm">
      <button type="button" disabled={pending} onClick={() => start(() => setHandled(id, !handled))} className="cursor-pointer border border-hairline px-3 py-1.5 hover:border-ink">
        {handled ? 'Mark as new' : 'Mark as done'}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (confirm('Delete this message?')) start(() => deleteMessage(id));
        }}
        className="cursor-pointer border border-hairline px-3 py-1.5 text-[#a2342b] hover:border-[#a2342b]"
      >
        Delete
      </button>
    </span>
  );
}
