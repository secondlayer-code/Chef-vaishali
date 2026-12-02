'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import type { GalleryItem } from '@/lib/types';
import { Clip } from './Clip';
import { PLACEHOLDER } from './ProductCard';

/** Product pictures and videos in one strip. Swipe on a phone, click the small pictures on a computer. */
export function Gallery({ images, videos, name }: { images: string[]; videos: GalleryItem[]; name: string }) {
  const vids = videos.slice(0, 2).map((v) => ({ src: v.src, poster: v.poster || PLACEHOLDER, video: true }));
  const pics = (images.length ? images : vids.length ? [] : [PLACEHOLDER]).map((src) => ({ src, poster: src, video: false }));
  const list = [...pics.slice(0, 1), ...vids, ...pics.slice(1)];
  const [i, setI] = useState(0); const r = useRef<HTMLDivElement>(null);
  return (
    <div>
      <div ref={r} className="swipe" onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} tabIndex={0} role="region" aria-label={`Pictures of ${name}`}>
        {list.map((m, n) => <div key={m.src} className="swipe-page">{m.video ? <Clip src={m.src} poster={m.poster} alt={`Video of ${name}`} sizes="(max-width: 768px) 100vw, 600px" active={n === i} /> : <Image src={m.src} alt={`${name}, picture ${n + 1}`} fill priority={n === 0} quality={85} sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />}</div>)}
      </div>
      {list.length > 1 && <div className="mt-2 flex gap-2 max-md:px-5">{list.map((m, n) => <button key={m.src} type="button" aria-label={m.video ? `Video ${n + 1}` : `Picture ${n + 1}`} aria-pressed={n === i} onClick={() => r.current?.scrollTo({ left: n * r.current.clientWidth, behavior: 'smooth' })} className="relative h-16 w-12 shrink-0 overflow-hidden rounded border-2 border-transparent aria-pressed:border-oxblood"><Image src={m.poster} alt="" fill sizes="48px" className="object-cover" /></button>)}</div>}
    </div>
  );
}
