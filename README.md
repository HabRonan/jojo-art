# Josephine Kingsley — portfolio

An editorial, minimal art portfolio. Next.js 15 (App Router), TypeScript, Tailwind 4.
Content lives in Postgres (Neon) and images in Vercel Blob. Josephine edits everything at `/admin`.

## Run it locally (no setup)

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no environment variables it uses a local database
(PGlite, stored in `.data/`) with sample paintings, and the admin password is `admin`.

## Production setup (Vercel)

1. Push this repo to GitHub and import it in Vercel.
2. Storage tab: add **Neon** (Postgres). This sets `DATABASE_URL` automatically.
3. Storage tab: add **Blob**. This sets `BLOB_READ_WRITE_TOKEN`.
4. Environment variables:
   - `ADMIN_PASSWORD` — the password for `/admin` (use a long one).
   - `NEXT_PUBLIC_SITE_URL` — e.g. `https://josephinekingsley.com`.
   - Optional: `RESEND_API_KEY`, `RESEND_FROM` — email Josephine when an inquiry arrives.
5. Deploy. Tables are created and the site is seeded on first request.

## How Josephine updates the site

Go to `/admin` and log in.
- **Works**: add a work (drop a photo, fill in the details), change status
  (Available, Reserved, Sold) with one tap, reorder, choose what appears on the home page.
- **Exhibitions**: add or edit shows.
- **Messages**: inquiries and mailing-list sign-ups, with CSV export.
- **About and contact**: tagline, bio, email, Instagram, CV.

When the first real works are in, use "Remove sample works" on the Works page.

## Adding checkout later

Inquiries are handled in `app/actions.ts` (`sendInquiry`). Add a Stripe Checkout
session for works with status `available` and a price, and mark them sold in the webhook.

## Structure

- `app/(site)` public pages, `app/admin` admin, `app/api/upload` image upload
- `lib/db` schema, bootstrap, seed (drizzle-orm)
- `components/site`, `components/admin`
