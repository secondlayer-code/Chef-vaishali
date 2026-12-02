'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { placeOrder } from '@/app/actions';
import { addDays, firstDate, inr, isoInIndia, niceDate, niceTime, slots } from '@/lib/format';
import type { Order, Product, Settings } from '@/lib/types';
import { Quantity, useCart } from './Cart';
import { Field } from './Field';

export function Checkout({ products, settings: s }: { products: Product[]; settings: Settings }) {
  const { lines, ready, setQty, remove, clear } = useCart();
  const [how, setHow] = useState<'delivery' | 'pickup'>('delivery'); const [errors, setErrors] = useState<Record<string, string>>({}); const [msg, setMsg] = useState('');
  const [done, setDone] = useState<{ order: Order; wa: string } | null>(null); const [first, setFirst] = useState(''); const [busy, go] = useTransition();
  const token = useRef(''); const locked = useRef(false); const form = useRef<HTMLFormElement>(null); const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { setFirst(firstDate(s)); }, [s]);
  useEffect(() => { if (done) { scrollTo(0, 0); head.current?.focus(); } }, [done]);

  // Use today's menu prices, even if this cart was filled last week.
  const rows = lines.map((l) => { const p = products.find((x) => x.id === l.product_id); const z = p?.sizes.find((x) => x.label === l.size); return { ...l, price: z?.price ?? l.price, gone: !p || p.is_sold_out || !z }; });
  const sub = rows.reduce((n, r) => n + (r.gone ? 0 : r.price * r.quantity), 0); const fee = how === 'delivery' ? s.delivery_fee : 0; const blocked = rows.some((r) => r.gone);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (locked.current) return; locked.current = true; const f = new FormData(e.currentTarget); const g = (k: string) => String(f.get(k) ?? '');
    token.current ||= crypto.randomUUID(); // the same token on a retry means no duplicate order
    const tab = window.open('', '_blank'); // opened on the tap, so the browser does not block it
    go(async () => {
      let r: Awaited<ReturnType<typeof placeOrder>>;
      try {
        r = await placeOrder({ client_token: token.current, customer_name: g('customer_name'), phone: g('phone'), fulfilment: how, address: g('address'), needed_date: g('needed_date'), needed_time: g('needed_time'), instructions: g('instructions'),
          items: rows.map((l) => ({ product_id: l.product_id, name: l.name, size: l.size, flavour: l.flavour, egg: l.egg, note: l.note, quantity: l.quantity })) });
      } catch { r = { ok: false, message: 'No internet connection. Check it and try again.' }; }
      locked.current = false;
      if (!r.ok) {
        tab?.close(); setErrors(r.errors ?? {}); setMsg(r.message);
        const k = Object.keys(r.errors ?? {})[0]; if (k) (form.current?.elements.namedItem(k) as HTMLElement | null)?.focus(); return;
      }
      if (tab) { tab.opener = null; tab.location.href = r.wa; }
      setErrors({}); setMsg(''); setDone(r); clear(); token.current = '';
    });
  }

  if (done) return (
    <div className="wrap max-w-3xl py-16 md:py-24">
      <h1 ref={head} tabIndex={-1} className="text-[clamp(40px,7vw,72px)] text-oxblood outline-none">Order #{done.order.order_number} is saved</h1>
      <p className="my-6 max-w-[56ch] text-lg">Now send it on WhatsApp so the bakery can confirm it with you. The message is already written. Just press send.</p>
      <a href={done.wa} target="_blank" rel="noopener" className="btn btn-main">Send on WhatsApp</a>
      <div className="mt-10 grid gap-2 rounded bg-blush p-6">
        {done.order.items.map((i) => <p key={i.id} className="flex justify-between gap-4"><span>{i.quantity} x {i.name}, {i.size}</span><span className="tabular-nums">{inr(i.unit_price * i.quantity)}</span></p>)}
        {done.order.delivery_fee > 0 && <p className="flex justify-between"><span>Delivery</span><span>{inr(done.order.delivery_fee)}</span></p>}
        <p className="flex justify-between border-t border-oxblood/20 pt-2 font-semibold"><span>Total</span><span>{inr(done.order.total)}</span></p>
        <p>{done.order.fulfilment === 'delivery' ? 'Delivery' : 'Pickup'} on {niceDate(done.order.needed_date)}, {niceTime(done.order.needed_time)}</p>
      </div>
      <Link href="/menu" className="link mt-8 inline-block py-2">Back to menu</Link>
    </div>
  );
  if (!ready) return <div className="wrap min-h-[60vh] py-16" aria-busy="true"><h1 className="text-5xl">Your cart</h1></div>;
  if (!lines.length) return <div className="wrap min-h-[60vh] py-16 md:py-24"><h1 className="text-[clamp(40px,7vw,72px)]">Your cart is empty</h1><p className="my-6 text-lg text-cocoa">Pick a cake and it will show up here.</p><Link href="/menu" className="btn btn-main">Explore menu</Link></div>;

  return (
    <div className="wrap grid gap-12 py-10 md:grid-cols-[1.1fr_1fr] md:gap-20 md:py-16">
      <div>
        <h1 className="mb-8 text-[clamp(40px,6vw,64px)]">Your cart</h1>
        <ul className="grid gap-6">{rows.map((l) => (
          <li key={l.key} className="grid grid-cols-[84px_1fr] gap-4 border-t border-line pt-6">
            <Link href={`/menu/${l.slug}`} className="relative aspect-[3/4] overflow-hidden rounded bg-blush"><Image src={l.image} alt="" fill sizes="84px" className="object-cover" /></Link>
            <div className="grid content-start gap-2">
              <div className="flex justify-between gap-3"><h2 className="text-xl">{l.name}</h2><p className="font-semibold tabular-nums">{inr(l.price * l.quantity)}</p></div>
              <p className="text-cocoa">{[l.size, l.flavour, l.egg === 'egg' ? 'With egg' : 'Eggless'].filter(Boolean).join(', ')}</p>
              {l.note && <p className="break-words text-sm text-cocoa">Note: {l.note}</p>}
              {l.gone && <p className="err" role="alert">No longer available. Remove it to continue.</p>}
              <div className="flex flex-wrap items-center gap-4"><Quantity value={l.quantity} onChange={(n) => setQty(l.key, n)} label={`Quantity of ${l.name}`} /><button type="button" className="link min-h-11" onClick={() => remove(l.key)}>Remove<span className="sr-only"> {l.name}</span></button></div>
            </div>
          </li>))}</ul>
      </div>
      <form ref={form} onSubmit={submit} noValidate className="grid content-start gap-5 md:pt-3">
        <h2 className="text-3xl">Your details</h2>
        <Field label="Name" error={errors.customer_name}>{(a) => <input {...a} name="customer_name" className="field" autoComplete="name" />}</Field>
        <Field label="Phone number" error={errors.phone} hint="10 digits. We confirm your order on this number.">{(a) => <input {...a} name="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" />}</Field>
        <fieldset><legend className="label">How would you like it?</legend><div className="flex gap-2">{(['delivery', 'pickup'] as const).map((x) => <label key={x} className="chip"><input type="radio" name="fulfilment" className="sr-only" checked={how === x} onChange={() => setHow(x)} />{x === 'delivery' ? `Delivery${s.delivery_fee ? ` (${inr(s.delivery_fee)})` : ''}` : 'Pickup'}</label>)}</div></fieldset>
        {how === 'delivery' && <Field label="Delivery address" error={errors.address}>{(a) => <textarea {...a} name="address" className="field" autoComplete="street-address" maxLength={400} />}</Field>}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Date" error={errors.needed_date} hint={first ? `Earliest: ${niceDate(first)}` : undefined}>{(a) => <input {...a} name="needed_date" type="date" className="field" min={first} max={first ? addDays(isoInIndia(), 365) : undefined} />}</Field>
          <Field label="Time" error={errors.needed_time}>{(a) => <select {...a} name="needed_time" className="field" defaultValue=""><option value="">Choose a time</option>{slots(s).map((t) => <option key={t} value={t}>{niceTime(t)}</option>)}</select>}</Field>
        </div>
        <Field label="Special instructions (optional)" error={errors.instructions}>{(a) => <textarea {...a} name="instructions" className="field" maxLength={600} />}</Field>
        <dl className="grid gap-1 border-t border-line pt-5">
          <div className="flex justify-between"><dt>Items</dt><dd className="tabular-nums">{inr(sub)}</dd></div>
          {how === 'delivery' && <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular-nums">{fee ? inr(fee) : 'Free'}</dd></div>}
          <div className="flex justify-between font-display text-3xl"><dt>Total</dt><dd>{inr(sub + fee)}</dd></div>
        </dl>
        {msg && <p role="alert" className="err !text-base">{msg}</p>}
        <button className="btn btn-main" disabled={busy || blocked || !s.accepting_orders}>{busy ? 'Saving your order' : s.accepting_orders ? 'Order on WhatsApp' : 'Not taking orders right now'}</button>
        <p className="text-sm text-cocoa">No payment is taken here. The bakery confirms the order and payment with you on WhatsApp. Your details are used only for this order.</p>
      </form>
    </div>
  );
}
