import Link from 'next/link';
import { nicePhone, niceTime } from '@/lib/format';
import { SITE } from '@/lib/site';
import { waLink } from '@/lib/whatsapp';
import type { Settings } from '@/lib/types';

const hour = (h: number) => niceTime(`${String(h).padStart(2, '0')}:00`);
export function Footer({ settings: s }: { settings: Settings }) {
  return (
    <footer className="bg-oxblood text-[#FBE9E4]">
      <div className="wrap grid gap-x-12 gap-y-4 py-8 md:grid-cols-[1.4fr_1fr_1fr] md:py-14">
        <div><p className="script text-5xl">The Street Bakery</p><p className="mt-2">{SITE.area}. Pickup and delivery, {hour(s.open_hour)} to {hour(s.close_hour)}.</p></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 md:grid md:content-start"><Link className="py-2 hover:underline" href="/gallery">Gallery</Link><Link className="py-2 hover:underline" href="/menu">Menu</Link><Link className="py-2 hover:underline" href="/custom-cakes">Custom cakes</Link></nav>
        <div className="flex flex-wrap gap-x-6 md:grid md:content-start"><a className="py-2 hover:underline" href={waLink(s.whatsapp_number, 'Hi! I have a question about a cake.')} target="_blank" rel="noopener">WhatsApp {nicePhone(s.whatsapp_number)}</a><a className="py-2 hover:underline" href={SITE.instagram} target="_blank" rel="noopener">Instagram {SITE.handle}</a></div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 border-t border-white/20 py-3 text-sm"><p>FSSAI registered</p><Link href="/admin" className="py-2 hover:underline">Owner login</Link></div>
    </footer>
  );
}
