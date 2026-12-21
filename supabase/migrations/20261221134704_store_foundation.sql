-- Store foundation. Real checkout writes remain server-only until payment integration.
create table public.products (
  id text primary key check (id ~ '^[a-z][a-z0-9-]*$'),
  name text not null check (char_length(name) between 1 and 120),
  note text not null default '',
  color text not null default '#c6a267' check (color ~ '^#[0-9a-fA-F]{6}$'),
  seed text not null,
  tag text not null default '',
  published boolean not null default false,
  is_sample boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete restrict,
  volume_ml integer not null check (volume_ml in (500, 1000, 2000)),
  price_paise integer not null check (price_paise > 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, volume_ml)
);
create table public.inventory (
  variant_id uuid primary key references public.product_variants(id) on delete restrict,
  quantity integer not null default 0 check (quantity >= 0),
  reserved_quantity integer not null default 0 check (reserved_quantity between 0 and quantity),
  updated_at timestamptz not null default now()
);
create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text check (char_length(full_name) <= 120),
  phone text check (phone ~ '^[+]?[0-9]{10,15}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recipient_name text not null check (char_length(recipient_name) between 1 and 120),
  phone text not null check (phone ~ '^[+]?[0-9]{10,15}$'),
  line1 text not null check (char_length(line1) between 1 and 250),
  line2 text check (char_length(line2) <= 250),
  city text not null check (char_length(city) between 1 and 120),
  state text not null check (char_length(state) between 1 and 120),
  pincode text not null check (pincode ~ '^[1-9][0-9]{5}$'),
  country_code text not null default 'IN' check (country_code = 'IN'),
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index addresses_user_id_idx on public.addresses (user_id);
create unique index addresses_one_default_idx on public.addresses (user_id) where is_default;
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'processing', 'packed', 'shipped', 'delivered', 'cancelled')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'paid', 'failed', 'partially_refunded', 'refunded')),
  currency text not null default 'INR' check (currency = 'INR'),
  subtotal_paise integer not null check (subtotal_paise >= 0),
  discount_paise integer not null default 0 check (discount_paise >= 0 and discount_paise <= subtotal_paise),
  shipping_paise integer not null default 0 check (shipping_paise >= 0),
  total_paise integer not null check (total_paise >= 0),
  shipping_address jsonb not null check (jsonb_typeof(shipping_address) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (total_paise::bigint = subtotal_paise::bigint - discount_paise + shipping_paise)
);
create index orders_user_created_idx on public.orders (user_id, created_at desc);
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  variant_id uuid not null references public.product_variants(id) on delete restrict,
  product_name text not null,
  volume_ml integer not null check (volume_ml in (500, 1000, 2000)),
  quantity integer not null check (quantity between 1 and 20),
  unit_price_paise integer not null check (unit_price_paise > 0),
  line_total_paise integer not null check (line_total_paise::bigint = quantity::bigint * unit_price_paise),
  created_at timestamptz not null default now()
);
create index order_items_order_id_idx on public.order_items (order_id);
create index order_items_variant_id_idx on public.order_items (variant_id);

create function public.set_updated_at()
returns trigger language plpgsql security invoker set search_path = ''
as $$ begin new.updated_at = now(); return new; end; $$;
revoke all on function public.set_updated_at() from public, anon, authenticated;
grant execute on function public.set_updated_at() to service_role;
create trigger products_updated before update on public.products for each row execute function public.set_updated_at();
create trigger variants_updated before update on public.product_variants for each row execute function public.set_updated_at();
create trigger inventory_updated before update on public.inventory for each row execute function public.set_updated_at();
create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger addresses_updated before update on public.addresses for each row execute function public.set_updated_at();
create trigger orders_updated before update on public.orders for each row execute function public.set_updated_at();

alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.inventory enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

revoke all on table public.products, public.product_variants, public.inventory, public.profiles, public.addresses, public.orders, public.order_items from public, anon, authenticated;
grant select on public.products, public.product_variants to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update, delete on public.addresses to authenticated;
grant select on public.orders, public.order_items to authenticated;
grant all on public.products, public.product_variants, public.inventory, public.profiles, public.addresses, public.orders, public.order_items to service_role;

create policy published_products_read on public.products for select to anon, authenticated using (published);
create policy active_variants_read on public.product_variants for select to anon, authenticated using (
  active and exists (select 1 from public.products p where p.id = product_id and p.published)
);
create policy own_profile_read on public.profiles for select to authenticated using ((select auth.uid()) = user_id);
create policy own_profile_insert on public.profiles for insert to authenticated with check ((select auth.uid()) = user_id);
create policy own_profile_update on public.profiles for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_addresses_read on public.addresses for select to authenticated using ((select auth.uid()) = user_id);
create policy own_addresses_insert on public.addresses for insert to authenticated with check ((select auth.uid()) = user_id);
create policy own_addresses_update on public.addresses for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_addresses_delete on public.addresses for delete to authenticated using ((select auth.uid()) = user_id);
create policy own_orders_read on public.orders for select to authenticated using ((select auth.uid()) = user_id);
create policy own_order_items_read on public.order_items for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid()))
);
comment on table public.inventory is 'Private inventory; no actual stock has been entered. Do not infer availability from sample catalogue.';
comment on table public.orders is 'Server-created orders only. Local prototype orders must never be imported as paid orders.';

insert into public.products (id, name, note, color, seed, tag, published, sort_order) values
('groundnut', 'Groundnut oil', 'Nutty, familiar & made for everyday cooking.', '#c6a267', 'GROUNDNUT', 'THE EVERYDAY FAVOURITE', true, 0),
('sesame', 'Sesame oil', 'Rich, aromatic & a little taste of tradition.', '#b6a174', 'SESAME', 'ROOTED IN TRADITION', true, 1),
('coconut', 'Coconut oil', 'Light, mellow & beautifully versatile.', '#b7bd9d', 'COCONUT', 'A PANTRY ESSENTIAL', true, 2),
('sunflower', 'Sunflower oil', 'A delicate flavour for your daily favourites.', '#dbbc70', 'SUNFLOWER', 'LIGHT & LOVELY', true, 3);
insert into public.product_variants (product_id, volume_ml, price_paise)
select p.id, v.volume_ml, round(p.base_rupees * v.volume_ml::numeric / 1000)::integer * 100
from (values ('groundnut', 449), ('sesame', 599), ('coconut', 549), ('sunflower', 399)) as p(id, base_rupees)
cross join (values (500), (1000), (2000)) as v(volume_ml);
insert into public.inventory (variant_id) select id from public.product_variants;
