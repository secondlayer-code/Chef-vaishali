'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './Cart';
const T = [['/', 'Home', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'], ['/gallery', 'Gallery', 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9h.01'], ['/menu', 'Menu', 'M4 20h16M5 20v-8h14v8M5 15c2.3 2 4.6 2 7 0s4.700 2 7 0M12 12V8M12 5v.01'], ['/custom-cakes', 'Custom', 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3'], ['/cart', 'Cart', 'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0']] as const;
export function TabBar() {
  const p = usePathname(); const { count, ready } = useCart();
  if (p === '/cart' || p.startsWith('/menu/')) return null; // these pages have their own order bar
  return <nav aria-label="Quick links" className="tabbar">{T.map(([h, t, d]) => <Link key={h} href={h} aria-current={p === h ? 'page' : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{t}{h === '/cart' && ready && count > 0 && <span className="tab-count">{count}<span className="sr-only"> items</span></span>}</Link>)}</nav>;
}
