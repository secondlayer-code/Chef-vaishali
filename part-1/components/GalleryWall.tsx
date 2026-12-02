'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { OCCASIONS, type GalleryItem } from '@/lib/types';
import { Clip } from './Clip';
import { Viewer } from './Viewer';

/** Photo and video wall. `limit` makes the short version used on the home page. */
export function GalleryWall({ items, phone, limit }: { items: GalleryItem[]; phone: string; limit?: number }) {
  const [f, setF] = useState('all'); const [open, setOpen] = useState<number | null>(null);
  useEffect(() => { const o = new URLSearchParams(location.search).get('show'); if (!limit && OCCASIONS.some((x) => x.id === o)) setF(o!); }, [limit]);
  const list = useMemo(() => items.filter((x) => f === 'all' || x.occasion === f), [items, f]);
  const tabs = [{ id: 'all', label: 'All' }, ...OCCASIONS.filter((o) => items.some((x) => x.occasion === o.id))];
  const choose = (id: string) => { setF(id); history.replaceState(null, '', id === 'all' ? '/gallery' : `/gallery?show=${id}`); };
  return (
    <>
      {!limit && <div className="filter-bar"><div className="wrap"><div className="chips" role="group" aria-label="Show">{tabs.map((t) => <button key={t.id} type="button" className="chip" aria-pressed={f === t.id} onClick={() => choose(t.id)}>{t.label}</button>)}</div></div></div>}
      <ul className={limit ? 'wall wall-short' : 'wall'}>
        {list.slice(0, limit).map((x, n) => (
          <li key={x.id}><button type="button" className="tile" onClick={() => setOpen(n)} aria-label={`Open ${x.kind}: ${x.title}`}>
            {x.kind === 'video' ? <><Clip src={x.src} poster={x.poster || '/logo.png'} alt="" sizes="(max-width: 768px) 50vw, 340px" eager={!limit && n < 6} /><svg className="tile-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></>
              : <Image src={x.src} alt="" fill sizes="(max-width: 768px) 50vw, 340px" loading={!limit && n < 6 ? 'eager' : 'lazy'} className="object-cover" />}
            <span className="tile-name">{x.title}</span>
          </button></li>))}
      </ul>
      {open !== null && <Viewer key={f + open} items={list} start={open} phone={phone} onClose={() => setOpen(null)} />}
    </>
  );
}
