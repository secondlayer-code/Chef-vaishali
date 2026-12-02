'use client';
import { setOrderStatus } from '@/app/admin/actions';
import { inr, niceDate, niceTime, waPhone } from '@/lib/format';
import { waLink } from '@/lib/whatsapp';
import { ORDER_STATUSES, type Order, type OrderStatus } from '@/lib/types';
import { useSave } from './ui';
const TONE: Record<OrderStatus, string> = { pending: 'bg-[#FFE9B8] text-[#5C3B00]', confirmed: 'bg-[#DCEBFF] text-[#123E75]', preparing: 'bg-[#EADFFF] text-[#47208A]', ready: 'bg-[#D5F0DD] text-[#1C5231]', completed: 'bg-[#E6E2E0] text-walnut', cancelled: 'bg-[#FAD9D9] text-danger' };
export function OrderCard({ o }: { o: Order }) {
  const { run, busy, note } = useSave();
  return (
    <li className="grid content-start gap-4 rounded bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 className="text-2xl">#{o.order_number} {o.customer_name}</h2><p className="text-cocoa">{o.fulfilment === 'delivery' ? 'Delivery' : 'Pickup'} on <strong className="text-walnut">{niceDate(o.needed_date)}, {niceTime(o.needed_time)}</strong></p></div>
        <label className="grid gap-1 text-sm"><span className="sr-only">Status of order {o.order_number}</span>
          <select className={`min-h-11 rounded-full border-0 px-4 font-semibold capitalize ${TONE[o.status]}`} value={o.status} disabled={busy} onChange={(e) => { const v = e.target.value as OrderStatus; run(() => setOrderStatus(o.id, v)); }}>{ORDER_STATUSES.map((s) => <option key={s} value={s} className="bg-white capitalize text-walnut">{s[0].toUpperCase() + s.slice(1)}</option>)}</select></label>
      </div>
      <ul className="grid gap-2 border-y border-line py-3">{o.items.map((i) => <li key={i.id} className="flex justify-between gap-4"><span>{i.quantity} x <strong>{i.name}</strong><span className="block text-sm text-cocoa">{[i.size, i.flavour, i.egg === 'egg' ? 'With egg' : 'Eggless'].filter(Boolean).join(', ')}</span>{i.note && <span className="block break-words text-sm">Note: {i.note}</span>}</span><span className="tabular-nums">{inr(i.unit_price * i.quantity)}</span></li>)}</ul>
      <p className="flex justify-between"><span className="text-cocoa">{o.delivery_fee ? `Includes ${inr(o.delivery_fee)} delivery` : 'Total'}</span><strong className="text-lg">{inr(o.total)}</strong></p>
      {o.address && <p className="break-words"><span className="text-cocoa">Address: </span>{o.address}</p>}
      {o.instructions && <p className="break-words"><span className="text-cocoa">Instructions: </span>{o.instructions}</p>}
      <div className="flex flex-wrap items-center gap-3"><a className="btn btn-line !min-h-11" href={`tel:${o.phone}`}>Call {o.phone}</a><a className="btn btn-main !min-h-11" target="_blank" rel="noopener" href={waLink(waPhone(o.phone), `Hi ${o.customer_name}, this is The Street Bakery about your order #${o.order_number}.`)}>WhatsApp</a>{note}</div>
      <p className="text-sm text-cocoa">Ordered {new Date(o.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}</p>
    </li>
  );
}
