import { isAdmin } from '@/lib/auth';
import { readMessages } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdmin())) return new Response('Please log in.', { status: 401 });
  const subs = (await readMessages()).filter((m) => m.kind === 'subscribe');
  const csv = ['email,joined', ...subs.map((s) => `"${s.email.replace(/"/g, '""')}",${s.createdAt}`)].join('\n');
  return new Response(csv, {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="mailing-list.csv"' },
  });
}
