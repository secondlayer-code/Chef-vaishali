'use server';
import { after } from 'next/server';
import { emailOwner } from '@/lib/email';
import { allowed, imageType } from '@/lib/guard';
import { inr, isoInIndia, niceDate, niceTime } from '@/lib/format';
import { serviceClient } from '@/lib/supabase/service';
import { enquirySchema, fieldErrors, orderSchema, reviewSchema, type OrderInput } from '@/lib/validation';
import { orderMessage, waLink } from '@/lib/whatsapp';
import { SITE } from '@/lib/site';
import type { Order } from '@/lib/types';

type Fail = { ok: false; message: string; errors?: Record<string, string> };
const TOO_MANY: Fail = { ok: false, message: 'Too many tries from this connection. Wait a few minutes and try again.' };
const CHECK = 'Check the marked fields.';

export async function placeOrder(input: OrderInput): Promise<Fail | { ok: true; order: Order; wa: string }> {
  const p = orderSchema.safeParse(input);
  if (!p.success) return { ok: false, message: CHECK, errors: fieldErrors(p.error) };
  try {
    if (!(await allowed('order', 8, 600))) return TOO_MANY;
    const db = serviceClient();
    const { data, error } = await db.rpc('place_order', { p: p.data });
    if (error) {
      const m = error.message;
      if (m.includes('SHOP_CLOSED')) return { ok: false, message: 'The bakery is not taking orders right now.' };
      if (m.includes('BAD_DATE')) return { ok: false, message: CHECK, errors: { needed_date: 'The kitchen is not free on this date. Choose a later one.' } };
      if (m.includes('BAD_TIME')) return { ok: false, message: CHECK, errors: { needed_time: 'Choose one of the listed times.' } };
      if (m.includes('ITEM_UNAVAILABLE:')) return { ok: false, message: `${m.split(':')[1]} has just sold out. Remove it to continue.` };
      if (m.includes('ITEM_CHANGED:')) return { ok: false, message: `${m.split(':')[1]} has changed. Remove it and add it again.` };
      console.error('[order]', m); return { ok: false, message: 'Your order was not saved. Try again in a moment.' };
    }
    const order = data as Order;
    const { data: s } = await db.from('shop_settings').select('whatsapp_number').eq('id', 1).maybeSingle();
    after(() => emailOwner(`New order #${order.order_number}: ${inr(order.total)}`, [
      ['Customer', order.customer_name], ['Phone', order.phone],
      ['Items', order.items.map((i) => `${i.quantity} x ${i.name} (${[i.size, i.flavour, i.egg].filter(Boolean).join(', ')})${i.note ? ': ' + i.note : ''}`).join('\n')],
      ['Total', inr(order.total)], ['How', order.fulfilment], ['Address', order.address],
      ['When', `${niceDate(order.needed_date)}, ${niceTime(order.needed_time)}`], ['Instructions', order.instructions],
    ], '/admin'));
    return { ok: true, order, wa: waLink(s?.whatsapp_number ?? SITE.phone, orderMessage(order)) };
  } catch (e) { console.error('[order]', e); return { ok: false, message: 'Your order was not saved. Try again in a moment.' }; }
}

export type FormState = { ok: boolean; message: string; errors?: Record<string, string> } | null;

export async function sendEnquiry(_: FormState, fd: FormData): Promise<FormState> {
  if (fd.get('website')) return { ok: true, message: 'Thanks!' }; // hidden field: only bots fill it
  const p = enquirySchema.safeParse(Object.fromEntries([...fd].filter(([k]) => k !== 'image')));
  if (!p.success) return { ok: false, message: CHECK, errors: fieldErrors(p.error) };
  if (p.data.needed_date <= isoInIndia()) return { ok: false, message: CHECK, errors: { needed_date: 'Choose a date after today' } };
  try {
    if (!(await allowed('enquiry', 5, 3600))) return TOO_MANY;
    const db = serviceClient(); let image_path: string | null = null;
    const file = fd.get('image');
    if (file instanceof File && file.size) {
      const bytes = new Uint8Array(await file.arrayBuffer()); const t = imageType(bytes);
      if (!t || file.size > 4_000_000) return { ok: false, message: CHECK, errors: { image: 'Use a JPG, PNG or WebP photo under 4 MB' } };
      image_path = `${crypto.randomUUID()}.${t}`;
      const up = await db.storage.from('enquiry-images').upload(image_path, bytes, { contentType: 'image/' + t });
      if (up.error) throw up.error;
    }
    const { error } = await db.from('enquiries').insert({ ...p.data, image_path });
    if (error) throw error;
    after(() => emailOwner(`Custom cake enquiry from ${p.data.customer_name}`, [
      ['Phone', p.data.phone], ['Cake', p.data.cake_type], ['Flavour', p.data.flavour], ['Size', p.data.size],
      ['Needed', niceDate(p.data.needed_date)], ['Details', p.data.details], ['Photo', image_path ? 'Attached. See the dashboard.' : ''],
    ], '/admin/enquiries'));
    return { ok: true, message: 'Enquiry sent. We will reply on your phone number.' };
  } catch (e) { console.error('[enquiry]', e); return { ok: false, message: 'Your enquiry was not sent. Try again in a moment.' }; }
}

export async function sendReview(_: FormState, fd: FormData): Promise<FormState> {
  if (fd.get('website')) return { ok: true, message: 'Thanks!' };
  const p = reviewSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { ok: false, message: CHECK, errors: fieldErrors(p.error) };
  try {
    if (!(await allowed('review', 3, 3600))) return TOO_MANY;
    const { error } = await serviceClient().from('reviews').insert({ ...p.data, is_approved: false });
    if (error) throw error;
    return { ok: true, message: 'Thank you. Your review will show here once the bakery approves it.' };
  } catch (e) { console.error('[review]', e); return { ok: false, message: 'Your review was not sent. Try again in a moment.' }; }
}
