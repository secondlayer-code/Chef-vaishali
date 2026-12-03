// Real Postgres (PGlite) with the parts of Supabase our SQL relies on.
import { PGlite } from '@electric-sql/pglite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function openDb(dir) {
  const db = new PGlite(dir);
  await db.waitReady;
  const { rows } = await db.query("select to_regclass('public.products') as t");
  if (!rows[0].t) {
    await db.exec(`
      create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
      create schema auth; create schema storage;
      create table auth.users (id uuid primary key default gen_random_uuid(), email text unique, pass text);
      create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true),'')::uuid $$;
      grant usage on schema auth, storage to anon, authenticated, service_role;
      create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
      create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text, owner uuid default auth.uid(), unique(bucket_id,name));
      alter table storage.objects enable row level security;
      grant all on storage.objects to anon, authenticated, service_role;
      -- copy Supabase's generous defaults, so the test proves our revokes work
      alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
      alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
    `);
    for (const f of ['0001_schema.sql', '0002_seed.sql', '0003_gallery.sql'])
      await db.exec(fs.readFileSync(path.join(root, 'supabase/migrations', f), 'utf8'));
  }
  return db;
}

/** Run fn as a Supabase role, with row level security switched on. */
export const as = (db, role, uid, fn) =>
  db.transaction(async (tx) => {
    await tx.query("select set_config('request.uid', $1, true)", [uid || '']);
    await tx.exec(`set local role ${role}`);
    return fn(tx);
  });
