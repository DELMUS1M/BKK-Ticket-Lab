-- BKK Ticket Press — Supabase / PostgreSQL Schema
-- Run this in your Supabase SQL Editor before connecting Vercel.

create extension if not exists "pgcrypto";

create table if not exists public.concerts (
  id text primary key,
  slug text unique not null,
  title_en text not null,
  title_th text not null,
  artist text not null,
  promoter_tag text not null default '',
  venue_en text not null,
  venue_th text not null,
  event_date date not null,
  is_featured boolean not null default false,
  zone_options jsonb not null default '[]'::jsonb,
  status text not null check (status in ('open', 'soon', 'closed')) default 'open',
  created_at timestamptz not null default now()
);

create table if not exists public.sale_rounds (
  id text primary key,
  concert_id text not null references public.concerts(id) on delete cascade,
  round_type text not null check (round_type in ('presale', 'general')),
  label_en text not null,
  label_th text not null,
  sale_date text not null,
  sale_starts_at timestamptz,
  slot_limit integer not null check (slot_limit >= 0),
  slots_taken integer not null default 0 check (slots_taken >= 0),
  is_open boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  concert_id text not null references public.concerts(id) on delete cascade,
  round_id text not null references public.sale_rounds(id) on delete cascade,
  customer_name text not null,
  region text not null check (region in ('thailand', 'abroad')),
  contact_channel text not null check (contact_channel in ('x', 'whatsapp', 'email')),
  contact_handle text not null,
  preferred_zone text not null,
  ticket_qty integer not null check (ticket_qty between 1 and 4),
  payment_method text not null check (payment_method in ('credit_card_press', 'bank_transfer_after')),
  notes text not null default '',
  status text not null check (status in ('requested', 'confirmed', 'quoted', 'completed', 'cancelled')) default 'requested',
  quote_note text not null default '',
  appointment_at text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_sale_rounds_concert_id on public.sale_rounds(concert_id);
create index if not exists idx_booking_requests_ref on public.booking_requests(reference_code);
create index if not exists idx_booking_requests_status on public.booking_requests(status);

alter table public.concerts enable row level security;
alter table public.sale_rounds enable row level security;
alter table public.booking_requests enable row level security;

create policy "Public can read concerts" on public.concerts for select using (true);
create policy "Public can read sale rounds" on public.sale_rounds for select using (true);
create policy "Public can insert booking requests" on public.booking_requests for insert with check (true);
create policy "Public can read booking requests" on public.booking_requests for select using (true);

-- Admin policies (lock down to authenticated admin role before going live)
create policy "Admin demo insert concerts" on public.concerts for insert with check (true);
create policy "Admin demo insert rounds" on public.sale_rounds for insert with check (true);
create policy "Admin demo update booking requests" on public.booking_requests for update using (true);
create policy "Admin demo update sale rounds" on public.sale_rounds for update using (true);
