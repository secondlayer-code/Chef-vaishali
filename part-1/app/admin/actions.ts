'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { allowed, imageType } from '@/lib/guard';
import { requireAdmin, sessionClient } from '@/lib/supabase/server';
import { fieldErrors, gallerySchema, productSchema, reviewSchema, settingsSchema } from '@/lib/validation';
import { ORDER_STATUSES, type Enquiry, type OrderStatus } from '@/lib/types';
import type { FormState } from '../actions';

export type Result = { ok: boolean; message: string; errors?: Record<string, string> };
const saved = (message = 'Saved'): Result => { revalidatePath('/', 'layout'); return { ok: true, message }; };
const failed = (e: { message: string }): Result => { console.error('[admin]', e.message); return { ok: false, message: 'Not saved. Try again.' }; };
// An update hidden by row level security changes no rows and gives no error, so count them.
const one = (r: { data: unknown[] | null; error: { message: string } | null }, msg?: string) =>
  r.error ? failed(r.error) : r.data?.length ? saved(msg) : failed({ message: 'no row changed' });

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const bad = { ok: false, message: 'That email or password is not right.' };
  try { if (!(await allowed('login', 10, 900))) return { ok: false, message: 'Too many tries. Wait 15 minutes.' }; }
  catch { return { ok: false, message: 'The database cannot be reached. Try again in a moment.' }; }
  const db = await sessionClient();
  const { data, error } = await db.auth.signInWithPassword({ email: String(fd.get('email')), password: String(fd.get('password')) });
  if (error || !data.user) return bad;
  const { data: row } = await db.from('admin_users').select('user_id').eq('user_id', data.user.id).maybeSingle();
  if (!row) { await db.auth.signOut(); return bad; }
  redirect('/admin');
}
export async function signOut() { const db = await sessionClient(); await db.auth.signOut(); redirect('/admin/login'); }

export async function setOrderStatus(id: string, status: OrderStatus): Promise<Result> {
  const { db } = await requireAdmin();
  if (!ORDER_STATUSES.includes(status)) return { ok: false, message: 'Unknown status' };
  return one(await db.from('orders').update({ status }).eq('id', id).select('id'), 'Order updated');
}
export async function setEnquiryStatus(id: string, status: Enquiry['status']): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('enquiries').update({ status }).eq('id', id).select('id'), 'Enquiry updated');
}
export async function setProductFlag(id: string, flag: 'is_available' | 'is_sold_out' | 'is_featured', value: boolean): Promise<Result> {
  const { db } = await requireAdmin();
  if (!['is_available', 'is_sold_out', 'is_featured'].includes(flag)) return { ok: false, message: 'Unknown setting' };
  return one(await db.from('products').update({ [flag]: value }).eq('id', id).select('id'));
}
export async function saveProduct(id: string | null, input: unknown): Promise<Result> {
  const { db } = await requireAdmin();
  const p = productSchema.safeParse(input);
  if (!p.success) return { ok: false, message: 'Check the marked fields.', errors: fieldErrors(p.error) };
  if (id) return one(await db.from('products').update(p.data).eq('id', id).select('id'), 'Product saved');
  const base = p.data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'item';
  for (const slug of [base, `${base}-${crypto.randomUUID().slice(0, 4)}`]) {
    const r = await db.from('products').insert({ ...p.data, slug }).select('id');
    if (r.error?.code === '23505') continue;
    return one(r, 'Product added');
  }
  return { ok: false, message: 'A product with this name already exists.' };
}
export async function deleteProduct(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('products').delete().eq('id', id).select('id'), 'Product deleted');
}
export async function uploadPhoto(fd: FormData): Promise<Result & { url?: string }> {
  const { db } = await requireAdmin();
  const file = fd.get('file');
  if (!(file instanceof File) || !file.size) return { ok: false, message: 'Choose a photo' };
  const bytes = new Uint8Array(await file.arrayBuffer()); const t = imageType(bytes);
  if (!t || file.size > 4_000_000) return { ok: false, message: 'Use a JPG, PNG or WebP photo under 4 MB' };
  const path = `${crypto.randomUUID()}.${t}`;
  const { error } = await db.storage.from('product-images').upload(path, bytes, { contentType: 'image/' + t, cacheControl: '31536000' });
  if (error) return failed(error);
  return { ok: true, message: 'Photo added', url: db.storage.from('product-images').getPublicUrl(path).data.publicUrl };
}
export async function setReviewApproved(id: string, v: boolean): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('reviews').update({ is_approved: v }).eq('id', id).select('id'), v ? 'Review is now public' : 'Review hidden');
}
export async function deleteReview(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('reviews').delete().eq('id', id).select('id'), 'Review deleted');
}
export async function addReview(_: FormState, fd: FormData): Promise<FormState> {
  const { db } = await requireAdmin();
  const p = reviewSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { ok: false, message: 'Check the marked fields.', errors: fieldErrors(p.error) };
  return one(await db.from('reviews').insert({ ...p.data, is_approved: true }).select('id'), 'Review added');
}
export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  const { db } = await requireAdmin();
  const p = settingsSchema.safeParse({ ...Object.fromEntries(fd), accepting_orders: fd.get('accepting_orders') === 'on', booked_until: fd.get('booked_until') || null });
  if (!p.success) return { ok: false, message: 'Check the marked fields.', errors: fieldErrors(p.error) };
  return one(await db.from('shop_settings').update(p.data).eq('id', 1).select('id'), 'Settings saved');
}
export async function addGalleryPhotos(input: unknown): Promise<Result> {
  const { db } = await requireAdmin();
  const p = gallerySchema.safeParse(input);
  if (!p.success) return { ok: false, message: p.error.issues[0].message };
  const base = db.storage.from('product-images').getPublicUrl('').data.publicUrl;
  const { urls, ...rest } = p.data;
  if (urls.some((u) => !u.startsWith(base))) return { ok: false, message: 'Choose the photos again' };
  const first = await topOrder(db);
  let n = 0;
  for (const src of urls) { const r = await db.from('gallery_items').insert({ ...rest, src, kind: 'photo', sort_order: first - urls.length + n++ }).select('id'); if (r.error) { revalidatePath('/', 'layout'); return failed(r.error); } }
  return saved(urls.length === 1 ? 'Photo added' : 'Photos added');
}
async function topOrder(db: Awaited<ReturnType<typeof sessionClient>>) { const { data } = await db.from('gallery_items').select('sort_order').order('sort_order').limit(1); return (data?.[0]?.sort_order as number | undefined) ?? 0; }
export async function setGalleryVisible(id: string, v: boolean): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('gallery_items').update({ is_visible: v }).eq('id', id).select('id'));
}
export async function setGalleryFirst(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('gallery_items').update({ sort_order: (await topOrder(db)) - 1 }).eq('id', id).select('id'), 'Moved to top');
}
export async function deleteGalleryItem(id: string): Promise<Result> {
  const { db } = await requireAdmin();
  return one(await db.from('gallery_items').delete().eq('id', id).select('id'), 'Deleted');
}
