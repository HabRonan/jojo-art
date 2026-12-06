import Footer from '@/components/site/Footer';
import Header from '@/components/site/Header';

// Content comes from the database and changes when Josephine edits it.
export const dynamic = 'force-dynamic';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="absolute left-4 -top-16 z-50 bg-ink px-4 py-2 text-paper focus:top-3">
        Skip to content
      </a>
      <Header />
      <main id="main" className="w-full flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
