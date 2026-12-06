import Link from 'next/link';
import { link, pageTitle, shell } from '@/lib/ui';

export default function NotFound() {
  return (
    <div className={`${shell} py-24`}>
      <h1 className={`${pageTitle} mb-8`}>Page not found</h1>
      <p>
        <Link href="/work" className={link}>
          See the work
        </Link>
      </p>
    </div>
  );
}
