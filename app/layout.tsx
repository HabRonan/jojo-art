import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/hanken-grotesk';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Josephine Kingsley', template: '%s | Josephine Kingsley' },
  description:
    'Paintings and mixed-media works by Josephine Kingsley, an artist based in Uluwatu, Bali, working with oil pastel, acrylic and metallic leaf.',
  openGraph: { type: 'website', siteName: 'Josephine Kingsley' },
};

export const viewport: Viewport = { themeColor: '#fbfbf9' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
