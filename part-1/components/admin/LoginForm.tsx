'use client';
import { useActionState } from 'react';
import { signIn } from '@/app/admin/actions';
import { Field } from '../Field';
export function LoginForm({ note }: { note: string }) {
  const [s, act, busy] = useActionState(signIn, null);
  return (
    <form action={act} className="grid gap-5">
      {note && !s && <p className="err !mt-0">{note}</p>}
      <Field label="Email">{(a) => <input {...a} name="email" type="email" className="field" autoComplete="username" required />}</Field>
      <Field label="Password">{(a) => <input {...a} name="password" type="password" className="field" autoComplete="current-password" required />}</Field>
      {s && <p role="alert" className="err">{s.message}</p>}
      <button className="btn btn-main" disabled={busy}>{busy ? 'Logging in' : 'Log in'}</button>
    </form>
  );
}
