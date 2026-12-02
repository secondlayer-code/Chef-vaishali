import 'server-only';
import { createHash } from 'node:crypto';
import { headers } from 'next/headers';
import { serviceClient } from './supabase/service';

/** Limits how often one visitor can send a form. The IP is hashed before it is stored. */
export async function allowed(form: string, max: number, seconds: number) {
  const h = await headers();
  const ip = (process.env.VISITOR_IP_HEADER && h.get(process.env.VISITOR_IP_HEADER)) || h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const key = form + ':' + createHash('sha256').update(ip + (process.env.SUPABASE_SECRET_KEY || '')).digest('hex').slice(0, 32);
  const { data, error } = await serviceClient().rpc('hit_rate_limit', { p_key: key, p_max: max, p_seconds: seconds });
  if (error) throw error;
  return data === true;
}
/** Checks the first bytes, so a renamed file cannot pass as a photo. */
export function imageType(b: Uint8Array): 'jpeg' | 'png' | 'webp' | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  const s = String.fromCharCode(...b.slice(0, 12));
  return s.startsWith('RIFF') && s.endsWith('WEBP') ? 'webp' : null;
}
