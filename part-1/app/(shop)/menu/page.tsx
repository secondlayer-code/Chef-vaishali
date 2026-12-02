import type { Metadata } from 'next';
import { MenuBrowser } from '@/components/MenuBrowser';
import { getProducts } from '@/lib/data';

export const metadata: Metadata = { title: 'Menu: cakes, pastries, brownies and cupcakes', description: 'See eggless cakes, pastries, brownies, cupcakes and hampers with prices, sizes and flavours.', alternates: { canonical: '/menu' } };
export default async function Menu() {
  return <><div className="wrap page-head"><h1 className="script">The menu</h1></div><MenuBrowser products={await getProducts()} /></>;
}
