'use client';
import { useActionState } from 'react';
import { sendReview } from '@/app/actions';
import { Field } from './Field';

export function ReviewForm() {
  const [s, act, busy] = useActionState(sendReview, null);
  if (s?.ok) return <p role="status" className="rounded bg-white p-6">{s.message}</p>;
  return (
    <form action={act} className="grid gap-5" noValidate>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field label="Your name" error={s?.errors?.customer_name}>{(a) => <input {...a} name="customer_name" className="field" autoComplete="name" required />}</Field>
      <fieldset>
        <legend className="label">Your rating</legend>
        <div className="flex flex-wrap gap-2">{[5, 4, 3, 2, 1].map((n) => <label key={n} className="chip"><input type="radio" name="rating" value={n} className="sr-only" defaultChecked={n === 5} />{n} {n === 1 ? 'star' : 'stars'}</label>)}</div>
        {s?.errors?.rating && <p className="err">{s.errors.rating}</p>}
      </fieldset>
      <Field label="How was your cake?" error={s?.errors?.body}>{(a) => <textarea {...a} name="body" className="field" maxLength={600} required />}</Field>
      {s && !s.ok && <p role="alert" className="err">{s.message}</p>}
      <button className="btn btn-main justify-self-start" disabled={busy}>{busy ? 'Sending' : 'Send review'}</button>
    </form>
  );
}
