import Link from 'next/link';
import { logoutAction } from '@/app/admin/actions';
import { requireAdmin } from '@/lib/auth';
import { readMessages } from '@/lib/content';

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const unread = (await readMessages()).filter((m) => !m.handled && m.kind !== 'subscribe').length;
  const nav = [
    { href: '/admin/works', label: 'Works' },
    { href: '/admin/exhibitions', label: 'Exhibitions' },
    { href: '/admin/messages', label: unread ? `Messages (${unread})` : 'Messages' },
    { href: '/admin/site', label: 'About and contact' },
  ];
  return (
    <>
      <header className="border-b border-hairline bg-paper">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
          <nav aria-label="Admin" className="flex flex-wrap gap-x-5 gap-y-1">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="py-1 text-graphite hover:text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-5 text-sm">
            <Link href="/" target="_blank" className="text-graphite hover:text-ink">
              View site
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="cursor-pointer text-graphite hover:text-ink">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">{children}</main>
    </>
  );
}
