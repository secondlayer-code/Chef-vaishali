'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './Cart';

const LINKS = [['/gallery', 'Gallery'], ['/menu', 'Menu'], ['/custom-cakes', 'Custom cakes']] as const;
export function Header({ notice, wa }: { notice: string; wa: string }) {
  const { count, ready } = useCart(); const path = usePathname();
  return (
    <>
    <header className="sticky top-0 z-40 bg-icing">
      <div className="wrap flex h-14 items-center justify-between gap-4 md:h-16">
        <Link href="/" className="flex items-center gap-2.5" aria-label="The Street Bakery, home"><Image src="/logo.png" alt="" width={40} height={40} className="rounded-full" priority /><span className="font-semibold leading-none">The Street Bakery</span></Link>
        <nav aria-label="Main" className="hidden gap-8 md:flex">{LINKS.map(([h, t]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined} className="py-3 hover:text-rose aria-[current]:text-rose">{t}</Link>)}</nav>
        <div className="flex items-center gap-1">
          <a href={wa} target="_blank" rel="noopener" className="flex min-h-11 items-center px-3 font-semibold text-leaf">WhatsApp</a>
          <Link href="/cart" className="btn btn-main !min-h-11 !px-4 max-md:!hidden">Cart<span className="tabular-nums">{ready ? count : 0}</span></Link>
        </div>
      </div>
    </header>
      {notice && <p className="bg-blush px-5 py-1.5 text-center text-[13px] leading-snug md:text-sm">{notice}</p>}
    </>
  );
}
