import { EnquiryCard } from '@/components/admin/EnquiryCard';
import { requireAdmin } from '@/lib/supabase/server';
import type { Enquiry } from '@/lib/types';
export default async function Enquiries() {
  const { db } = await requireAdmin();
  const { data, error } = await db.from('enquiries').select('*').order('created_at', { ascending: false }).limit(100); if (error) throw new Error(error.message);
  // Photos are private: each link works for one hour only.
  const list = await Promise.all((data as Enquiry[]).map(async (e) => ({ e, photo: e.image_path ? (await db.storage.from('enquiry-images').createSignedUrl(e.image_path, 3600)).data?.signedUrl ?? '' : '' })));
  return <><h1 className="mb-6 text-4xl">Custom cake enquiries</h1>{list.length ? <ul className="grid gap-4 lg:grid-cols-2">{list.map(({ e, photo }) => <EnquiryCard key={e.id} e={e} photo={photo} />)}</ul> : <p className="rounded bg-white p-8 text-lg">No enquiries yet.</p>}</>;
}
