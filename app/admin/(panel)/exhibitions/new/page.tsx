import ExhibitionForm from '@/components/admin/ExhibitionForm';
import Notice from '@/components/admin/Notice';

export default async function NewExhibition({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <>
      <h1 className="mb-8 font-serif text-4xl font-light">Add an exhibition</h1>
      {error && <Notice tone="error">{error}</Notice>}
      <ExhibitionForm />
    </>
  );
}
