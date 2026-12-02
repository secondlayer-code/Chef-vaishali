import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createServerClient } from '@supabase/ssr';
import { SUPABASE_URL, SUPABASE_KEY } from './env';

/** Acts as the signed-in owner, so every query goes through row level security. */
export async function sessionClient() {
  const jar = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => { try { list.forEach((c) => jar.set(c.name, c.value, c.options)); } catch { /* pages cannot set cookies; proxy.ts does */ } },
    },
  });
}
/** Call first in every admin page and action. */
export async function requireAdmin() {
  if (!SUPABASE_URL || !SUPABASE_KEY) redirect('/admin/login?e=config');
  const db = await sessionClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/admin/login');
  const { data } = await db.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
  if (!data) redirect('/admin/login?e=denied');
  return { db, user };
}
