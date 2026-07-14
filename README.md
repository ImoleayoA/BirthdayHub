# Restplace Birthday Calendar 🎂

A warm, installable Progressive Web App for a church community to celebrate
member birthdays — today's celebrations, a monthly calendar, search, and an
admin-only Excel import, all synced live via Supabase.

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** for styling
- **Supabase** for the database, auth, and realtime sync
- **xlsx** for parsing Excel imports client-side
- **Vercel** for hosting

---

## 1. Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → paste the contents of `supabase/schema.sql` → run it.
   This creates the `birthdays` table, indexes, Row-Level Security policies
   (public read, authenticated-only write), and enables realtime.
3. *(Optional)* Paste `supabase/seed.sql` and run it to add sample members
   for local testing.
4. Create your admin account: go to **Authentication → Users → Add user**,
   enter an email and password, and confirm the user. There is no public
   sign-up page — this is the only way to create an admin.
5. Go to **Project Settings → API** and copy:
   - `Project URL`
   - `anon public` key

## 2. Local Setup

```bash
git clone <this-repo>
cd Restplace Birthday Calendar
npm install
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 3. Deploy to Vercel

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), **New Project** → import the repo.
3. Add the same two environment variables from `.env.local` under
   **Project Settings → Environment Variables**.
4. Deploy. Vercel auto-detects Next.js — no extra build config needed.
5. Visit your deployed URL on a phone and use **Add to Home Screen**
   (Safari: Share → Add to Home Screen; Chrome/Android: menu → Install app).

## 4. App Icons

Before deploying for real use, drop your own icons into `public/icons/`
(see `public/icons/README.txt` for exact filenames/sizes). Placeholder
references already exist in `public/manifest.json`.

## 5. Importing Members

Log in at `/admin/login` with the Supabase user you created, then go to
**Import** and upload an `.xlsx` file with these columns (header row required,
column order doesn't matter):

| Name | Birthday | Department | Photo URL |
|---|---|---|---|
| Grace Adeyemi | 1990-07-15 | Choir | https://... |

- **Name** and **Birthday** are required; **Department** and **Photo URL** are optional.
- **Birthday** accepts real Excel date cells or text dates like `2026-07-15` — the
  year doesn't matter for display, Restplace Birthday Calendar always celebrates the month + day
  every year (Feb 29 birthdays are celebrated on Feb 28 in non-leap years).
- Re-importing a file updates existing members by name instead of duplicating them.
- Every connected screen updates instantly after import — no refresh needed,
  via Supabase Realtime.

## 6. Project Structure

```
src/
  app/
    page.tsx              Today's & Upcoming (homepage)
    calendar/page.tsx      Monthly calendar
    search/page.tsx         Live name search
    by-month/page.tsx       All members grouped by birth month
    member/[id]/page.tsx    Member detail + WhatsApp share
    admin/login/page.tsx    Admin sign-in
    admin/import/page.tsx   Excel import (protected)
  components/               BirthdayCard, Calendar, MemberRow, ShareButton, etc.
  lib/
    date-utils.ts           Next-occurrence, countdown, grouping logic
    hooks/useBirthdays.ts   Live-syncing data hook (Supabase Realtime)
    supabase/               Browser + server Supabase clients
supabase/
  schema.sql                 Table, RLS policies, realtime
  seed.sql                    Optional sample data
```

## 7. Notes

- Admin write access is enforced by Supabase Row-Level Security — the anon
  key can only read; only an authenticated user can insert/update/delete.
- The homepage, calendar, search, and by-month views are all Client
  Components using a shared realtime hook, so any admin import reflects
  everywhere immediately.
- "Share to WhatsApp" copies a formatted greeting to the clipboard (with a
  `wa.me` fallback if clipboard access is blocked).
