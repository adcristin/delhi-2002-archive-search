# Delhi 2002 Archive Search

A mobile-first, typo-resilient search tool for legacy Delhi 2002 electoral
roll records, built with React + TypeScript + Tailwind + Supabase (Postgres,
`pg_trgm` + `fuzzystrmatch`).

Two "Search by Name" / "Search by Household" tabs, fuzzy + phonetic name
matching (handles spelling drift like *Choudhary / Chowdhary / Chaudhari*),
and a ledger-card results UI with a "Spelling Variant Match" badge for
non-exact hits.

---

## ⚠️ Before you deploy: read this

This codebase is intentionally split into **two deployment modes** with very
different privacy requirements. Please don't mix them up.

### 1. Personal / family-use instance (private)
- Use this to help your own relatives find *their own* records.
- Load only the specific individuals' data you're actually looking up — not
  a bulk scrape of a full constituency roll.
- Keep it **off the public internet**: run it locally (`npm run dev`), or if
  you host it, put it behind a password / Supabase auth and don't link it
  from anywhere public.
- Never index it with search engines (`robots.txt: Disallow: /` at minimum).

### 2. Portfolio / GitHub / LinkedIn demo (public)
- **Never load real people's electoral data into a publicly reachable
  Supabase project or a public repo.** Real names + ages + house numbers +
  family relations, searchable by fuzzy name match, is a re-identification /
  stalking risk regardless of the fact that the source data is nominally a
  public record — the friction of the original scanned rolls being hard to
  search is itself a mild privacy protection, and this app is designed to
  remove that friction.
- `sql/002_seed_synthetic.sql` contains a **fully synthetic** dataset (no
  real electors) — use that for the public demo, seed it into its own
  separate Supabase project from your private instance.
- If you want the public demo to look richer, generate *more* synthetic
  records (I can help), not real ones.

Treat these as two separate Supabase projects with two separate `.env`
files — don't point the public deployment's env vars at the project holding
real family data.

---

## Project structure

```
delhi-archive-search/
├── sql/
│   ├── 001_schema.sql          # extensions, table, indexes, RLS, RPC function
│   └── 002_seed_synthetic.sql  # fictional demo dataset (public-safe)
├── src/
│   ├── components/              # SearchForm, ResultsStream, ResultCard, etc.
│   ├── lib/supabase.ts          # Supabase client
│   ├── types/voter.ts           # shared TS types + constituency list
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                # Tailwind + design tokens ("ledger" theme)
├── .env.example
├── tailwind.config.js
└── package.json
```

## Setup

### 1. Create a Supabase project
Go to [supabase.com](https://supabase.com), create a new project, then open
the **SQL Editor** and run, in order:

1. `sql/001_schema.sql` — sets up `pg_trgm`, `fuzzystrmatch`, the
   `voter_archive_2002` table, indexes, RLS, and the `fuzzy_search_voters()`
   RPC function.
2. `sql/002_seed_synthetic.sql` — inserts the synthetic demo dataset
   (skip this for your private family instance; insert real records there
   through the Supabase table editor or your own ETL script instead).

### 2. Configure environment variables
```bash
cp .env.example .env
```
Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from
**Project Settings → API** in your Supabase dashboard.

### 3. Install and run
```bash
npm install
npm run dev
```
Visit the printed local URL (typically `http://localhost:5173`).

### 4. Build for production
```bash
npm run build
npm run preview
```
Deploy the `dist/` folder to your static host of choice (Vercel, Netlify,
Lovable, GitHub Pages, etc.).

---

## How the fuzzy matching works

`fuzzy_search_voters()` (see `sql/001_schema.sql`) blends two techniques:

- **Trigram similarity** (`pg_trgm`) — catches close-but-not-identical
  spellings ("Abhisek" vs "Abhishek") by comparing 3-character substrings.
- **Soundex phonetic matching** (`fuzzystrmatch`) — catches names that sound
  the same but are spelled very differently.

A result is tagged `exact`, `phonetic`, or `fuzzy` in `match_type`; the UI
shows a **"Spelling Variant Match"** badge for anything that isn't an exact
string match. Direct table access is revoked from `anon`/`authenticated`
roles — all reads must go through this function (see the RLS section in the
SQL file).

## Extending the synthetic dataset

To add more demo records without touching real data, append rows to
`sql/002_seed_synthetic.sql` following the existing pattern (fictional
names, spelling-variant clusters sharing a `house_no`, etc.), then re-run
just that file in the SQL editor. I'm happy to generate a larger synthetic
batch (e.g. 50–100 rows) if you want the public demo to feel fuller.
