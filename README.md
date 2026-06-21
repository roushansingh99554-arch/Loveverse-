# LoveVerse ❤️

A personalized, interactive page generator. Someone fills out a short form —
recipient's name, relationship type, messages, dates, photos, and a song —
and LoveVerse builds a full scroll-driven 12-section experience, themed
automatically to match the relationship (romantic, playful, nostalgic, or
reverent), with a permanent shareable link.

## What's inside

- **Landing page** (`/`) — pitch + relationship type preview
- **Create flow** (`/create`) — 5-step form, uploads photos + a song file
- **Generated page** (`/p/[slug]`) — the full themed experience:
  Hero → About You → Memory Timeline → Love Meter game → Compatibility Quiz
  → Virtual Hug → Secret Letter (typewriter) → Live Counter → Mood Selector
  → Photo Gallery (lightbox) → Music Player → Surprise Button → Final Message
  + share buttons (WhatsApp / Telegram / Instagram / copy link)
- Dark/light mode, floating hearts, glassmorphism, scroll reveals, a
  scroll-triggered "reaction trail" (the page's signature visual motif),
  PWA install support, SEO metadata + Open Graph images per page.

## Stack

Next.js 14 (App Router) · React 18 · Tailwind CSS · Framer Motion ·
Supabase (Postgres + Storage) for data and file uploads.

---

## 🚀 Fastest path: one-click deploy

This is the easiest way to get a live, working site — no manual database
setup, no copying API keys by hand.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR-USERNAME/loveverse&integration-ids=oac_VqOgBHqhEoFTPzGkPd7L0iH6&project-name=loveverse&repository-name=loveverse)

> Replace `YOUR-USERNAME/loveverse` in the button URL above with your own
> GitHub repo once you've pushed this code there (see Step 1 below) — Vercel
> needs a real repo to clone from.

What clicking this button does automatically:
1. Clones this code into a new GitHub repo under your account
2. Prompts you to log into (or create) a free Supabase account
3. Creates a new Supabase project for you
4. Runs `supabase/migrations/20260101000000_init.sql` automatically — this
   creates the `pages` table and the public `media` storage bucket
5. Connects that Supabase project to your new Vercel project and
   auto-fills `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and
   `SUPABASE_SERVICE_ROLE_KEY` for you — no copy-pasting keys
6. Builds and deploys the site

**Total manual steps: push to GitHub once, click the button, click through
the Supabase login prompt.** Everything else is automatic.

### After it deploys

Open your new Vercel project → **Settings → Environment Variables** and add
one more variable, since this one can't be auto-detected:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your deployed URL, e.g. `https://loveverse-yourname.vercel.app` |

(This just makes share links and Open Graph previews show the right domain.
The app works without it too — it auto-detects Vercel's URL as a fallback —
but setting it explicitly is recommended, especially once you attach a
custom domain.)

Redeploy after adding it (**Deployments → ⋯ → Redeploy**), and you're done.
Visit `/create` on your new domain to make your first page.

### Step 1: get this code into your own GitHub repo

If you haven't already:

```bash
# unzip this project, then:
cd loveverse
git init
git add .
git commit -m "Initial commit"
gh repo create loveverse --public --source=. --push
# (no GitHub CLI? create an empty repo on github.com, then:)
# git remote add origin https://github.com/YOUR-USERNAME/loveverse.git
# git push -u origin main
```

Then edit the deploy button URL above to point at your new repo before
clicking it.

---

## 🛠 Manual path (if you'd rather not use the button)

<details>
<summary>Click to expand the manual setup steps</summary>

### 1. Set up Supabase

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Open **SQL Editor → New query**, paste the contents of
   `supabase/migrations/20260101000000_init.sql`, click **Run**.
3. Go to **Project Settings → API** and copy three values:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### 2. Run locally

```bash
npm install
cp .env.example .env.local
# paste your 3 Supabase values into .env.local, plus:
# NEXT_PUBLIC_SITE_URL=http://localhost:3000
npm run dev
```

### 3. Deploy to Vercel manually

Push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new),
add the same 4 environment variables in the import screen, click **Deploy**.

</details>

---

## 📱 Install as an app (PWA)

Once deployed over HTTPS, visiting the site on a phone shows an "Add to Home
Screen" / "Install" prompt. Already wired up via `public/manifest.json` and
`public/sw.js` — nothing extra to configure.

## Notes on personalization

All relationship-based theming (colors, fonts, copy, quiz questions, emoji
reactions) lives in one place: `lib/themes.js`. To add a new relationship
type or adjust tone/wording for an existing one, edit that file — every
section component reads from the theme object rather than hardcoding copy.

## Project structure

```
app/
  page.js                  landing page
  create/page.js            5-step creation form
  p/[slug]/page.js           renders a generated page by slug
  api/pages/route.js         POST: create page (uploads + insert)
  api/pages/[slug]/route.js   GET: fetch a page by slug
components/
  LoveVersePage.js           assembles all 12 sections + theme
  sections/                  one file per section (Hero, LoveMeter, etc.)
  ui/                        shared bits (FloatingHearts, ReactionTrail, ...)
lib/
  themes.js                  relationship → theme/copy mapping
  siteUrl.js                  zero-config site URL resolver
  supabaseClient.js           browser client (anon key)
  supabaseAdmin.js            server client (service role key, API routes only)
supabase/
  migrations/                 auto-run by the one-click deploy button
  schema.sql                  same SQL, for manual copy-paste if needed
```
