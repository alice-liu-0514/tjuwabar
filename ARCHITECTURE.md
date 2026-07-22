# Architecture

## Overview

Tjuwabar is a static site: React renders everything client-side (no SSR, no server), Vite builds it to a `dist/` folder of static assets, and Zeabur serves those files with no backend process. There is no database, no API, and no user data collection of any kind.

```
src/
├── components/
│   ├── ui/          UI primitives (Button, Nav, RoomLintel, PaiwanTerm, ShopCard, EtiquetteNotice)
│   └── features/     Composed, content-aware pieces (PrologueRoom, RoomSection, MilletCountdown)
├── content/          All editable copy — the only thing non-engineers touch (see below)
├── schemas/          Zod schema per content file, enforced at load time and by validate-content
├── pages/             One component per route
├── lib/               content loader, i18n setup, Paiwan-term auto-linking
└── styles/tokens.css  Design tokens as CSS variables — the single source of truth for color/shadow/spacing
```

## Why content and code are separated

The site's long-term maintainers (school staff, community members) are not engineers. If copy were embedded in `.tsx` files, every text change would require understanding JSX, running a local build, and opening a pull request against source code — a barrier that all but guarantees the site goes stale within a year.

Instead:

- **Every piece of copy that could plausibly change** — room narration, shop listings, map points, school honors/news, glossary terms, FAQ — lives in `src/content/*.json`.
- **Every content file has a Zod schema** (`src/schemas/`) describing its exact shape, with Chinese `describe()` annotations documenting each field.
- **`src/lib/content.ts`** imports and `.parse()`s every content file once, at module load. If a file doesn't match its schema, the app fails to build rather than rendering broken data silently.
- **`npm run validate-content`** (`scripts/validate-content.ts`) runs the same schemas against the raw JSON on disk, independent of the app bundle, and prints localized, per-item, per-field error messages. This is what runs before every `npm run build`, and it's also the tool a non-technical maintainer's pull request gets checked against.

A maintainer's workflow is therefore: edit a JSON file on GitHub's web UI → commit → Zeabur rebuilds → `validate-content` either passes (deploy proceeds) or fails with a message like `第 3 筆 > name：無效的輸入值` that tells them exactly what to fix, without ever looking at a `.tsx` file.

## Design tokens

`src/styles/tokens.css` defines every color, shadow, spacing, and motion value as a CSS custom property, plus a Tailwind v4 `@theme` block that collapses the default border-radius scale down to the three values the design system allows (`0px` / `2px` / `9999px`). Components reference tokens via Tailwind arbitrary-value syntax (`bg-[var(--wood-deep)]`), never hardcoded hex values — this is what makes `docs/tjuwabar-design-tokens.json` (the original design brief) authoritative for the whole site's visual language.

## Paiwan-term auto-linking

Per the design brief, every occurrence of a Paiwan-language term (defined in `content/glossary.json`) must render through the `PaiwanTerm` component (italic, teal, dotted underline, tap-to-reveal gloss) rather than as bare text. Rather than requiring every content file to hand-wrap every occurrence in markup, `src/lib/paiwanAutoLink.tsx` scans rendered paragraph text for glossary keys (case-insensitive, so "Maljeveq" at the start of an English sentence is caught as well as "maljeveq" mid-sentence) and wraps matches automatically. This keeps content files as plain prose while still satisfying the zero-bare-term design rule everywhere text is rendered through it.

## Internationalization

`react-i18next` drives the zh/en toggle for interface copy (`content/i18n/zh.json` / `en.json`). Paiwan-language terms are explicitly *not* part of this translation layer — they come from `glossary.json` and stay identical regardless of the selected interface language, per the three-language design (Chinese/English interface + Paiwan vocabulary as a constant third layer).

## Routing

`react-router-dom` with a single `Layout` (persistent `Nav` + `Outlet` + footer) wrapping all routes. The narrative homepage (`/`) is the only route with parallax and the three-layer scroll effect (`PrologueRoom`); every other route reuses the same visual language (lintel headers, carve shadows, corridor spacing) at reduced intensity — no parallax, half corridor spacing — per the design principles.

### Deep links on GitHub Pages

The site is a GitHub Pages *project* page (`<user>.github.io/tjuwabar/`), not a domain root, so two things exist purely to make client-side routing survive that:

- `vite.config.ts` only sets `base: '/tjuwabar/'` when the CI build sets `GH_PAGES=true` (see `.github/workflows/deploy.yml`) — local `npm run dev`/`build`/e2e all stay at `base: '/'`, unaffected.
- `BrowserRouter` in `src/App.tsx` takes `basename={import.meta.env.BASE_URL}` so routes resolve under `/tjuwabar/` in the deployed build and under `/` locally.
- `public/404.html` + a matching inline script in `index.html` implement the standard [spa-github-pages](https://github.com/rafgraph/spa-github-pages) redirect trick: GitHub Pages serves `404.html` for any unknown path (e.g. a refresh on `/tjuwabar/visit`), which encodes the real path into a query string and redirects to `index.html`; the inline script there decodes it back via `history.replaceState` before react-router reads the URL. This is why `index.html` and `404.html` each carry a small inline `<script>` — see the CSP caveat in `SECURITY.md`.
