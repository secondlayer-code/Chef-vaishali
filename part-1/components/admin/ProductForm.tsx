'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { deleteProduct, saveProduct, uploadPhoto } from '@/app/admin/actions';
import { shrink } from '@/lib/shrink';
import { CATEGORIES, EGG_LABEL, type Category, type EggOption, type Product } from '@/lib/types';
import { Field } from '../Field';
import { useSave } from './ui';

export function ProductForm({ p }: { p: Product | null }) {
  const router = useRouter(); const { run, busy, note, msg } = useSave(); const up = useSave();
  const [v, setV] = useState({ name: p?.name ?? '', description: p?.description ?? '', ingredients: p?.ingredients ?? '', category: (p?.category ?? 'cakes') as Category, images: p?.images ?? [], egg_option: (p?.egg_option ?? 'eggless') as EggOption, is_available: p?.is_available ?? true, is_sold_out: p?.is_sold_out ?? false, is_featured: p?.is_featured ?? false });
  const [sizes, setSizes] = useState((p?.sizes ?? [{ label: '', price: 0 }]).map((s) => ({ label: s.label, price: s.price ? String(s.price) : '' })));
  const [fl, setFl] = useState(p?.flavours.join(', ') ?? '');
  const set = <K extends keyof typeof v>(k: K, x: (typeof v)[K]) => setV((o) => ({ ...o, [k]: x })); const e = msg?.errors ?? {};
  const setSize = (i: number, k: 'label' | 'price', x: string) => setSizes((s) => s.map((z, n) => (n === i ? { ...z, [k]: x } : z)));
  async function photos(list: FileList | null) {
    for (const f of Array.from(list ?? []).slice(0, 8)) {
      const fd = new FormData(); fd.set('file', await shrink(f));
      up.run(async () => { const r = await uploadPhoto(fd); if (r.ok && r.url) setV((o) => ({ ...o, images: [...o.images, r.url!].slice(0, 8) })); return r; });
    }
  }
  return (
    <form className="max-w-3xl" noValidate onSubmit={(ev) => { ev.preventDefault(); run(() => saveProduct(p?.id ?? null, { ...v, sizes, flavours: [...new Set(fl.split(',').map((x) => x.trim()).filter(Boolean))] }), (r) => { if (r.ok) router.push('/admin/products'); }); }}>
      <Link href="/admin/products" className="link inline-block py-2">Back to products</Link>
      <h1 className="mb-6 text-4xl">{p ? `Edit ${p.name}` : 'Add a product'}</h1>
      <div className="grid gap-6 rounded bg-white p-5 md:p-8">
        <fieldset><legend className="label">Photos</legend><p className="mb-3 text-sm text-cocoa">The first photo is the main one. Tall photos look best.</p>
          <ul className="flex flex-wrap gap-3">{v.images.map((src, i) => <li key={src} className="w-28"><div className="relative aspect-[3/4] overflow-hidden rounded bg-blush"><Image src={src} alt={`Photo ${i + 1}`} fill sizes="112px" className="object-cover" /></div><div className="flex flex-col">{i > 0 && <button type="button" className="link min-h-9 text-sm" onClick={() => set('images', [src, ...v.images.filter((x) => x !== src)])}>Make main</button>}<button type="button" className="link min-h-9 text-sm" onClick={() => set('images', v.images.filter((x) => x !== src))}>Remove</button></div></li>)}</ul>
          <label className="btn btn-line mt-3">{up.busy ? 'Adding photo' : 'Add photos'}<input type="file" className="sr-only" accept="image/jpeg,image/png,image/webp" multiple disabled={up.busy} onChange={(x) => { photos(x.target.files); x.target.value = ''; }} /></label>{up.note}</fieldset>
        <Field label="Name" error={e.name}>{(a) => <input {...a} className="field" value={v.name} maxLength={100} onChange={(x) => set('name', x.target.value)} />}</Field>
        <Field label="Description" error={e.description}>{(a) => <textarea {...a} className="field" value={v.description} maxLength={2000} onChange={(x) => set('description', x.target.value)} />}</Field>
        <Field label="Ingredients and allergens" error={e.ingredients}>{(a) => <textarea {...a} className="field" value={v.ingredients} maxLength={1000} onChange={(x) => set('ingredients', x.target.value)} />}</Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Category">{(a) => <select {...a} className="field" value={v.category} onChange={(x) => set('category', x.target.value as Category)}>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select>}</Field>
          <Field label="Egg">{(a) => <select {...a} className="field" value={v.egg_option} onChange={(x) => set('egg_option', x.target.value as EggOption)}>{Object.entries(EGG_LABEL).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>}</Field>
        </div>
        <fieldset><legend className="label">Sizes and prices</legend><div className="grid gap-2">{sizes.map((z, i) => <div key={i} className="grid grid-cols-[1fr_7rem_auto] items-center gap-2"><input aria-label={`Size ${i + 1}`} placeholder="1 kg" className="field" value={z.label} onChange={(x) => setSize(i, 'label', x.target.value)} /><input aria-label={`Price ${i + 1} in rupees`} placeholder="₹" inputMode="numeric" className="field" value={z.price} onChange={(x) => setSize(i, 'price', x.target.value.replace(/\D/g, ''))} /><button type="button" className="link min-h-11 px-2 disabled:opacity-40" disabled={sizes.length === 1} onClick={() => setSizes((s) => s.filter((_, n) => n !== i))}>Remove<span className="sr-only"> size {i + 1}</span></button></div>)}</div>{e.sizes && <p className="err" role="alert">{e.sizes}</p>}<button type="button" className="link min-h-11" onClick={() => setSizes((s) => [...s, { label: '', price: '' }])}>Add another size</button></fieldset>
        <Field label="Flavours" hint="Put a comma between flavours. Leave empty if there is no choice." error={e.flavours}>{(a) => <input {...a} className="field" value={fl} onChange={(x) => setFl(x.target.value)} placeholder="Vanilla, Chocolate truffle" />}</Field>
        <fieldset className="grid gap-1"><legend className="label">Show on website</legend>{([['is_available', 'Available (turn off to hide it from the menu)'], ['is_sold_out', 'Sold out (shows on the menu but cannot be ordered)'], ['is_featured', 'Best seller (shows on the home page)']] as const).map(([k, t]) => <label key={k} className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 accent-oxblood" checked={v[k]} onChange={(x) => set(k, x.target.checked)} />{t}</label>)}</fieldset>
        <div className="flex flex-wrap items-center gap-4"><button className="btn btn-main" disabled={busy || up.busy}>{busy ? 'Saving' : p ? 'Save changes' : 'Add product'}</button>{note}
          {p && <button type="button" className="link ml-auto min-h-11 !text-danger" disabled={busy} onClick={() => { if (confirm(`Delete ${p.name}? This cannot be undone. To hide it instead, turn off Available.`)) run(() => deleteProduct(p.id), (r) => { if (r.ok) router.push('/admin/products'); }); }}>Delete product</button>}</div>
      </div>
    </form>
  );
}
