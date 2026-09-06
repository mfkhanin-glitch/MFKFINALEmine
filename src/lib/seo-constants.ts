export const SUPABASE_SEO_SQL = `-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
create table if not exists page_seo (
  id uuid primary key default gen_random_uuid(),
  page_path text unique not null,
  meta_title text not null,
  meta_description text not null,
  keywords text[],
  og_title text,
  og_description text,
  og_image text,
  canonical_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable Row Level Security and allow public read
alter table page_seo enable row level security;

create policy if not exists "Allow public read" 
  on page_seo for select 
  using (true);

create policy if not exists "Allow full access" 
  on page_seo for all 
  using (true)
  with check (true);
`;
