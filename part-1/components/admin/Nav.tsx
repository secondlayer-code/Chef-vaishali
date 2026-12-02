'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const LINKS = [['/admin', 'Orders'], ['/admin/enquiries', 'Enquiries'], ['/admin/products', 'Products'], ['/admin/gallery', 'Gallery'], ['/admin/reviews', 'Reviews'], ['/admin/settings', 'Settings']] as const;
export function Nav({ counts }: { counts: Record<string, number> }) {
  const p = usePathname();
  return (
    <nav aria-label="Dashboard" className="-mx-5 flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
      {LINKS.map(([h, t]) => { const on = h === '/admin' ? p === h : p.startsWith(h); return <Link key={h} href={h} aria-current={on ? 'page' : undefined} className="chip aria-[current]:border-oxblood aria-[current]:bg-oxblood aria-[current]:text-white">{t}{counts[h] > 0 && <span className="ml-2 rounded-full bg-rose px-2 text-sm text-white">{counts[h]}<span className="sr-only"> waiting</span></span>}</Link>; })}
    </nav>
  );
}
