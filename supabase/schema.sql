-- Run this SQL in the Supabase SQL Editor for this restaurant.
create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  order_type text not null check (order_type in ('Pickup','Delivery','Dine-in')),
  delivery_address text,
  notes text,
  items jsonb not null,
  subtotal numeric(10,2) not null check (subtotal >= 0),
  total numeric(10,2) not null check (total >= 0),
  status text not null default 'pending' check (status in ('pending','accepted','preparing','ready','completed','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text,
  reservation_date date not null,
  reservation_time text not null,
  guests integer not null check (guests between 1 and 20),
  occasion text,
  status text not null default 'pending' check (status in ('pending','confirmed','declined','completed','cancelled')),
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.reservations enable row level security;

-- Public visitors can submit requests, but cannot read customer/order data.
drop policy if exists "Public can submit orders" on public.orders;
create policy "Public can submit orders" on public.orders
  for insert to anon with check (
    status = 'pending'
    and subtotal >= 0 and total >= 0
    and jsonb_typeof(items) = 'array'
  );

drop policy if exists "Public can submit reservations" on public.reservations;
create policy "Public can submit reservations" on public.reservations
  for insert to anon with check (
    status = 'pending'
    and guests between 1 and 20
    and reservation_date >= current_date
  );

-- No public SELECT/UPDATE/DELETE policies are created.
-- Add a protected admin workflow before enabling staff access.
grant insert on public.orders to anon;
grant insert on public.reservations to anon;