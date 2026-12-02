'use client';
import { startTransition, useActionState } from 'react';
import { saveSettings } from '@/app/admin/actions';
import { niceTime } from '@/lib/format';
import type { Settings } from '@/lib/types';
import { Field } from '../Field';
export function SettingsForm({ s }: { s: Settings }) {
  const [r, act, busy] = useActionState(saveSettings, null); const e = r?.errors ?? {};
  const hour = (n: 'open_hour' | 'close_hour', label: string) => <Field label={label} error={e[n]}>{(a) => <select {...a} name={n} defaultValue={s[n]} className="field">{Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{niceTime(`${String(h).padStart(2, '0')}:00`)}</option>)}</select>}</Field>;
  return (
    <form noValidate onSubmit={(ev) => { ev.preventDefault(); const fd = new FormData(ev.currentTarget); startTransition(() => act(fd)); }} className="grid max-w-2xl gap-6 rounded bg-white p-5 md:p-8">
      <label className="flex min-h-11 items-center gap-3 font-semibold"><input type="checkbox" name="accepting_orders" defaultChecked={s.accepting_orders} className="size-5 accent-oxblood" />Take orders on the website</label>
      <Field label="Fully booked till" hint="Customers can only choose dates after this. Leave empty if you are free." error={e.booked_until}>{(a) => <input {...a} type="date" name="booked_until" defaultValue={s.booked_until ?? ''} className="field" />}</Field>
      <Field label="Message at the top of the website" hint="Leave empty to hide it." error={e.notice}>{(a) => <input {...a} name="notice" defaultValue={s.notice} maxLength={200} className="field" />}</Field>
      <Field label="WhatsApp number for orders" hint="With country code, for example 91 78377 16100" error={e.whatsapp_number}>{(a) => <input {...a} name="whatsapp_number" type="tel" defaultValue={s.whatsapp_number} className="field" />}</Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Days of notice you need" error={e.lead_days}>{(a) => <input {...a} name="lead_days" type="number" min={0} max={60} defaultValue={s.lead_days} className="field" />}</Field>
        <Field label="Delivery charge in rupees" error={e.delivery_fee}>{(a) => <input {...a} name="delivery_fee" type="number" min={0} defaultValue={s.delivery_fee} className="field" />}</Field>
        {hour('open_hour', 'Opens at')}{hour('close_hour', 'Closes at')}
      </div>
      <div className="flex items-center gap-4"><button className="btn btn-main" disabled={busy}>{busy ? 'Saving' : 'Save settings'}</button>{r && <p role="status" className={r.ok ? 'text-leaf' : 'text-danger'}>{r.message}</p>}</div>
    </form>
  );
}
