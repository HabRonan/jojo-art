import Link from 'next/link';
import { getSite } from '@/lib/content';
import { shell } from '@/lib/ui';
import Nav from './Nav';

export default async function Header() {
  const { artistName } = await getSite();
  return (
    <header className={`${shell} flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-7`}>
      <Link href="/" className="font-serif text-[1.65rem] font-light leading-none tracking-[0.005em]">
        {artistName}
      </Link>
      <Nav />
    </header>
  );
}
