-- Jalankan seluruh isi file ini di Supabase > SQL Editor > Run
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  maintenance_mode boolean not null default false,
  message_en text not null default '',
  message_id text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict do nothing;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  role text not null,
  category text not null check (category in ('MC','Moderator','Committee','Project')),
  level text not null check (level in ('International','National','Regional','Campus')),
  event_date date not null,
  end_date date,
  is_ongoing boolean not null default false,
  location text not null default '',
  organizer text not null default '',
  summary_en text not null default '',
  summary_id text not null default '',
  body_en text not null default '',
  body_id text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
alter table public.events enable row level security;

create policy "public read settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "public read published events" on public.events
  for select to anon, authenticated using (published = true);

create policy "admin write settings" on public.site_settings
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'noelljacobb@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'noelljacobb@gmail.com');
create policy "admin write events" on public.events
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'noelljacobb@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'noelljacobb@gmail.com');

-- Fase 2: izinkan kategori Project. Jalankan baris ini kalau tabel events SUDAH ada:
-- alter table public.events drop constraint if exists events_category_check;
-- alter table public.events add constraint events_category_check check (category in ('MC','Moderator','Committee','Project'));
