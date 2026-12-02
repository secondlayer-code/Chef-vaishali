import 'server-only';
import { SITE } from './site';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Emails the owner through Resend. Never throws: a saved order must not fail because email did. */
export async function emailOwner(subject: string, rows: [string, string][], link: string) {
  const { RESEND_API_KEY: key, OWNER_EMAIL: to, EMAIL_FROM: from } = process.env;
  if (!key || !to || !from) { console.warn('[email] not configured, skipped'); return false; }
  const html = `<div style="font-family:Arial,sans-serif;color:#2E1A16;max-width:560px"><h2 style="color:#4A0E16">${esc(subject)}</h2><table cellpadding="6">${rows
    .filter(([, v]) => v).map(([k, v]) => `<tr><td valign="top" style="color:#6B524B">${esc(k)}</td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table><p><a href="${SITE.url}${link}" style="color:#B3202C">Open the dashboard</a></p></div>`;
  try {
    const r = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject: subject.replace(/[\r\n]/g, ' '), html }), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error('[email] Resend refused:', r.status, await r.text());
    return r.ok;
  } catch (e) { console.error('[email] failed:', e); return false; }
}
