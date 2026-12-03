-- The photo and video gallery. Run after 0002_seed.sql.
create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 2 and 100),
  occasion text not null check (occasion in ('wedding','engagement','birthday','flowers','hamper','kitchen')),
  kind text not null default 'photo' check (kind in ('photo','video')),
  src text not null check (char_length(src) <= 500),
  poster text not null default '' check (char_length(poster) <= 500), -- still picture for a video
  product_slug text references public.products(slug) on update cascade on delete set null,
  is_visible boolean not null default true,
  sort_order int not null default 1000,
  created_at timestamptz not null default now()
);
create index on public.gallery_items (sort_order, created_at desc);
alter table public.gallery_items enable row level security;
create policy "anyone sees gallery" on public.gallery_items for select to anon, authenticated using (is_visible or (select public.is_admin()));
create policy "admin adds gallery" on public.gallery_items for insert to authenticated with check ((select public.is_admin()));
create policy "admin edits gallery" on public.gallery_items for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin deletes gallery" on public.gallery_items for delete to authenticated using ((select public.is_admin()));
revoke all on public.gallery_items from anon, authenticated;
grant select on public.gallery_items to anon, authenticated;
grant insert, update, delete on public.gallery_items to authenticated;
grant all on public.gallery_items to service_role;

insert into public.gallery_items (title, occasion, kind, src, poster, product_slug, sort_order) values
('Royal gown wedding cake','wedding','photo','/photos/royal-gown.webp','','royal-gown-wedding-cake',10),
('Blue rose engagement cake','engagement','video','/videos/blue-rose.mp4','/videos/blue-rose.webp',null,20),
('Red rose engagement cake','engagement','photo','/photos/red-rose-tier.webp','','red-rose-engagement-cake',30),
('Minnie birthday cake','birthday','video','/videos/minnie.mp4','/videos/minnie.webp','character-birthday-cake',40),
('Vintage wedding cake','wedding','video','/videos/vintage.mp4','/videos/vintage.webp','vintage-wedding-cake',50),
('White roses cake','flowers','photo','/photos/white-roses.webp','','white-roses-cake',60),
('Teddy chandelier cake','birthday','photo','/photos/bear-chandelier-full.webp','',null,70),
('Ivory bloom cake','flowers','video','/videos/ivory-bloom.mp4','/videos/ivory-bloom.webp','ivory-bloom-cake',80),
('Little bear first birthday','birthday','photo','/photos/first-birthday.webp','','first-birthday-cake',90),
('Packing a favour hamper','hamper','video','/videos/hamper.mp4','/photos/favour-hampers.webp','favour-hamper',100),
('Red gown, up close','wedding','photo','/photos/royal-gown-detail.webp','','royal-gown-wedding-cake',110),
('Berry cupcake','birthday','photo','/photos/berry-cupcakes.webp','','swirl-cupcakes',120),
('Stacking the blue rose cake','kitchen','video','/videos/chef-film.mp4','/videos/chef-film.webp',null,130),
('Fresh roses and gold initials','engagement','photo','/photos/red-rose-detail.webp','','red-rose-engagement-cake',140),
('White roses in motion','flowers','video','/videos/white-roses.mp4','/videos/white-roses.webp','white-roses-cake',150),
('Minnie cake in sunlight','birthday','photo','/photos/character-birthday.webp','','character-birthday-cake',160),
('Vintage piping','wedding','photo','/photos/vintage-wedding.webp','','vintage-wedding-cake',170),
('Teddy chandelier cake, moving','birthday','video','/videos/bear.mp4','/videos/bear.webp',null,180),
('Blue roses and lights','engagement','photo','/photos/blue-rose-detail.webp','',null,190),
('Ivory bloom on walnut','flowers','photo','/photos/ivory-bloom.webp','','ivory-bloom-cake',200),
('Little bear, up close','birthday','photo','/photos/first-birthday-detail.webp','','first-birthday-cake',210),
('Setting up at the venue','kitchen','video','/videos/vintage-setup.mp4','/videos/vintage-setup.webp','vintage-wedding-cake',220),
('Favour hamper','hamper','photo','/photos/favour-hampers.webp','','favour-hamper',230),
('White rose petals','flowers','photo','/photos/white-roses-detail.webp','','white-roses-cake',240),
('Chef Vaishali Rana','kitchen','photo','/photos/chef.webp','',null,250),
('Ivory bloom, slow look','flowers','video','/videos/ivory-bloom-2.mp4','/videos/ivory-bloom-2.webp','ivory-bloom-cake',260),
('Blue rose engagement cake, whole','engagement','photo','/photos/blue-rose-cake.webp','',null,270),
('Swirl cupcake','birthday','photo','/photos/swirl-cupcakes.webp','','swirl-cupcakes',280),
('Teddies and crystal drops','birthday','photo','/photos/bear-chandelier.webp','',null,290),
('Chocolate favour box','hamper','photo','/photos/favour-box.webp','','favour-hamper',300),
('Ivory petals','flowers','photo','/photos/ivory-bloom-2.webp','','ivory-bloom-cake',310),
('Placing the first roses','kitchen','photo','/photos/chef-stacking.webp','',null,320);
