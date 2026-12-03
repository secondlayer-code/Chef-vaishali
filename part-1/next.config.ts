import type { NextConfig } from 'next';
const supa = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;
const local = supa ? ['localhost', '127.0.0.1'].includes(supa.hostname) : false;
const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  experimental: { serverActions: { bodySizeLimit: '4.4mb' } },
  images: {
    formats: ['image/webp'], // fast to make, so the first visitor does not wait
    qualities: [75, 85],
    dangerouslyAllowLocalIP: local, // only for the local test backend
    remotePatterns: supa ? [{ protocol: supa.protocol.replace(':', '') as 'http' | 'https', hostname: supa.hostname, port: supa.port, pathname: '/storage/v1/object/public/**' }] : [],
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ...(process.env.HIDE_FROM_GOOGLE === 'true' ? [{ key: 'X-Robots-Tag', value: 'noindex' }] : []),
    ] }, { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }];
  },
};
export default config;
