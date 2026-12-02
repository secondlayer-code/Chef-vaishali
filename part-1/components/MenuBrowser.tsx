'use client';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { CATEGORIES, type Product } from '@/lib/types';
import { ProductCard, ProductRow } from './ProductCard';

export function MenuBrowser({ products }: { products: Product[] }) {
  const [cat, setCat] = useState('all'); const [q, setQ] = useState(''); const [egg, setEgg] = useState(false); const [open, setOpen] = useState(false);
  const dq = useDeferredValue(q);
  useEffect(() => { const c = new URLSearchParams(location.search).get('category'); if (CATEGORIES.some((x) => x.id === c)) setCat(c!); }, []);
  const choose = (c: string) => { setCat(c); history.replaceState(null, '', c === 'all' ? '/menu' : `/menu?category=${c}`); };
  const list = useMemo(() => {
    const words = dq.toLowerCase().split(/\s+/).filter(Boolean);
    return products.filter((p) => (cat === 'all' || p.category === cat) && (!egg || p.egg_option !== 'egg') && (!open || !p.is_sold_out)
      && words.every((w) => `${p.name} ${p.description} ${p.flavours.join(' ')} ${p.category}`.toLowerCase().includes(w)));
  }, [products, cat, dq, egg, open]);
  const pics = list.filter((p) => p.images.length), words = list.filter((p) => !p.images.length);
  return (
    <>
      <div className="filter-bar"><div className="wrap grid gap-2 md:grid-cols-[1fr_300px] md:items-center">
        <div className="chips" role="group" aria-label="Category">{[{ id: 'all', label: 'All' }, ...CATEGORIES.filter((c) => products.some((p) => p.category === c.id))].map((c) => <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => choose(c.id)}>{c.label}</button>)}</div>
        <input type="search" aria-label="Search the menu" placeholder="Search cakes or flavours" className="field" value={q} onChange={(e) => setQ(e.target.value)} />
      </div></div>
      <div className="wrap pb-10 pt-3">
        <div className="mb-3 flex flex-wrap items-center gap-x-5 text-[15px]">
          <p aria-live="polite" className="sr-only">{list.length} {list.length === 1 ? 'item' : 'items'}</p>
          <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-oxblood" checked={egg} onChange={(e) => setEgg(e.target.checked)} />Eggless only</label>
          <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5 accent-oxblood" checked={open} onChange={(e) => setOpen(e.target.checked)} />Hide sold out</label>
        </div>
        {pics.length > 0 && <ul className="menu-grid">{pics.map((p, i) => <li key={p.id}><ProductCard p={p} eager={i < 4} sizes="(max-width: 768px) 46vw, (max-width: 1024px) 30vw, 290px" /></li>)}</ul>}
        {words.length > 0 && <section className="mt-8 max-w-2xl" aria-labelledby="small"><h2 id="small" className="text-2xl">{pics.length ? 'Smaller treats' : 'Treats'}</h2>{words.map((p) => <ProductRow key={p.id} p={p} />)}</section>}
        {list.length === 0 && <div className="py-12"><p className="text-2xl">Nothing matches that</p><button type="button" className="link mt-3 py-2" onClick={() => { setQ(''); setEgg(false); setOpen(false); choose('all'); }}>Show the whole menu</button></div>}
      </div>
    </>
  );
}
