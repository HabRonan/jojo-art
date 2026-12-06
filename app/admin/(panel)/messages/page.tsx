import MessageActions from '@/components/admin/MessageActions';
import { readMessages } from '@/lib/content';

const when = (iso: string) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));

export default async function MessagesAdmin() {
  const all = await readMessages();
  const inbox = all.filter((m) => m.kind !== 'subscribe');
  const subs = all.filter((m) => m.kind === 'subscribe');

  return (
    <>
      <h1 className="mb-8 font-serif text-4xl font-light">Messages</h1>
      {inbox.length === 0 ? (
        <p className="border border-hairline bg-white p-8 text-graphite">No messages yet. Inquiries from the site will appear here.</p>
      ) : (
        <ul className="grid gap-3">
          {inbox.map((m) => (
            <li key={m.id} className={`grid gap-3 border bg-white p-4 ${m.handled ? 'border-hairline opacity-60' : 'border-ink'}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p>
                  <strong className="font-medium">{m.name}</strong>{' '}
                  <a className="text-graphite underline underline-offset-4" href={`mailto:${m.email}`}>
                    {m.email}
                  </a>
                </p>
                <p className="text-sm text-graphite">{when(m.createdAt)}</p>
              </div>
              {m.workSlug && <p className="text-sm text-graphite">About the work: {m.workSlug}</p>}
              <p className="whitespace-pre-line">{m.body}</p>
              <MessageActions id={m.id} handled={m.handled} />
            </li>
          ))}
        </ul>
      )}

      <h2 className="mb-4 mt-16 font-serif text-2xl font-light">Mailing list ({subs.length})</h2>
      {subs.length === 0 ? (
        <p className="text-graphite">No one has joined the list yet.</p>
      ) : (
        <>
          <p className="mb-3">
            <a href="/admin/messages/export" className="underline underline-offset-4">
              Download as a spreadsheet (CSV)
            </a>
          </p>
          <ul className="grid gap-1 text-graphite">
            {subs.map((s) => (
              <li key={s.id} className="flex justify-between gap-4 border-b border-hairline py-1.5">
                <span>{s.email}</span>
                <span className="text-sm">{when(s.createdAt)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
