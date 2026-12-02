import Image from 'next/image';
import Link from 'next/link';
import { EGG_LABEL, type Product } from '@/lib/types';
import { inr } from '@/lib/format';

export const PLACEHOLDER = '/logo.png';
const from = (p: Product) => `${p.sizes.length > 1 ? 'From ' : ''}${inr(Math.min(...p.sizes.map((s) => s.price)))}`;
export function ProductCard({ p, sizes, eager }: { p: Product; sizes: string; eager?: boolean }) {
  return (
    <Link href={`/menu/${p.slug}`} className="card group">
      <div className="card-pic">
        <Image src={p.images[0] || PLACEHOLDER} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} className={`object-cover ${p.is_sold_out ? 'opacity-60 grayscale' : ''}`} />
        {p.images[1] && <Image src={p.images[1]} alt="" fill sizes={sizes} className="card-alt object-cover" />}
        {p.is_sold_out && <span className="absolute left-2 top-2 rounded-full bg-walnut px-3 py-1 text-sm text-white">Sold out</span>}
      </div>
      <h3 className="mt-2.5 text-[16px] leading-tight group-hover:text-rose md:text-lg">{p.name}</h3>
      <p className="mt-0.5 text-[15px]">{from(p)} <span className="text-sm text-leaf">{EGG_LABEL[p.egg_option]}</span></p>
    </Link>
  );
}
/** For items that have no photo yet: words only, never a stand-in picture. */
export function ProductRow({ p }: { p: Product }) {
  return (
    <Link href={`/menu/${p.slug}`} className="group flex items-baseline justify-between gap-4 border-b border-line py-4">
      <span><span className="block font-semibold group-hover:text-rose">{p.name}</span><span className="text-[15px] text-cocoa">{p.description}</span></span>
      <span className="shrink-0 text-right">{p.is_sold_out ? 'Sold out' : from(p)}</span>
    </Link>
  );
}
