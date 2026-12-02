'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { GalleryItem } from '@/lib/types';
import { waLink } from '@/lib/whatsapp';
import { Clip } from './Clip';

/** Full-screen viewer: swipe, arrow keys or buttons. Only the pictures next to the current one are loaded. */
export function Viewer({ items, start, phone, onClose }: { items: GalleryItem[]; start: number; phone: string; onClose: () => void }) {
  const d = useRef<HTMLDialogElement>(null); const rail = useRef<HTMLDivElement>(null); const [i, setI] = useState(start);
  useEffect(() => {
    const el = d.current!; const old = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    if (!el.open) el.showModal(); const r = rail.current!; r.scrollLeft = start * r.clientWidth;
    return () => { document.documentElement.style.overflow = old; };
  }, [start]);
  const go = (n: number) => { const r = rail.current!; r.scrollTo({ left: Math.max(0, Math.min(items.length - 1, n)) * r.clientWidth, behavior: 'smooth' }); };
  const it = items[i] ?? items[0];
  return (
    <dialog ref={d} className="viewer" aria-label="Photo viewer" onClose={onClose} onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } }}>
      <div ref={rail} className="viewer-rail" onScroll={(e) => { const n = Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth); if (n !== i) setI(n); }}>
        {items.map((x, n) => <div key={x.id} className="viewer-page"><div className="viewer-media">{Math.abs(n - i) < 2 && (x.kind === 'video' ? <Clip src={x.src} poster={x.poster || '/logo.png'} alt={x.title} sizes="100vw" active={n === i} /> : <Image src={x.src} alt={x.title} fill sizes="(max-width: 768px) 100vw, 900px" quality={85} className="object-cover" />)}</div></div>)}
      </div>
      <div className="viewer-bar">
        <p aria-live="polite" className="min-w-0"><span className="block truncate font-semibold">{it.title}</span><span className="text-sm opacity-75">{i + 1} of {items.length}</span></p>
        <div className="flex shrink-0 gap-2">
          {it.product_slug ? <Link href={`/menu/${it.product_slug}`} className="btn btn-light">Order this</Link>
            : it.occasion !== 'kitchen' && <a className="btn btn-light" target="_blank" rel="noopener" href={waLink(phone, `Hi! I saw "${it.title}" on your website. I would like a cake like this.`)}>Ask for this</a>}
        </div>
      </div>
      <button type="button" className="viewer-btn right-3 top-3" aria-label="Close" onClick={() => d.current?.close()}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
      <button type="button" className="viewer-btn viewer-side left-3 top-1/2" aria-label="Previous" disabled={i === 0} onClick={() => go(i - 1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
      <button type="button" className="viewer-btn viewer-side right-3 top-1/2" aria-label="Next" disabled={i === items.length - 1} onClick={() => go(i + 1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
    </dialog>
  );
}
