// A small stand-in for Supabase, for testing on this computer only. Not used in production.
// Uses real Postgres with the real migrations and security rules.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { randomUUID } from 'node:crypto';
import { openDb, as, root } from './pg.mjs';
const env = Object.fromEntries(fs.readFileSync(path.join(root, '.env.local'), 'utf8').split(/\r?\n/).filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
const store = path.join(root, '.local/files'); fs.mkdirSync(store, { recursive: true });
const db = await openDb(path.join(root, '.local/db'));
const u = await db.query('insert into auth.users(email,pass) values($1,$2) on conflict(email) do update set pass=$2 returning id', [env.LOCAL_ADMIN_EMAIL, env.LOCAL_ADMIN_PASSWORD]);
await db.query('insert into public.admin_users(user_id) values($1) on conflict do nothing', [u.rows[0].id]);
await db.query("insert into auth.users(email,pass) values('stranger@street.test',$1) on conflict(email) do update set pass=$1", [env.LOCAL_ADMIN_PASSWORD]);
const tokens = new Map();
const id = (s) => { if (!/^[a-z_]+$/.test(s)) throw Object.assign(new Error('bad name ' + s), { code: '400' }); return s; };
const user = (r) => ({ id: r.id, aud: 'authenticated', role: 'authenticated', email: r.email, app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() });
function session(r) {
  const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url'); const exp = Math.floor(Date.now() / 1000) + 86400;
  const t = `${b({ alg: 'HS256', typ: 'JWT' })}.${b({ sub: r.id, exp, role: 'authenticated', jti: randomUUID() })}.${b('local')}`;
  tokens.set(t, r); return { access_token: t, refresh_token: randomUUID(), token_type: 'bearer', expires_in: 86400, expires_at: exp, user: user(r) };
}
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'); const send = (c, o, h = {}) => { res.writeHead(c, { 'content-type': 'application/json', ...h }); res.end(o === null ? '' : JSON.stringify(o)); };
  const chunks = []; for await (const c of req) chunks.push(c); const body = Buffer.concat(chunks);
  const bearer = (req.headers.authorization || '').replace(/^Bearer /, ''); const me = tokens.get(bearer);
  const secret = bearer === env.SUPABASE_SECRET_KEY || (!me && req.headers.apikey === env.SUPABASE_SECRET_KEY);
  const role = secret ? 'service_role' : me ? 'authenticated' : 'anon';
  const p = url.pathname;
  try {
    if (p === '/fake-resend') { console.log('[email]', JSON.parse(body).subject); return send(200, { id: 'local' }); }
    if (p === '/auth/v1/token') {
      const j = JSON.parse(body); const r = (await db.query('select id,email from auth.users where email=$1 and pass=$2', [j.email, j.password])).rows[0];
      return r ? send(200, session(r)) : send(400, { code: 'invalid_credentials', error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
    }
    if (p === '/auth/v1/user') return me ? send(200, user(me)) : send(401, { code: 401, msg: 'invalid JWT' });
    if (p === '/auth/v1/logout') { tokens.delete(bearer); return send(204, null); }
    if (p.startsWith('/storage/v1/object/public/product-images/') && req.method === 'GET') return file(res, 'product-images', p.split('/').pop());
    if (p.startsWith('/storage/v1/object/sign/')) {
      const [b, n] = p.split('/').slice(5);
      if (req.method === 'POST') {
        const ok = (await as(db, role, me?.id, (t) => t.query('select 1 from storage.objects where bucket_id=$1 and name=$2', [b, n]))).rows.length;
        return ok ? send(200, { signedURL: `/object/sign/${b}/${n}?token=local` }) : send(400, { statusCode: '404', error: 'not_found', message: 'Object not found' });
      }
      return file(res, b, n);
    }
    if (p.startsWith('/storage/v1/object/') && req.method === 'POST') {
      const [b, n] = p.split('/').slice(4);
      await as(db, role, me?.id, (t) => t.query('insert into storage.objects(bucket_id,name) values($1,$2)', [b, n]));
      fs.mkdirSync(path.join(store, b), { recursive: true }); fs.writeFileSync(path.join(store, b, path.basename(n)), body);
      return send(200, { Id: randomUUID(), Key: `${b}/${n}` });
    }
    if (p.startsWith('/rest/v1/rpc/')) {
      const a = JSON.parse(body); const ks = Object.keys(a);
      const sql = `select public.${id(p.split('/').pop())}(${ks.map((k, i) => `${id(k)} => $${i + 1}`).join(',')}) r`;
      const r = await as(db, role, me?.id, (t) => t.query(sql, ks.map((k) => (typeof a[k] === 'object' ? JSON.stringify(a[k]) : a[k]))));
      return send(200, r.rows[0].r);
    }
    if (p.startsWith('/rest/v1/')) {
      const t = id(p.split('/').pop()); const args = []; const where = [];
      for (const [k, v] of url.searchParams) {
        if (['select', 'order', 'limit', 'columns', 'offset'].includes(k)) continue;
        if (v.startsWith('eq.')) { args.push(v.slice(3)); where.push(`t.${id(k)}::text = $${args.length}`); }
        else if (v.startsWith('in.(')) { args.push(v.slice(4, -1).split(',').map((s) => s.replace(/"/g, ''))); where.push(`t.${id(k)}::text = any($${args.length}::text[])`); }
        else throw new Error('filter not supported locally: ' + v);
      }
      const w = where.length ? ' where ' + where.join(' and ') : '';
      const rep = (req.headers.prefer || '').includes('representation'); let sql;
      if (req.method === 'GET' || req.method === 'HEAD') {
        const o = url.searchParams.get('order'); const l = Number(url.searchParams.get('limit'));
        sql = `select to_jsonb(t) r from public.${t} t${w}` + (o ? ' order by ' + o.split(',').map((x) => { const [c, d] = x.split('.'); return `t.${id(c)} ${d === 'desc' ? 'desc' : 'asc'}`; }).join(',') : '') + (l ? ` limit ${l}` : '');
      } else if (req.method === 'DELETE') sql = `delete from public.${t} t${w}${rep ? ' returning to_jsonb(t) r' : ''}`;
      else {
        const j = JSON.parse(body); const row = Array.isArray(j) ? j[0] : j; const cols = Object.keys(row).map(id); args.push(JSON.stringify(row)); const n = `$${args.length}::json`;
        sql = req.method === 'PATCH'
          ? `update public.${t} t set ${cols.map((c) => `${c} = s.${c}`).join(', ')} from json_populate_record(null::public.${t}, ${n}) s${w}`
          : `insert into public.${t} as t (${cols}) select ${cols} from json_populate_record(null::public.${t}, ${n})`;
        if (rep) sql += ' returning to_jsonb(t) r';
      }
      const r = await as(db, role, me?.id, (tx) => tx.query(sql, args)); const rows = r.rows.map((x) => x.r);
      if ((req.headers.accept || '').includes('pgrst.object')) return rows.length === 1 ? send(200, rows[0]) : send(406, { code: 'PGRST116', message: 'not one row' });
      return rep || req.method === 'GET' ? send(req.method === 'POST' ? 201 : 200, rows) : send(201, null);
    }
    send(404, { message: 'not found' });
  } catch (e) { console.error(req.method, req.url, e.message); send(e.code === '42501' ? 403 : 400, { code: e.code, message: e.message }); }
}).listen(54321, 'localhost', () => console.log('Local backend on http://localhost:54321'));
function file(res, b, n) {
  const f = path.join(store, b, path.basename(n)); if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': 'image/' + path.extname(f).slice(1), 'cache-control': 'public, max-age=3600' }); fs.createReadStream(f).pipe(res);
}
