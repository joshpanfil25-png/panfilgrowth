# Panfil Growth

Single-page marketing site for **Panfil Growth**, the owner-side advisory practice
for dialysis organizations planning infrastructure expansion. Run by Adam Panfil.

The app ships **three completely distinct design directions** in one deployable
build, switchable live from a fixed toggle in the bottom-right corner:

1. **Institutional** — deep navy and slate, steel accent, serif display headlines,
   strong grid, rules and dividers. The $30k vs $15k proof reads as hard evidence.
2. **Minimal** — massive whitespace, oversized editorial type as the hero itself,
   near-monochrome paper white with a single sharp accent, asymmetric layout.
3. **Human** — muted sage and warm neutrals, soft clay accent, rounded geometry,
   humanist type. Frames Adam as a trusted operator-side advisor.

Same content across all three, radically different presentation.

## Tech

- React 18 + Vite + TypeScript
- Tailwind CSS 3
- No backend. The contact form is a stub that opens the user's mail client
  (`mailto:adam@panfilgrowth.com`) with the fields prefilled.

Design selection lives in top-level state (defaults to Design 1) and is persisted
to `localStorage` (`panfil-growth:design`), so a refresh keeps the last-viewed
design. The toggle is keyboard accessible (arrow keys), always visible above all
content, and respects `prefers-reduced-motion`.

## Local development

```bash
cd panfil-growth
npm install
npm run dev
```

Vite prints a local URL (default http://localhost:5173). Open it in a browser.

## Production build

```bash
npm run build      # type-checks then builds to dist/
npm run preview    # serves the production build locally
```

## Deploy to Vercel

This is a standard static Vite app. Two options:

### Option A — Vercel dashboard (Git)

1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects Vite. Confirm the settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

### Option B — Vercel CLI

```bash
npm i -g vercel
cd panfil-growth
vercel            # first run links/creates the project
vercel --prod     # deploy to production
```

When prompted, accept the detected Vite defaults (build `npm run build`,
output `dist`). No environment variables are required.

## Project structure

```
src/
  App.tsx                 top-level design switch + localStorage persistence
  content.ts              all copy, single source of truth, used verbatim
  lib.ts                  scroll-reveal hook, mailto stub, contact form controller
  components/
    DesignToggle.tsx      fixed bottom-right segmented control (keyboard accessible)
  designs/
    Design1.tsx           Institutional
    Design2.tsx           Minimal / Editorial
    Design3.tsx           Human / Warm
```

Each design is a self-contained component that shares no layout structure,
type pairing, or hero treatment with the others.
