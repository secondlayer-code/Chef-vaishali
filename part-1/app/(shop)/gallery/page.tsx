import type { Metadata } from 'next';
import { GalleryWall } from '@/components/GalleryWall';
import { getGallery, getSettings } from '@/lib/data';
import { SITE } from '@/lib/site';
export const metadata: Metadata = { title: 'Gallery: wedding, engagement and birthday cakes', description: 'Photos and videos of real cakes by Chef Vaishali Rana in Patiala. Tap any cake to order one like it.', alternates: { canonical: '/gallery' } };
export default async function GalleryPage() {
  const [items, s] = await Promise.all([getGallery(), getSettings()]);
  return (
    <>
      <div className="wrap page-head"><h1 className="script">The gallery</h1><p className="text-cocoa">Every cake here was made by the bakery. Tap one to see it full screen.</p></div>
      {items.length ? <GalleryWall items={items} phone={s.whatsapp_number} /> : <p className="wrap py-10">New photos are coming soon.</p>}
      <p className="wrap py-8"><a href={SITE.instagram} target="_blank" rel="noopener" className="btn btn-line">More on Instagram {SITE.handle}</a></p>
    </>
  );
}
