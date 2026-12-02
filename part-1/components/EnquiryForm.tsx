'use client';
import { startTransition, useActionState, useEffect, useState } from 'react';
import { sendEnquiry, type FormState } from '@/app/actions';
import { addDays, isoInIndia } from '@/lib/format';
import { shrink } from '@/lib/shrink';
import { Field } from './Field';

const TYPES = ['Birthday cake', 'First birthday cake', 'Wedding cake', 'Engagement cake', 'Anniversary cake', 'Baby shower cake', 'Hamper', 'Something else'];
const FLAVOURS = ['Vanilla', 'Chocolate truffle', 'Red velvet', 'Butterscotch', 'Pineapple', 'Strawberry', 'Rose', 'Help me choose'];
const SIZES = ['1 kg', '1.5 kg', '2 kg', '3 kg', '4 kg', '5 kg or more', 'Not sure yet'];

export function EnquiryForm() {
  const [preview, setPreview] = useState(''); const [min, setMin] = useState('');
  const [s, act, busy] = useActionState(async (p: FormState, fd: FormData): Promise<FormState> => {
    const f = fd.get('image'); if (f instanceof File && f.size) { const small = await shrink(f); if (small.size > 4_000_000) return { ok: false, message: 'Check the marked fields.', errors: { image: 'This photo is too large. Use one under 4 MB.' } }; fd.set('image', small); }
    try { return await sendEnquiry(p, fd); } catch { return { ok: false, message: 'Not sent. Check your internet connection and try again.' }; }
  }, null);
  const [like, setLike] = useState('');
  useEffect(() => { setMin(addDays(isoInIndia(), 1)); const l = new URLSearchParams(location.search).get('like'); if (l) setLike(`I would like something similar to: ${l.slice(0, 100)}`); }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  if (s?.ok) return <div role="status" className="rounded bg-blush p-8"><h2 className="text-4xl">Enquiry sent</h2><p className="mt-3 text-lg">{s.message}</p></div>;
  const e = s?.errors ?? {};
  const pick = (name: string, label: string, list: string[]) => <Field label={label} error={e[name]}>{(a) => <select {...a} name={name} className="field" defaultValue=""><option value="">Choose</option>{list.map((x) => <option key={x}>{x}</option>)}</select>}</Field>;
  return (
    <form noValidate className="grid gap-5" onSubmit={(ev) => { ev.preventDefault(); const fd = new FormData(ev.currentTarget); startTransition(() => act(fd)); /* keeps what was typed if something is wrong */ }}>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={e.customer_name}>{(a) => <input {...a} name="customer_name" className="field" autoComplete="name" />}</Field>
        <Field label="Phone number" error={e.phone}>{(a) => <input {...a} name="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" />}</Field>
        {pick('cake_type', 'Cake type', TYPES)}{pick('flavour', 'Flavour', FLAVOURS)}{pick('size', 'Size', SIZES)}
        <Field label="Date you need it" error={e.needed_date}>{(a) => <input {...a} name="needed_date" type="date" min={min} className="field" />}</Field>
      </div>
      <Field label="Reference photo (optional)" error={e.image} hint="JPG, PNG or WebP">{(a) => <input {...a} name="image" type="file" accept="image/jpeg,image/png,image/webp" className="field file:mr-4 file:rounded-full file:border-0 file:bg-blush file:px-4 file:py-1" onChange={(ev) => { const f = ev.target.files?.[0]; setPreview(f ? URL.createObjectURL(f) : ''); }} />}</Field>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {preview && <img src={preview} alt="Your reference photo" className="max-h-56 justify-self-start rounded" />}
      <Field label="Anything else? (optional)" hint="Theme, colours, name on the cake, number of guests" error={e.details}>{(a) => <textarea {...a} name="details" key={like} defaultValue={like} className="field" maxLength={1500} />}</Field>
      {s && !s.ok && <p role="alert" className="err !text-base">{s.message}</p>}
      <button className="btn btn-main justify-self-start" disabled={busy}>{busy ? 'Sending' : 'Send enquiry'}</button>
      <p className="text-sm text-cocoa">Your details and photo go only to the bakery.</p>
    </form>
  );
}
