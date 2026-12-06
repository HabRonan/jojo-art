import type { Metadata } from 'next';
import InquiryForm from '@/components/site/InquiryForm';
import { getSite } from '@/lib/content';
import { link, pageTitle, shell } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Inquiries about available works, commissions and exhibitions.',
};

export default async function ContactPage() {
  const s = await getSite();
  return (
    <div className={`${shell} pb-8 pt-8`}>
      <h1 className={`${pageTitle} mb-16`}>Contact</h1>
      <div className="grid gap-16 md:grid-cols-12">
        <div className="grid max-w-md content-start gap-6 md:col-span-5">
          <p className="font-serif text-[clamp(1.35rem,2vw,1.75rem)] font-light leading-[1.4]">
            For purchases, commissions and exhibitions, write with the title of the work you have in mind.
          </p>
          <ul className="grid gap-2">
            {s.email && (
              <li>
                <a className={link} href={`mailto:${s.email}`}>
                  {s.email}
                </a>
              </li>
            )}
            {s.whatsapp && (
              <li>
                <a className={link} href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
            )}
            {s.instagram && (
              <li>
                <a className={link} href={`https://www.instagram.com/${s.instagram}/`} target="_blank" rel="noopener noreferrer">
                  Instagram, @{s.instagram}
                </a>
              </li>
            )}
          </ul>
          {s.location && <p className="text-graphite">Studio in {s.location}</p>}
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <InquiryForm />
        </div>
      </div>
    </div>
  );
}
