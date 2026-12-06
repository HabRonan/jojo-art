import Notice from '@/components/admin/Notice';
import WorkForm from '@/components/admin/WorkForm';
import { readSite } from '@/lib/content';

export default async function NewWork({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const [{ error }, site] = await Promise.all([searchParams, readSite()]);
  return (
    <>
      <h1 className="mb-8 font-serif text-4xl font-light">Add a work</h1>
      {error && <Notice tone="error">{error}</Notice>}
      <WorkForm currency={site.currency} />
    </>
  );
}
