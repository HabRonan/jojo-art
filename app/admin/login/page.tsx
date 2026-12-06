import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/LoginForm';
import { adminConfigured, isAdmin, usingDevPassword } from '@/lib/auth';

export default async function LoginPage() {
  if (await isAdmin()) redirect('/admin');
  const configured = adminConfigured();
  return (
    <main className="mx-auto grid min-h-screen max-w-sm content-center gap-8 px-6">
      <h1 className="font-serif text-4xl font-light">Josephine Kingsley</h1>
      {configured ? (
        <>
          <LoginForm />
          {usingDevPassword() && <p className="text-sm text-graphite">Local development: the password is “admin”.</p>}
        </>
      ) : (
        <p className="text-graphite">
          The admin is switched off because no password has been set. Add an <code>ADMIN_PASSWORD</code> environment variable in Vercel and redeploy.
        </p>
      )}
    </main>
  );
}
