import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/admin/Nav';
import { Refresh } from '@/components/admin/Refresh';
import { signOut } from '../actions';
import { requireAdmin } from '@/lib/supabase/server';
export const metadata: Metadata = { title: 'Dashboard', robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function Panel({ children }: { children: React.ReactNode }) {
  const { db } = await requireAdmin();
  const [o, e, r] = await Promise.all([db.from('orders').select('id').eq('status', 'pending'), db.from('enquiries').select('id').eq('status', 'new'), db.from('reviews').select('id').eq('is_approved', false)]);
  return (
    <div className="min-h-screen bg-[#FAF5F3]">
      <Refresh />
      <header className="border-b border-line bg-white"><div className="wrap"><div className="flex items-center justify-between gap-3 pt-3"><p className="font-display text-xl text-oxblood">The Street Bakery</p><div className="flex items-center gap-4"><Link href="/" className="link py-2" target="_blank">See website</Link><form action={signOut}><button className="link min-h-11">Log out</button></form></div></div>
        <Nav counts={{ '/admin': o.data?.length ?? 0, '/admin/enquiries': e.data?.length ?? 0, '/admin/reviews': r.data?.length ?? 0 }} /></div></header>
      <main className="wrap py-8">{children}</main>
    </div>
  );
}
