'use client';
import { useState, useTransition } from 'react';
import type { Result } from '@/app/admin/actions';

/** Runs a save and shows a short message. */
export function useSave() {
  const [busy, go] = useTransition(); const [msg, setMsg] = useState<Result | null>(null);
  const run = (f: () => Promise<Result>, then?: (r: Result) => void) => go(async () => { let r: Result; try { r = await f(); } catch (e) { if (String((e as { digest?: string }).digest).startsWith('NEXT_REDIRECT')) throw e; r = { ok: false, message: 'Not saved. Check your internet connection.' }; } setMsg(r); then?.(r); });
  return { busy, run, msg, note: msg && <p role={msg.ok ? 'status' : 'alert'} className={`text-sm ${msg.ok ? 'text-leaf' : 'text-danger'}`}>{msg.message}</p> };
}
export function Toggle({ label, on, save }: { label: string; on: boolean; save: (v: boolean) => Promise<Result> }) {
  const { busy, run, msg } = useSave();
  return (
    <label className="flex min-h-11 items-center gap-3"><input type="checkbox" role="switch" className="peer sr-only" checked={on} disabled={busy} onChange={(e) => { const v = e.target.checked; run(() => save(v)); }} />
      <span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full bg-[#B9A49D] transition-colors after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-leaf peer-checked:after:translate-x-5 peer-focus-visible:outline-3 peer-focus-visible:outline-gold peer-disabled:opacity-50" />
      <span>{label}{msg && !msg.ok && <span className="block text-sm text-danger" role="alert">{msg.message}</span>}</span></label>
  );
}
