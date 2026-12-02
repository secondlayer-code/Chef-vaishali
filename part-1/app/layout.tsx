import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Pinyon_Script } from 'next/font/google';
import { SITE } from '@/lib/site';
import './globals.css';

const pinyon = Pinyon_Script({ weight: '400', subsets: ['latin'], variable: '--font-pinyon', display: 'swap' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'The Street Bakery: eggless cakes in Patiala', template: '%s | The Street Bakery' },
  description: 'Handmade eggless cakes, wedding cakes and hampers by Chef Vaishali Rana. Order online in Patiala and Chandigarh.',
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN', images: ['/photos/red-rose-tier.webp'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#FFFFFF', viewportFit: 'cover' };

export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN" data-scroll-behavior="smooth" className={`${pinyon.variable} ${hanken.variable}`}><body>{children}</body></html>;
}
