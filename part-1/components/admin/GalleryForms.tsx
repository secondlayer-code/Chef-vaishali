'use client';
import { useState } from 'react';
import Image from 'next/image';
import { addGalleryPhotos, deleteGalleryItem, setGalleryFirst, setGalleryVisible, uploadPhoto } from '@/app/admin/actions';
import { shrink } from '@/lib/shrink';
import { OCCASIONS, type GalleryItem } from '@/lib/types';
import { Field } from '../Field';
import { Toggle, useSave } from './ui';

export function GalleryRow({ x }: { x: GalleryItem }) {
  const { run, busy, note } = useSave();
  return (
    <li className="rounded bg-white p-3"><div className="relative aspect-[3/4] overflow-hidden rounded bg-blush"><Image src={x.kind === 'video' ? x.poster || '/logo.png' : x.src} alt="" fill sizes="220px" className="object-cover" />{x.kind === 'video' && <span className="absolute left-2 top-2 rounded bg-walnut px-2 text-sm text-white">Video</span>}</div>
      <p className="mt-2 font-semibold leading-tight">{x.title}</p><p className="text-sm text-cocoa">{OCCASIONS.find((o) => o.id === x.occasion)?.label}</p>
      <Toggle label="Show" on={x.is_visible} save={(v) => setGalleryVisible(x.id, v)} />
      <div className="flex flex-wrap gap-x-4"><button type="button" className="link min-h-11 text-sm" disabled={busy} onClick={() => run(() => setGalleryFirst(x.id))}>Move to top</button><button type="button" className="link min-h-11 text-sm !text-danger" disabled={busy} onClick={() => { if (confirm(`Delete ${x.title} from the gallery? This cannot be undone.`)) run(() => deleteGalleryItem(x.id)); }}>Delete</button></div>{note}</li>
  );
}
export function AddGallery({ products }: { products: { slug: string; name: string }[] }) {
  const { run, busy, note } = useSave(); const [files, setFiles] = useState<File[]>([]); const [title, setTitle] = useState(''); const [occ, setOcc] = useState('wedding'); const [slug, setSlug] = useState('');
  return (
    <form className="mb-8 grid gap-4 rounded bg-white p-5" onSubmit={(e) => { e.preventDefault(); run(async () => {
      const urls: string[] = [];
      for (const f of files) { const fd = new FormData(); fd.set('file', await shrink(f, 2000)); const r = await uploadPhoto(fd); if (!r.ok || !r.url) return r; urls.push(r.url); }
      return addGalleryPhotos({ title, occasion: occ, product_slug: slug || null, urls });
    }, (r) => { if (r.ok) { setFiles([]); setTitle(''); } }); }}>
      <h2 className="text-2xl">Add photos</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Cake name">{(a) => <input {...a} className="field" required minLength={2} maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} />}</Field>
        <Field label="Occasion">{(a) => <select {...a} className="field" value={occ} onChange={(e) => setOcc(e.target.value)}>{OCCASIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select>}</Field>
        <Field label="Links to this product">{(a) => <select {...a} className="field" value={slug} onChange={(e) => setSlug(e.target.value)}><option value="">None, ask on WhatsApp</option>{products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select>}</Field>
      </div>
      <div className="flex flex-wrap items-center gap-4"><label className="btn btn-line">{files.length ? `${files.length} chosen` : 'Choose photos'}<input type="file" className="sr-only" multiple accept="image/jpeg,image/png,image/webp" onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 10))} /></label><button className="btn btn-main" disabled={busy || !files.length}>{busy ? 'Adding' : 'Add to gallery'}</button>{note}</div>
    </form>
  );
}
