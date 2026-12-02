import { AddGallery, GalleryRow } from '@/components/admin/GalleryForms';
import { requireAdmin } from '@/lib/supabase/server';
import type { GalleryItem } from '@/lib/types';
export default async function GalleryAdmin() {
  const { db } = await requireAdmin();
  const [g, p] = await Promise.all([db.from('gallery_items').select('*').order('sort_order').order('created_at', { ascending: false }).limit(500), db.from('products').select('slug,name').order('name')]);
  if (g.error) throw new Error(g.error.message);
  return <><h1 className="mb-4 text-4xl">Gallery</h1><AddGallery products={(p.data ?? []).map((x) => ({ slug: x.slug, name: x.name }))} /><ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">{(g.data as GalleryItem[]).map((x) => <GalleryRow key={x.id} x={x} />)}</ul></>;
}
