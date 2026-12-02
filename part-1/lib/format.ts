import type { Settings } from './types';
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
export const isoInIndia = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
export const addDays = (iso: string, n: number) => {
  const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
};
export const niceDate = (iso: string) =>
  new Date(iso.slice(0, 10) + 'T00:00:00Z').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const niceTime = (t: string) => { const h = Number(t.slice(0, 2)); return `${h % 12 || 12}:00 ${h < 12 ? 'am' : 'pm'}`; };
/** Earliest day the kitchen can take. Same rule as place_order() in the database. */
export const firstDate = (s: Settings) => {
  const today = isoInIndia(); const a = addDays(today, s.lead_days);
  const b = s.booked_until ? addDays(s.booked_until, 1) : today; return a > b ? a : b;
};
export const slots = (s: Settings) => Array.from({ length: Math.max(0, s.close_hour - s.open_hour) }, (_, i) => String(s.open_hour + i).padStart(2, '0') + ':00');
export const nicePhone = (n: string) => n.length === 12 && n.startsWith('91') ? `+91 ${n.slice(2, 7)} ${n.slice(7)}` : '+' + n;
export const waPhone = (p: string) => { const d = p.replace(/\D/g, '').replace(/^0/, ''); return d.length === 10 ? '91' + d : d; };
