import Link from 'next/link';
import { removeSamples } from '@/app/admin/actions';
import Notice from '@/components/admin/Notice';
import WorkRows from '@/components/admin/WorkRows';
import { usingDevPassword } from '@/lib/auth';
import { readSite, readWorks } from '@/lib/content';
import { button } from '@/lib/ui';

export default async function WorksAdmin({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const [works, site] = await Promise.all([readWorks(), readSite()]);
  const hasSamples = works.some((w) => w.sample);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-4xl font-light">Works</h1>
        <Link href="/admin/works/new" className={button}>
          Add a work
        </Link>
      </div>

      {sp.saved && <Notice>Saved. The change is live on the site.</Notice>}
      {sp.deleted && <Notice>The work was deleted.</Notice>}
      {site.email === 'hello@example.com' && (
        <Notice tone="warn">
          Inquiries currently go to a placeholder email address. <Link href="/admin/site" className="underline">Add the real one</Link>.
        </Notice>
      )}
      {usingDevPassword() && <Notice tone="warn">Local development: the admin password is “admin”.</Notice>}
      {hasSamples && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-paper px-4 py-3">
          <p>The site is showing sample paintings. Remove them once the real works are added.</p>
          <form action={removeSamples}>
            <button type="submit" className="cursor-pointer border border-hairline px-4 py-2 hover:border-ink">
              Remove sample works
            </button>
          </form>
        </div>
      )}

      <p className="mb-4 text-sm text-graphite">Change a status with one tap. Drag a row, or use the arrows, to change the order on the site.</p>
      <WorkRows initial={works} currency={site.currency} />
    </>
  );
}
