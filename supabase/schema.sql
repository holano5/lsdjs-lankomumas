-- Klubo lankomumo sekimo programos duomenų bazės schema.
-- Paleiskite šį scenarijų Supabase projekto SQL Editor lange (Run mygtukas).
-- Saugu paleisti pakartotinai (naudoja "if not exists").

create extension if not exists pgcrypto;

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  date date not null,
  category_id uuid not null references categories(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists attendance_records (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events(id) on delete cascade,
  member_id uuid not null references members(id) on delete cascade,
  status text not null check (status in ('present', 'excused', 'unexcused')),
  counts_against_record boolean,
  marked_at timestamptz not null default now(),
  unique (event_id, member_id)
);

create index if not exists attendance_records_event_id_idx on attendance_records(event_id);
create index if not exists attendance_records_member_id_idx on attendance_records(member_id);
create index if not exists events_date_idx on events(date);

-- Row Level Security: leidžiama tik per serverio "service role" raktą.
-- Naršyklė niekada tiesiogiai nesijungia prie Supabase, todėl viešų
-- politikų (policies) čia nereikia - lentelės lieka pilnai užrakintos
-- nuo bet kokios tiesioginės prieigos iš viešo "anon" rakto.
alter table members enable row level security;
alter table categories enable row level security;
alter table events enable row level security;
alter table attendance_records enable row level security;
