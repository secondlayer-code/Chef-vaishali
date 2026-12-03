import type { Order } from './types';
import { inr, niceDate, niceTime } from './format';

export const waLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export function orderMessage(o: Order) {
  const items = o.items.map((i, n) => {
    const opts = [i.size, i.flavour, i.egg === 'egg' ? 'With egg' : 'Eggless'].filter(Boolean).join(', ');
    return `${n + 1}. *${i.name}* x ${i.quantity}\n   ${opts}\n   ${inr(i.unit_price * i.quantity)}${i.note ? `\n   Note: ${i.note}` : ''}`;
  }).join('\n');
  return [
    `*New order #${o.order_number}*`, '', items, '',
    `Items: ${inr(o.subtotal)}`,
    o.delivery_fee ? `Delivery: ${inr(o.delivery_fee)}` : null,
    `*Total: ${inr(o.total)}*`, '',
    `Name: ${o.customer_name}`, `Phone: ${o.phone}`,
    o.fulfilment === 'delivery' ? `Delivery to: ${o.address}` : 'Pickup from the bakery',
    `When: ${niceDate(o.needed_date)}, ${niceTime(o.needed_time)}`,
    o.instructions ? `Instructions: ${o.instructions}` : null,
  ].filter((x) => x !== null).join('\n');
}
