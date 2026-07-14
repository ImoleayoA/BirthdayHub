-- Restplace Birthday Calendar schema
-- Run this in the Supabase SQL editor (Project -> SQL Editor -> New query).

create extension if not exists "uuid-ossp";

create table if not exists public.birthdays (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  birthday date not null,
  department text,
  photo_url text,
  created_at timestamptz not null default now()
);

create index if not exists birthdays_birthday_idx on public.birthdays (birthday);
create index if not exists birthdays_name_idx on public.birthdays (lower(name));

-- Required so the Import page can upsert rows by name (re-importing the same
-- member updates their record instead of creating a duplicate).
alter table public.birthdays
  drop constraint if exists birthdays_name_unique;
alter table public.birthdays
  add constraint birthdays_name_unique unique (name);

-- Row Level Security: everyone can read, only authenticated users (admins) can write.
alter table public.birthdays enable row level security;

drop policy if exists "Public read access" on public.birthdays;
create policy "Public read access"
  on public.birthdays for select
  using (true);

drop policy if exists "Authenticated insert" on public.birthdays;
create policy "Authenticated insert"
  on public.birthdays for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update" on public.birthdays;
create policy "Authenticated update"
  on public.birthdays for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete" on public.birthdays;
create policy "Authenticated delete"
  on public.birthdays for delete
  to authenticated
  using (true);

-- Enable realtime so all connected clients see new/changed birthdays instantly.
alter publication supabase_realtime add table public.birthdays;
