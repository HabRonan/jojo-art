'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/admin/actions';
import { button, field, label } from '@/lib/ui';

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, {} as { error?: string });
  return (
    <form action={action} className="grid gap-5">
      <div>
        <label htmlFor="pw" className={label}>
          Password
        </label>
        <input id="pw" name="password" type="password" required autoFocus autoComplete="current-password" className={field} />
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-[#a2342b]">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={button}>
        {pending ? 'Checking' : 'Log in'}
      </button>
    </form>
  );
}
