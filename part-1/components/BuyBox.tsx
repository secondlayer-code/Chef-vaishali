'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { inr } from '@/lib/format';
import type { Product } from '@/lib/types';
import { Quantity, useCart } from './Cart';
import { PLACEHOLDER } from './ProductCard';

export function BuyBox({ p, accepting }: { p: Product; accepting: boolean }) {
  const { add } = useCart(); const router = useRouter();
  const [size, setSize] = useState(0); const [flavour, setFlavour] = useState(p.flavours[0] ?? ''); const [egg, setEgg] = useState<'egg' | 'eggless'>(p.egg_option === 'egg' ? 'egg' : 'eggless');
  const [qty, setQty] = useState(1); const [note, setNote] = useState(''); const [done, setDone] = useState('');
  const s = p.sizes[size] ?? p.sizes[0]; const off = p.is_sold_out || !accepting;
  const put = () => add({ product_id: p.id, slug: p.slug, name: p.name, image: p.images[0] || PLACEHOLDER, size: s.label, flavour, egg, note: note.trim(), quantity: qty, price: s.price });
  return (
    <div className="grid gap-5">
      <p className="text-3xl font-semibold" aria-live="polite">{inr(s.price)}</p>
      <fieldset><legend className="label">Size</legend><div className="flex flex-wrap gap-2">{p.sizes.map((z, i) => <label key={z.label} className="chip"><input type="radio" name="size" className="sr-only" checked={i === size} onChange={() => setSize(i)} />{z.label}</label>)}</div></fieldset>
      {p.flavours.length > 0 && <fieldset><legend className="label">Flavour</legend><div className="flex flex-wrap gap-2">{p.flavours.map((f) => <label key={f} className="chip"><input type="radio" name="flavour" className="sr-only" checked={f === flavour} onChange={() => setFlavour(f)} />{f}</label>)}</div></fieldset>}
      {p.egg_option === 'both' ? <fieldset><legend className="label">Egg or eggless</legend><div className="flex gap-2">{(['eggless', 'egg'] as const).map((e) => <label key={e} className="chip"><input type="radio" name="egg" className="sr-only" checked={e === egg} onChange={() => setEgg(e)} />{e === 'egg' ? 'With egg' : 'Eggless'}</label>)}</div></fieldset>
        : <p className={p.egg_option === 'eggless' ? 'font-semibold text-leaf' : 'font-semibold'}>{p.egg_option === 'eggless' ? 'Eggless' : 'Made with egg'}</p>}
      <div><label className="label" htmlFor="note">Special instructions</label><textarea rows={2} style={{ minHeight: 72 }} id="note" className="field" maxLength={300} placeholder="Name on the cake, colours, allergies" value={note} onChange={(e) => setNote(e.target.value)} /></div>
      <div><p className="label">Quantity</p><Quantity value={qty} onChange={setQty} label="Quantity" /></div>
      {off ? <p className="rounded bg-blush p-4" role="status">{p.is_sold_out ? 'This is sold out right now.' : 'We are not taking orders right now.'} <Link href="/custom-cakes" className="link">Ask about a custom cake</Link></p> : (
        <div className="buy-bar grid grid-cols-[1fr_1.5fr] gap-3">
          <button type="button" className="btn btn-line !px-3" onClick={() => { put(); setDone(`${qty} x ${p.name} added`); }}>Add to cart</button>
          <button type="button" className="btn btn-main !px-3" onClick={() => { put(); router.push('/cart'); }}>Order now, {inr(s.price * qty)}</button>
        </div>
      )}
      <p role="status" className="min-h-6">{done && <>{done}. <Link href="/cart" className="link">View cart</Link></>}</p>
    </div>
  );
}
