# Tjuwabar 土坂

An online exhibition-style website introducing Paiwan culture and the Tjuwabar (土坂) community — a narrative homepage walking through seven "exhibition rooms," plus informational pages for visitors planning a trip.

Not sure where to start? If you're a non-technical maintainer updating shop listings, map points, school news, or the countdown year, see **[MAINTENANCE.md](./MAINTENANCE.md)** instead — this file is for developers.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4 (CSS-first config, see `src/styles/tokens.css`)
- Framer Motion (parallax + reveal animations)
- react-router-dom (client-side routing)
- react-i18next (zh/en interface language)
- Zod (content schema validation)
- Vitest + Testing Library (unit tests), Playwright (e2e)

This is a **fully static site** — no backend, no database, no forms, no accounts.

## Getting started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` (or the next free port).

## Content model

All editable copy lives under `src/content/` as JSON files, validated against Zod schemas in `src/schemas/`. Components never hardcode copy — they read from `src/lib/content.ts`, which parses and validates every content file at import time.

```bash
npm run validate-content   # validates all content/*.json, Chinese error messages
```

This runs automatically before every build (see `npm run build`). See [ARCHITECTURE.md](./ARCHITECTURE.md) for why content and code are kept separate.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run validate-content` | Validate all content JSON files |
| `npm run build` | Validate content → typecheck → production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint |
| `npm run test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run e2e tests (Playwright; builds and serves the app first) |

## Testing

- **Unit tests** (`tests/unit/`): component behavior (PaiwanTerm keyboard/aria, MilletCountdown date math, language switching, content schema loading, reduced-motion rendering).
- **E2E tests** (`tests/e2e/`): full user flows — scrolling through all seven rooms, navigating between pages, language switching, map point interaction, `prefers-reduced-motion` — run against both a desktop and a mobile (Pixel 5) Chromium profile.

## Deployment

Static build deployed via GitHub Pages (push to `main` → GitHub Actions builds and deploys, see `.github/workflows/deploy.yml`). Uses `react-router`'s `basename` plus a `404.html` redirect trick (spa-github-pages) so deep links like `/visit` work on refresh. See [SECURITY.md](./SECURITY.md) for the header/CSP caveat that comes with plain GitHub Pages hosting.

## Design system

`docs/` contains the original design brief this project was built from — design tokens, design principles (including cultural red lines), and component patterns. Any new component or page must stay consistent with these; see the "design durability clause" in `MAINTENANCE.md`.
