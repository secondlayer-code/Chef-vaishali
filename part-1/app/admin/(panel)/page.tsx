import Link from 'next/link';
import { OrderCard } from '@/components/admin/OrderCard';
import { requireAdmin } from '@/lib/supabase/server';
import { ORDER_STATUSES, type Order, type OrderItem } from '@/lib/types';
export default async function Orders({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { db } = await requireAdmin(); const { status } = await searchParams; const f = ORDER_STATUSES.find((s) => s === status);
  let q = db.from('orders').select('*').order('created_at', { ascending: false }).limit(200); if (f) q = q.eq('status', f);
  const { data, error } = await q; if (error) throw new Error(error.message);
  const ids = (data as Order[]).map((o) => o.id);
  const { data: items } = ids.length ? await db.from('order_items').select('*').in('order_id', ids) : { data: [] };
  const orders = (data as Order[]).map((o) => ({ ...o, items: (items as OrderItem[] ?? []).filter((i) => i.order_id === o.id) }));
  return (
    <>
      <h1 className="mb-4 text-4xl">Orders</h1>
      <nav aria-label="Filter orders" className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none]">{['all', ...ORDER_STATUSES].map((s) => <Link key={s} href={s === 'all' ? '/admin' : `/admin?status=${s}`} aria-current={(f ?? 'all') === s ? 'page' : undefined} className="chip capitalize aria-[current]:border-rose aria-[current]:text-rose">{s}</Link>)}</nav>
      {orders.length ? <ul className="grid gap-4 lg:grid-cols-2">{orders.map((o) => <OrderCard key={o.id} o={o} />)}</ul> : <p className="rounded bg-white p-8 text-lg">No {f ?? ''} orders yet. New ones show up here by themselves.</p>}
    </>
  );
}
