/** @type {import('next').NextConfig} */
const nextConfig = {
  // PGlite is the zero-setup local database; it must not be bundled.
  serverExternalPackages: ['@electric-sql/pglite'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
};

export default nextConfig;
