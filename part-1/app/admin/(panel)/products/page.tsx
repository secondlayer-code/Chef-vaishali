import Image from 'next/image';
import Link from 'next/link';
import { ProductToggles } from '@/components/admin/ProductToggles';
import { requireAdmin } from '@/lib/supabase/server';
import { inr } from '@/lib/format';
import { CATEGORIES, type Product } from '@/lib/types';
export default async function Products() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from('products').select('*').order('sort_order').order('name'); if (error) throw new Error(error.message);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4"><h1 className="text-4xl">Products</h1><Link href="/admin/products/new" className="btn btn-main">Add a product</Link></div>
      <ul className="grid gap-3">{(data as Product[]).map((p) => (
        <li key={p.id} className="grid grid-cols-[72px_1fr] gap-4 rounded bg-white p-4 md:grid-cols-[72px_1fr_auto_auto] md:items-center">
          <div className="relative aspect-[3/4] overflow-hidden rounded bg-blush"><Image src={p.images[0] || '/logo.png'} alt="" fill sizes="72px" className="object-cover" /></div>
          <div><h2 className="text-xl">{p.name}</h2><p className="text-cocoa">{CATEGORIES.find((c) => c.id === p.category)?.label}, from {inr(Math.min(...p.sizes.map((s) => s.price)))}</p></div>
          <div className="col-span-2 flex flex-wrap gap-x-6 md:col-span-1"><ProductToggles p={p} /></div>
          <Link href={`/admin/products/${p.id}`} className="btn btn-line col-span-2 !min-h-11 md:col-span-1">Edit<span className="sr-only"> {p.name}</span></Link>
        </li>))}</ul>
    </>
  );
}
