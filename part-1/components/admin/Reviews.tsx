'use client';
import { useActionState } from 'react';
import { addReview, deleteReview, setReviewApproved } from '@/app/admin/actions';
import type { Review } from '@/lib/types';
import { Field } from '../Field';
import { Toggle, useSave } from './ui';
export function ReviewRow({ r }: { r: Review }) {
  const { run, busy, note } = useSave();
  return <li className="rounded bg-white p-5"><p className="font-semibold">{r.customer_name}, {r.rating} out of 5</p><p className="my-2 break-words">{r.body}</p><div className="flex flex-wrap items-center gap-6"><Toggle label="Show on website" on={r.is_approved} save={(v) => setReviewApproved(r.id, v)} /><button type="button" className="link min-h-11 !text-danger" disabled={busy} onClick={() => { if (confirm('Delete this review? This cannot be undone.')) run(() => deleteReview(r.id)); }}>Delete</button>{note}</div></li>;
}
export function AddReview() {
  const [s, act, busy] = useActionState(addReview, null); const e = s?.errors ?? {};
  return <form action={act} className="grid gap-4 rounded bg-white p-5"><h2 className="text-2xl">Add a real review</h2><p className="text-sm text-cocoa">For example, one a customer sent on WhatsApp. Ask them first.</p><Field label="Customer name" error={e.customer_name}>{(a) => <input {...a} name="customer_name" className="field" />}</Field><Field label="Stars" error={e.rating}>{(a) => <select {...a} name="rating" className="field">{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select>}</Field><Field label="Review" error={e.body}>{(a) => <textarea {...a} name="body" className="field" />}</Field><button className="btn btn-main" disabled={busy}>Add review</button>{s && <p role="status" className={s.ok ? 'text-leaf' : 'err'}>{s.message}</p>}</form>;
}
