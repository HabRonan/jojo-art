import type { SiteData } from '../types';

export const defaultSite: SiteData = {
  artistName: 'Josephine Kingsley',
  tagline: 'Paintings about memory, material and the traces objects keep.',
  location: 'Uluwatu, Bali, Indonesia',
  bio:
    'Josephine Kingsley (b. 2000) lives and works in Uluwatu, Bali. Working with oil pastel, acrylic and metallic leaf, she makes paintings and mixed-media works about memory, materiality and the emotional weight of everyday objects.\n\nHer surfaces are built through covering, erasing and re-entering, so that texture and imperfection carry the traces of time and touch.',
  statement: '',
  pullQuote: 'Fragmentation is treated not as rupture but as a condition of intimacy.',
  portrait: null,
  currency: 'USD',
  email: 'hello@example.com',
  whatsapp: '',
  instagram: '_j.kingsley',
  cv: [
    { year: '2026', text: 'Ready to Be Seen n.1, BIASA Art Ubud, Bali (group)' },
    { year: '', text: 'Nanyang Academy of Fine Arts, Singapore' },
  ],
};

const MED = 'Oil pastel, acrylic and metallic leaf on canvas';

// Placeholder works so the design can be judged before real photos exist.
// Images are generated into public/samples. Josephine removes these from the admin with one button.
export const sampleWorks = [
  { slug: 'sample-work-i', title: 'Sample Work I', status: 'available', price: 325, year: 2026, medium: MED, widthCm: 60, heightCm: 75, featured: true, file: 'sample-1' },
  { slug: 'sample-work-ii', title: 'Sample Work II', status: 'available', price: 325, year: 2026, medium: MED, widthCm: 60, heightCm: 75, featured: true, file: 'sample-2' },
  { slug: 'sample-work-iii', title: 'Sample Work III', status: 'available', price: 300, year: 2026, medium: 'Oil pastel and acrylic on paper', widthCm: 50, heightCm: 40, featured: true, file: 'sample-3' },
  { slug: 'sample-work-iv', title: 'Sample Work IV', status: 'sold', price: 450, year: 2026, medium: MED, widthCm: 70, heightCm: 90, featured: true, file: 'sample-4' },
  { slug: 'sample-work-v', title: 'Sample Work V', status: 'available', price: 380, year: 2025, medium: 'Acrylic on canvas', widthCm: 60, heightCm: 80, featured: true, file: 'sample-5' },
  { slug: 'sample-work-vi', title: 'Sample Work VI', status: 'reserved', price: 420, year: 2025, medium: MED, widthCm: 60, heightCm: 80, featured: false, file: 'sample-6' },
] as const;
