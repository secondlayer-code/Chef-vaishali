import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BuyBox } from '@/components/BuyBox';
import { Gallery } from '@/components/Gallery';
import { ProductCard } from '@/components/ProductCard';
import { getGallery, getProduct, getProducts, getSettings } from '@/lib/data';
import { SITE } from '@/lib/site';

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getProducts()).map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getProduct((await params).slug); if (!p) return {};
  return { title: p.name, description: p.description.slice(0, 155), alternates: { canonical: `/menu/${p.slug}` }, openGraph: { images: p.images.slice(0, 1) } };
}
export default async function ProductPage({ params }: P) {
  const { slug } = await params; const [all, s, gallery] = await Promise.all([getProducts(), getSettings(), getGallery()]);
  const p = all.find((x) => x.slug === slug); if (!p) notFound();
  const more = all.filter((x) => x.id !== p.id && !x.is_sold_out && x.images.length).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  const abs = (u: string) => (u.startsWith('/') ? SITE.url + u : u);
  const prices = p.sizes.map((z) => z.price);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, image: p.images.map(abs), brand: SITE.name,
    offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length, availability: `https://schema.org/${p.is_sold_out ? 'SoldOut' : 'PreOrder'}` } };
  return (
    <div className="wrap has-buy pb-10 md:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <Link href="/menu" className="link inline-block py-2.5">Back to menu</Link>
      <div className="grid gap-5 md:grid-cols-2 md:gap-16">
        {p.images.length > 0 && <div className="min-w-0 max-md:-mx-5 md:sticky md:top-24 md:self-start"><Gallery key={p.id} images={p.images} videos={gallery.filter((g) => g.kind === 'video' && g.product_slug === p.slug && g.occasion !== 'kitchen')} name={p.name} /></div>}
        <div>
          <h1 className="mb-2 text-[clamp(28px,4vw,48px)]">{p.name}</h1>
          <p className="mb-4 max-w-[60ch] text-cocoa">{p.description}</p>
          <BuyBox key={p.id} p={p} accepting={s.accepting_orders} />
          {p.ingredients && <div className="mt-8 border-t border-line pt-6"><h2 className="mb-2 text-2xl">Ingredients</h2><p className="max-w-[60ch] text-cocoa">{p.ingredients}</p></div>}
        </div>
      </div>
      {more.length > 0 && <section className="pt-10 md:pt-20" aria-labelledby="more"><h2 id="more" className="mb-4 text-2xl md:text-3xl">More cakes</h2><ul className="rail -mx-5 md:mx-0 md:!px-0">{more.map((x) => <li key={x.id}><ProductCard p={x} sizes="(max-width: 1024px) 46vw, 290px" /></li>)}</ul></section>}
    </div>
  );
}
