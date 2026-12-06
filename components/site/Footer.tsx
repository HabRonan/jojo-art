import { getSite } from '@/lib/content';
import { h2, shell } from '@/lib/ui';
import SubscribeForm from './SubscribeForm';

export default async function Footer() {
  const s = await getSite();
  return (
    <footer className="mt-24 border-t border-hairline">
      <div className={`${shell} grid gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:gap-20`}>
        <div className="grid content-start gap-5">
          <h2 className={h2}>New work, first</h2>
          <p className="max-w-md text-graphite">Join the list to see new paintings and exhibitions before they are announced anywhere else.</p>
          <SubscribeForm />
        </div>
        <div className="grid content-start gap-2 md:justify-self-end">
          {s.email && (
            <a className="hover:text-graphite" href={`mailto:${s.email}`}>
              {s.email}
            </a>
          )}
          {s.instagram && (
            <a className="hover:text-graphite" href={`https://www.instagram.com/${s.instagram}/`} target="_blank" rel="noopener noreferrer">
              Instagram, @{s.instagram}
            </a>
          )}
          {s.whatsapp && (
            <a className="hover:text-graphite" href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          )}
        </div>
      </div>
      <p className={`${shell} pb-10 text-sm text-graphite`}>
        © {new Date().getFullYear()} {s.artistName}
        {s.location ? `, ${s.location}` : ''}
      </p>
    </footer>
  );
}
