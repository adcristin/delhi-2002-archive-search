-- ============================================================================
-- Delhi 2002 Archive Search — Schema Migration
-- Run this in the Supabase SQL editor (or via `supabase db push`).
-- ============================================================================

-- 1. Extensions -------------------------------------------------------------
-- pg_trgm: trigram similarity, powers fuzzy / typo-tolerant text matching
-- fuzzystrmatch: soundex() / metaphone(), powers phonetic matching
create extension if not exists pg_trgm;
create extension if not exists fuzzystrmatch;

-- 2. Table --------------------------------------------------------------
create table if not exists public.voter_archive_2002 (
  id                          uuid primary key default gen_random_uuid(),
  elector_name                text not null,
  relative_name               text,
  age                         int,
  house_no                    text,
  polling_part_no             int,
  assembly_constituency_2002  text not null,
  locality                    text,
  created_at                  timestamptz not null default now()
);

comment on table public.voter_archive_2002 is
  'Demo / personal-use table. Do not load real third-party PII into any '
  'publicly hosted instance of this table — see README for scope notes.';

-- 3. Indexes for fast fuzzy + exact lookups ---------------------------------
create index if not exists idx_voter_name_trgm
  on public.voter_archive_2002 using gin (elector_name gin_trgm_ops);

create index if not exists idx_voter_relative_trgm
  on public.voter_archive_2002 using gin (relative_name gin_trgm_ops);

create index if not exists idx_voter_constituency
  on public.voter_archive_2002 (assembly_constituency_2002);

create index if not exists idx_voter_house_no
  on public.voter_archive_2002 (house_no);

-- 4. Row Level Security -------------------------------------------------
-- Locked down by default. The public/portfolio deployment should only ever
-- expose this table through the fuzzy_search_voters() function below (via a
-- read-only anon key), never through direct table-level select/insert from
-- the client. For a private family-use instance, keep RLS on and add a
-- narrower policy scoped to an authenticated user if you want multi-user
-- access; for a single-user local instance you can leave RLS enabled and
-- just use the service key from a trusted server context.
alter table public.voter_archive_2002 enable row level security;

drop policy if exists "public read via function only" on public.voter_archive_2002;
-- No direct SELECT policy is created here on purpose — see comment above.
-- The RPC function is declared `security definer` so it can read the table
-- even though anon/authenticated roles have no direct table policy.

-- 5. Fuzzy + phonetic search function ----------------------------------
-- Ranks by a blended trigram similarity score across name, relative_name,
-- house_no, and constituency; falls back to soundex() phonetic equality
-- when trigram similarity alone is low but the sounds match (handles cases
-- like "Choudhary" vs "Chowdhary" vs "Chaudhari").
create or replace function public.fuzzy_search_voters(
  p_name           text default null,
  p_relative_name  text default null,
  p_house_no       text default null,
  p_constituency   text default null,
  p_fuzzy          boolean default true,
  p_limit          int default 50
)
returns table (
  id                          uuid,
  elector_name                text,
  relative_name               text,
  age                         int,
  house_no                    text,
  polling_part_no             int,
  assembly_constituency_2002  text,
  locality                    text,
  similarity_score            real,
  match_type                  text
)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select
    v.id,
    v.elector_name,
    v.relative_name,
    v.age,
    v.house_no,
    v.polling_part_no,
    v.assembly_constituency_2002,
    v.locality,
    greatest(
      coalesce(similarity(v.elector_name, coalesce(p_name, '')), 0),
      coalesce(similarity(v.relative_name, coalesce(p_relative_name, '')), 0)
    ) as similarity_score,
    case
      when p_name is not null
           and lower(v.elector_name) = lower(p_name) then 'exact'
      when p_name is not null and p_fuzzy
           and soundex(v.elector_name) = soundex(p_name) then 'phonetic'
      when p_name is not null and p_fuzzy
           and similarity(v.elector_name, p_name) >= 0.3 then 'fuzzy'
      else 'filter'
    end as match_type
  from public.voter_archive_2002 v
  where
    -- Constituency filter (exact, case-insensitive) — cheap, applied first
    (p_constituency is null or v.assembly_constituency_2002 ilike p_constituency)
    -- House number filter (exact, case-insensitive)
    and (p_house_no is null or v.house_no ilike p_house_no)
    -- Name filter: exact OR (if fuzzy enabled) trigram/soundex match
    and (
      p_name is null
      or lower(v.elector_name) = lower(p_name)
      or (p_fuzzy and (
            similarity(v.elector_name, p_name) >= 0.25
            or soundex(v.elector_name) = soundex(p_name)
          ))
    )
    -- Relative name filter, same logic
    and (
      p_relative_name is null
      or lower(v.relative_name) = lower(p_relative_name)
      or (p_fuzzy and (
            similarity(v.relative_name, p_relative_name) >= 0.25
            or soundex(v.relative_name) = soundex(p_relative_name)
          ))
    )
  order by similarity_score desc, v.elector_name asc
  limit p_limit;
end;
$$;

comment on function public.fuzzy_search_voters is
  'Typo/phonetic-tolerant search over voter_archive_2002. Intended to be '
  'called via RPC from the anon key; do not grant direct table SELECT to '
  'anon/authenticated roles.';

-- 6. Grants ---------------------------------------------------------------
revoke all on public.voter_archive_2002 from anon, authenticated;
grant execute on function public.fuzzy_search_voters to anon, authenticated;
