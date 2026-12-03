-- The Street Bakery: tables, security rules and functions.
-- Run this once in the Supabase SQL editor, then run 0002_seed.sql.

-- ---------- Types ----------
create type public.product_category as enum ('cakes','pastries','brownies','cupcakes','special');
create type public.egg_option as enum ('eggless','egg','both');
create type public.order_status as enum ('pending','confirmed','preparing','ready','completed','cancelled');
create type public.enquiry_status as enum ('new','replied','closed');

-- ---------- Admin users ----------
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admin_users a where a.user_id = auth.uid());
$$;

-- ---------- Products ----------
-- sizes: [{"label":"1 kg","price":1600}], prices in whole rupees
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{1,80}$'),
  name text not null check (char_length(name) between 2 and 100),
  description text not null default '' check (char_length(description) <= 2000),
  ingredients text not null default '' check (char_length(ingredients) <= 1000),
  category public.product_category not null,
  images text[] not null default '{}',
  sizes jsonb not null check (jsonb_typeof(sizes) = 'array' and jsonb_array_length(sizes) between 1 and 12),
  flavours text[] not null default '{}',
  egg_option public.egg_option not null default 'eggless',
  is_available boolean not null default true,
  is_sold_out boolean not null default false,
  is_featured boolean not null default false,
  sort_order int not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.products (category, sort_order);

-- ---------- Shop settings (one row, readable by everyone) ----------
create table public.shop_settings (
  id int primary key default 1 check (id = 1),
  whatsapp_number text not null check (whatsapp_number ~ '^[0-9]{10,15}$'),
  accepting_orders boolean not null default true,
  booked_until date,
  lead_days int not null default 2 check (lead_days between 0 and 60),
  delivery_fee int not null default 0 check (delivery_fee between 0 and 10000),
  open_hour int not null default 10 check (open_hour between 0 and 23),
  close_hour int not null default 19 check (close_hour between 1 and 24),
  notice text not null default '' check (char_length(notice) <= 200)
);

-- ---------- Orders ----------
create sequence public.order_number_seq start 1001;
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number int not null unique default nextval('public.order_number_seq'),
  customer_name text not null check (char_length(customer_name) between 2 and 80),
  phone text not null check (phone ~ '^[+0-9]{10,15}$'),
  fulfilment text not null check (fulfilment in ('delivery','pickup')),
  address text not null default '' check (char_length(address) <= 400),
  needed_date date not null,
  needed_time text not null check (char_length(needed_time) <= 20),
  instructions text not null default '' check (char_length(instructions) <= 600),
  subtotal int not null check (subtotal >= 0),
  delivery_fee int not null default 0,
  total int not null check (total >= 0),
  status public.order_status not null default 'pending',
  client_token uuid not null unique, -- stops a double tap creating two orders
  created_at timestamptz not null default now(),
  check (fulfilment = 'pickup' or char_length(address) >= 8)
);
create index on public.orders (created_at desc);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  name text not null, size text not null, flavour text not null default '',
  egg text not null default '', note text not null default '' check (char_length(note) <= 300),
  quantity int not null check (quantity between 1 and 20),
  unit_price int not null check (unit_price >= 0)
);
create index on public.order_items (order_id);

-- ---------- Custom cake enquiries ----------
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 80),
  phone text not null check (phone ~ '^[+0-9]{10,15}$'),
  cake_type text not null check (char_length(cake_type) <= 80),
  flavour text not null check (char_length(flavour) <= 80),
  size text not null check (char_length(size) <= 60),
  needed_date date not null,
  details text not null default '' check (char_length(details) <= 1500),
  image_path text, -- path inside the private enquiry-images bucket
  status public.enquiry_status not null default 'new',
  created_at timestamptz not null default now()
);
create index on public.enquiries (created_at desc);

-- ---------- Reviews (hidden until the owner approves) ----------
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 60),
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 5 and 600),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------- Rate limiting ----------
create table public.rate_limits (
  key text primary key, hits int not null, window_start timestamptz not null
);

-- ---------- Row Level Security ----------
alter table public.admin_users   enable row level security;
alter table public.products      enable row level security;
alter table public.shop_settings enable row level security;
alter table public.orders        enable row level security;
alter table public.order_items   enable row level security;
alter table public.enquiries     enable row level security;
alter table public.reviews       enable row level security;
alter table public.rate_limits   enable row level security; -- no policies: server only

create policy "see own admin row" on public.admin_users for select to authenticated using (user_id = (select auth.uid()));

create policy "anyone sees menu" on public.products for select to anon, authenticated using (is_available or (select public.is_admin()));
create policy "admin adds products" on public.products for insert to authenticated with check ((select public.is_admin()));
create policy "admin edits products" on public.products for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin deletes products" on public.products for delete to authenticated using ((select public.is_admin()));

create policy "anyone reads settings" on public.shop_settings for select to anon, authenticated using (true);
create policy "admin edits settings" on public.shop_settings for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Customers never touch these tables directly: the server writes them.
create policy "admin reads orders" on public.orders for select to authenticated using ((select public.is_admin()));
create policy "admin edits orders" on public.orders for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin reads items" on public.order_items for select to authenticated using ((select public.is_admin()));
create policy "admin reads enquiries" on public.enquiries for select to authenticated using ((select public.is_admin()));
create policy "admin edits enquiries" on public.enquiries for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "anyone reads approved reviews" on public.reviews for select to anon, authenticated using (is_approved or (select public.is_admin()));
create policy "admin adds reviews" on public.reviews for insert to authenticated with check ((select public.is_admin()));
create policy "admin edits reviews" on public.reviews for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin deletes reviews" on public.reviews for delete to authenticated using ((select public.is_admin()));

-- Table access is stated outright, so it does not depend on project defaults.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.products, public.shop_settings, public.reviews to anon, authenticated;
grant insert, update, delete on public.products, public.reviews to authenticated;
grant update on public.shop_settings to authenticated;
grant select on public.admin_users, public.orders, public.order_items, public.enquiries to authenticated;
grant update (status) on public.orders, public.enquiries to authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

-- ---------- Functions ----------
create function public.touch_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger products_touch before update on public.products for each row execute function public.touch_updated_at();

create function public.hit_rate_limit(p_key text, p_max int, p_seconds int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  delete from public.rate_limits where window_start < now() - interval '2 days';
  insert into public.rate_limits as r (key, hits, window_start) values (p_key, 1, now())
  on conflict (key) do update set
    hits = case when r.window_start < now() - make_interval(secs => p_seconds) then 1 else r.hits + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_seconds) then now() else r.window_start end
  returning hits into n;
  return n <= p_max;
end $$;

-- Saves an order in one step. Prices always come from the products table, never from the browser.
create function public.place_order(p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  s public.shop_settings; pr public.products; o public.orders; it jsonb;
  v_price int; v_sub int := 0; v_fee int := 0; v_date date; v_today date; v_first date; v_time text;
begin
  select * into o from public.orders where client_token = (p->>'client_token')::uuid;
  if not found then
    select * into s from public.shop_settings where id = 1;
    if not s.accepting_orders then raise exception 'SHOP_CLOSED'; end if;
    v_today := (now() at time zone 'Asia/Kolkata')::date;
    v_first := greatest(v_today + s.lead_days, coalesce(s.booked_until + 1, v_today));
    v_date := (p->>'needed_date')::date;
    if v_date < v_first or v_date > v_today + 365 then raise exception 'BAD_DATE'; end if;
    v_time := p->>'needed_time';
    if v_time !~ '^[0-9]{2}:00$' or left(v_time,2)::int < s.open_hour or left(v_time,2)::int >= s.close_hour then
      raise exception 'BAD_TIME'; end if;
    if jsonb_typeof(p->'items') <> 'array' or jsonb_array_length(p->'items') not between 1 and 30 then raise exception 'BAD_ITEMS'; end if;
    if p->>'fulfilment' = 'delivery' then v_fee := s.delivery_fee; end if;

    insert into public.orders (customer_name, phone, fulfilment, address, needed_date, needed_time, instructions, subtotal, delivery_fee, total, client_token)
    values (p->>'customer_name', p->>'phone', p->>'fulfilment',
      case when p->>'fulfilment' = 'delivery' then coalesce(p->>'address','') else '' end,
      v_date, v_time, coalesce(p->>'instructions',''), 0, v_fee, 0, (p->>'client_token')::uuid)
    returning * into o;

    for it in select * from jsonb_array_elements(p->'items') loop
      select * into pr from public.products where id = (it->>'product_id')::uuid and is_available and not is_sold_out;
      if not found then raise exception 'ITEM_UNAVAILABLE:%', coalesce(it->>'name','An item'); end if;
      select (z->>'price')::int into v_price from jsonb_array_elements(pr.sizes) z where z->>'label' = it->>'size' limit 1;
      if v_price is null then raise exception 'ITEM_CHANGED:%', pr.name; end if;
      if cardinality(pr.flavours) > 0 and not (coalesce(it->>'flavour','') = any(pr.flavours)) then raise exception 'ITEM_CHANGED:%', pr.name; end if;
      if (pr.egg_option <> 'both' and it->>'egg' is distinct from pr.egg_option::text)
         or (pr.egg_option = 'both' and coalesce(it->>'egg','') not in ('egg','eggless')) then raise exception 'ITEM_CHANGED:%', pr.name; end if;
      insert into public.order_items (order_id, product_id, name, size, flavour, egg, note, quantity, unit_price)
      values (o.id, pr.id, pr.name, it->>'size',
        case when cardinality(pr.flavours) > 0 then it->>'flavour' else '' end,
        it->>'egg', coalesce(it->>'note',''), (it->>'quantity')::int, v_price);
      v_sub := v_sub + v_price * (it->>'quantity')::int;
      v_price := null;
    end loop;

    update public.orders set subtotal = v_sub, total = v_sub + v_fee where id = o.id returning * into o;
  end if;
  return to_jsonb(o) - 'client_token' || jsonb_build_object('items',
    (select jsonb_agg(to_jsonb(i) - 'order_id') from public.order_items i where i.order_id = o.id));
end $$;

revoke all on function public.place_order(jsonb), public.hit_rate_limit(text,int,int) from public, anon, authenticated;
grant execute on function public.place_order(jsonb), public.hit_rate_limit(text,int,int) to service_role;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- ---------- Photo storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('product-images','product-images', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('enquiry-images','enquiry-images', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "admin adds photos" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and (select public.is_admin()));
create policy "admin edits photos" on storage.objects for update to authenticated using (bucket_id = 'product-images' and (select public.is_admin()));
create policy "admin deletes photos" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and (select public.is_admin()));
create policy "admin sees photos" on storage.objects for select to authenticated using (bucket_id in ('product-images','enquiry-images') and (select public.is_admin()));
