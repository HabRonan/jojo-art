import Link from 'next/link';
import Notice from '@/components/admin/Notice';
import { readExhibitions } from '@/lib/content';
import { formatRange } from '@/lib/format';
import { button } from '@/lib/ui';

export default async function ExhibitionsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  const [sp, list] = await Promise.all([searchParams, readExhibitions()]);
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-4xl font-light">Exhibitions</h1>
        <Link href="/admin/exhibitions/new" className={button}>
          Add an exhibition
        </Link>
      </div>
      {sp.saved && <Notice>Saved. The change is live on the site.</Notice>}
      {sp.deleted && <Notice>The exhibition was deleted.</Notice>}
      {list.length === 0 ? (
        <p className="border border-hairline bg-white p-8 text-graphite">No exhibitions yet.</p>
      ) : (
        <ul className="grid gap-3">
          {list.map((e) => (
            <li key={e.id}>
              <Link href={`/admin/exhibitions/${e.id}`} className="block border border-hairline bg-white p-4 hover:border-ink">
                <span className="font-serif text-xl font-light">{e.title}</span>
                <span className="block text-sm text-graphite">
                  {[e.venue, e.city].filter(Boolean).join(', ')}, {formatRange(e.startDate, e.endDate)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
