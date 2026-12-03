import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { SUPABASE_URL, SUPABASE_KEY } from '@/lib/supabase/env';

/** Keeps the owner signed in by refreshing the session. Pages still check access themselves. */
export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  if (!SUPABASE_URL || !SUPABASE_KEY) return res;
  const db = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach((c) => req.cookies.set(c.name, c.value));
        res = NextResponse.next({ request: req });
        list.forEach((c) => res.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  await db.auth.getUser();
  return res;
}
export const config = { matcher: '/admin/:path*' };
