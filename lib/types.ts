// Shared, client-safe types. No server imports here.

export interface Img {
  url: string;
  w: number;
  h: number;
  /** tiny base64 JPEG used as a blurred placeholder while the image loads */
  blur: string;
  /** dominant colour, hex. Tints the mat behind the work. */
  color: string;
}

export type Status = 'available' | 'reserved' | 'sold' | 'nfs';

export interface CvRow {
  year: string;
  text: string;
}

export interface SiteData {
  artistName: string;
  tagline: string;
  location: string;
  bio: string;
  statement: string;
  pullQuote: string;
  portrait: Img | null;
  currency: string;
  email: string;
  whatsapp: string;
  instagram: string;
  cv: CvRow[];
}

export interface Work {
  id: number;
  slug: string;
  title: string;
  status: Status;
  price: number | null;
  year: number | null;
  medium: string;
  widthCm: number | null;
  heightCm: number | null;
  description: string;
  alt: string;
  featured: boolean;
  position: number;
  sample: boolean;
  images: Img[];
}

export interface Exhibition {
  id: number;
  title: string;
  kind: 'group' | 'solo' | 'other';
  venue: string;
  city: string;
  startDate: string;
  endDate: string | null;
  description: string;
  link: string;
  image: Img | null;
  sample: boolean;
}

export interface Message {
  id: number;
  kind: 'inquiry' | 'subscribe' | 'contact';
  name: string;
  email: string;
  workSlug: string | null;
  body: string;
  handled: boolean;
  createdAt: string;
}
