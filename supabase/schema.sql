-- Optional Supabase / PostgreSQL schema for CrispPrep persistent production storage on Vercel
-- Run this in Supabase SQL Editor if you connect SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY

create table if not exists public.recipes (
  slug text primary key,
  category text not null,
  published_at timestamptz not null default now(),
  payload jsonb not null
);

create index if not exists idx_recipes_category on public.recipes (category);
create index if not exists idx_recipes_published_at on public.recipes (published_at desc);

create table if not exists public.subscribers (
  id bigint generated always as identity primary key,
  email text not null unique,
  source text not null default 'homepage',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (server accesses via service role key)
alter table public.recipes enable row level security;
alter table public.subscribers enable row level security;

create policy "Public read access for published recipes"
  on public.recipes
  for select
  to anon, authenticated
  using (true);
