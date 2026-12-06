import type { Metadata } from 'next';
import WorkGrid from '@/components/site/WorkGrid';
import { getSite, getWorks } from '@/lib/content';
import { pageTitle, shell } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Paintings and mixed-media works, available and sold.',
};

export default async function WorkPage() {
  const [works, site] = await Promise.all([getWorks(), getSite()]);
  return (
    <div className={`${shell} pb-8 pt-8`}>
      <h1 className={`${pageTitle} mb-14`}>Work</h1>
      <WorkGrid works={works} currency={site.currency} />
    </div>
  );
}
