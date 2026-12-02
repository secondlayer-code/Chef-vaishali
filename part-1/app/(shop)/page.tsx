import Link from 'next/link';
import { Clip } from '@/components/Clip';
import { GalleryWall } from '@/components/GalleryWall';
import { ProductCard } from '@/components/ProductCard';
import { ReviewForm } from '@/components/ReviewForm';
import { Showcase } from '@/components/Showcase';
import { getGallery, getProducts, getReviews, getSettings } from '@/lib/data';
import { SITE } from '@/lib/site';

export default async function Home() {
  const [products, reviews, gallery, settings] = await Promise.all([getProducts(), getReviews(), getGallery(), getSettings()]);
  const best = products.filter((p) => p.is_featured && p.images.length);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Bakery', name: SITE.name, url: SITE.url, image: `${SITE.url}/photos/red-rose-tier.webp`, telephone: '+' + SITE.phone, founder: SITE.chef,
    address: { '@type': 'PostalAddress', addressLocality: 'Patiala', addressRegion: 'Punjab', addressCountry: 'IN' }, areaServed: ['Patiala', 'Chandigarh'], sameAs: [SITE.instagram], hasMenu: `${SITE.url}/menu`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <Showcase />

      {best.length > 0 && <section className="sec" aria-labelledby="best">
        <div className="wrap sec-head"><h2 id="best">Best sellers</h2><Link href="/menu" className="link">Full menu</Link></div>
        <div className="rail" tabIndex={0} role="region" aria-label="Best sellers, scroll sideways">{best.map((p) => <div key={p.id}><ProductCard p={p} sizes="(max-width: 768px) 44vw, 290px" /></div>)}</div>
      </section>}

      {gallery.length > 0 && <section className="sec" aria-labelledby="wall">
        <div className="wrap sec-head"><h2 id="wall">From the cake table</h2><Link href="/gallery" className="link">See all {gallery.length}</Link></div>
        <GalleryWall items={gallery} phone={settings.whatsapp_number} limit={9} />
      </section>}

      <section className="maker" aria-labelledby="own">
        <div className="maker-film"><Clip src="/videos/vintage-setup.mp4" poster="/photos/chef-vintage.webp" alt="Chef Vaishali Rana setting the top tier on a wedding cake" sizes="(max-width: 768px) 100vw, 45vw" /></div>
        <div className="maker-text"><h2 id="own"><span className="script">Have a cake in mind?</span></h2><p>Send a photo and your date. Chef Vaishali Rana replies with a price.</p><Link href="/custom-cakes" className="btn btn-light">Ask about your cake</Link></div>
      </section>

      <section id="reviews" className="sec" aria-labelledby="rev">
        <div className="wrap">
          <h2 id="rev" className="mb-4">Reviews</h2>
          {reviews.length > 0 && <ul className="mb-4 grid gap-5 md:grid-cols-3">{reviews.slice(0, 6).map((r) => <li key={r.id}><p className="text-sm text-cocoa">{r.rating} out of 5 stars</p><blockquote className="text-lg leading-snug">{r.body}</blockquote><p className="mt-1 text-cocoa">{r.customer_name}</p></li>)}</ul>}
          <details className="max-w-xl border-y border-line"><summary className="py-3.5 font-semibold">Ordered before? Leave a review</summary><div className="pb-6 pt-2"><ReviewForm /></div></details>
        </div>
      </section>
    </>
  );
}
