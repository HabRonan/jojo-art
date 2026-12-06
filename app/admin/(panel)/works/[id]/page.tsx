import { notFound } from 'next/navigation';
import Notice from '@/components/admin/Notice';
import WorkForm from '@/components/admin/WorkForm';
import { readSite, readWorks } from '@/lib/content';

export default async function EditWork({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ id }, { error }, site, works] = await Promise.all([params, searchParams, readSite(), readWorks()]);
  const work = works.find((w) => w.id === Number(id));
  if (!work) notFound();
  return (
    <>
      <h1 className="mb-8 font-serif text-4xl font-light italic">{work.title}</h1>
      {error && <Notice tone="error">{error}</Notice>}
      <WorkForm work={work} currency={site.currency} />
    </>
  );
}
