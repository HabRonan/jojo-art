import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArtworkStage from '@/components/site/ArtworkStage';
import InquiryForm from '@/components/site/InquiryForm';
import { getSite, getWorks } from '@/lib/content';
import { formatPrice, formatSize, statusLabel } from '@/lib/format';
import { button, shell } from '@/lib/ui';

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const w = (await getWorks()).find((x) => x.slug === slug);
  if (!w) return {};
  const description = [w.medium, formatSize(w.widthCm, w.heightCm), w.year].filter(Boolean).join(', ');
  return {
    title: w.title,
    description,
    openGraph: { title: w.title, description, images: [{ url: w.images[0].url, width: w.images[0].w, height: w.images[0].h }] },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function WorkDetail({ params }: Params) {
  const { slug } = await params;
  const [works, site] = await Promise.all([getWorks(), getSite()]);
  const i = works.findIndex((w) => w.slug === slug);
  if (i === -1) notFound();

  const w = works[i];
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  const available = w.status === 'available';
  const facts = [w.year ? String(w.year) : '', w.medium, formatSize(w.widthCm, w.heightCm)].filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: w.title,
    creator: { '@type': 'Person', name: site.artistName },
    ...(w.year ? { dateCreated: String(w.year) } : {}),
    ...(w.medium ? { artMedium: w.medium } : {}),
    image: w.images[0].url,
    ...(available && w.price != null
      ? { offers: { '@type': 'Offer', price: w.price, priceCurrency: site.currency, availability: 'https://schema.org/InStock' } }
      : {}),
  };

  return (
    <div className={`${shell} grid items-start gap-10 pb-8 pt-4 min-[960px]:grid-cols-[7fr_4fr] min-[960px]:gap-20`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArtworkStage images={w.images} alt={w.alt || w.title} widthCm={w.widthCm} heightCm={w.heightCm} />

      <div className="grid gap-7 min-[960px]:sticky min-[960px]:top-8 min-[960px]:pt-9">
        <h1 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light italic leading-[1.05] tracking-[-0.01em]">{w.title}</h1>

        <ul className="grid gap-0.5 text-graphite">
          {facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <p className="dot tnum text-lg" data-status={w.status}>
          {available ? formatPrice(w.price, site.currency) : statusLabel(w.status)}
        </p>

        {w.description && <p className="max-w-[34rem] whitespace-pre-line text-graphite">{w.description}</p>}

        {available || w.status === 'reserved' ? (
          <details className="group border-t border-hairline pt-7" open={false}>
            <summary className={`${button} cursor-pointer list-none select-none marker:hidden group-open:hidden`}>Inquire about this work</summary>
            <div className="pt-1">
              <InquiryForm workSlug={w.slug} workTitle={w.title} />
            </div>
          </details>
        ) : (
          <p className="border-t border-hairline pt-7 text-graphite">
            This work has found a home.{' '}
            <Link href="/contact" className="border-b border-hairline pb-px hover:border-ink hover:text-ink">
              Ask about similar work
            </Link>
            .
          </p>
        )}

        {works.length > 1 && (
          <nav className="flex justify-between gap-6 border-t border-hairline pt-5 text-graphite" aria-label="More works">
            <Link href={`/work/${prev.slug}`} rel="prev" className="hover:text-ink">
              <span className="block text-sm">Previous</span>
              <span className="font-serif italic">{prev.title}</span>
            </Link>
            <Link href={`/work/${next.slug}`} rel="next" className="text-right hover:text-ink">
              <span className="block text-sm">Next</span>
              <span className="font-serif italic">{next.title}</span>
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}
