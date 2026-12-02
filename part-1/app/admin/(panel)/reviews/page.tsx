import { AddReview, ReviewRow } from '@/components/admin/Reviews';
import { requireAdmin } from '@/lib/supabase/server';
import type { Review } from '@/lib/types';
export default async function Reviews() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from('reviews').select('*').order('created_at', { ascending: false }).limit(200); if (error) throw new Error(error.message);
  return <><h1 className="mb-2 text-4xl">Reviews</h1><p className="mb-6 text-cocoa">Reviews stay hidden until you turn them on.</p><div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">{data.length ? <ul className="grid gap-3">{(data as Review[]).map((r) => <ReviewRow key={r.id} r={r} />)}</ul> : <p className="rounded bg-white p-8">No reviews yet.</p>}<AddReview /></div></>;
}
