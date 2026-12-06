import { notFound } from 'next/navigation';
import ExhibitionForm from '@/components/admin/ExhibitionForm';
import Notice from '@/components/admin/Notice';
import { readExhibitions } from '@/lib/content';

export default async function EditExhibition({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ id }, { error }, list] = await Promise.all([params, searchParams, readExhibitions()]);
  const ex = list.find((e) => e.id === Number(id));
  if (!ex) notFound();
  return (
    <>
      <h1 className="mb-8 font-serif text-4xl font-light">{ex.title}</h1>
      {error && <Notice tone="error">{error}</Notice>}
      <ExhibitionForm ex={ex} />
    </>
  );
}
