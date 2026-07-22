# Security

Tjuwabar is a fully static site: no backend, no database, no server-side code, no forms, no accounts, no cookies, and no client-side storage (`localStorage`/`sessionStorage`/IndexedDB). The threat surface is intentionally small — keep it that way. Do not add analytics, tracking scripts, or any form of data collection without re-evaluating this document.

## Content rendering

- All copy comes from `src/content/*.json`, validated by Zod schemas before it ever reaches a component (see `ARCHITECTURE.md`).
- No content is rendered via `dangerouslySetInnerHTML`. If Markdown rendering is ever added, use a sanitizing renderer with raw HTML disabled — do not add an HTML-permissive renderer.
- All external links (Google Maps links in shop/map-point cards) use `target="_blank" rel="noopener noreferrer"`.

## Deployment headers (GitHub Pages)

⚠️ Plain GitHub Pages serves files with no way to configure custom response headers — there is no host-level config for `Content-Security-Policy`, `X-Frame-Options`, or `X-Content-Type-Options` the way Zeabur allowed. These headers are **not currently enforced**. If that protection needs to come back, put a header-capable layer in front (e.g. Cloudflare on the custom domain, using a Transform Rule or Worker) rather than relying on GitHub Pages alone.

The previous target configuration (kept here for when a header-capable host is back in the picture):

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'self'
```

Notes:
- `style-src 'unsafe-inline'` is required because Tailwind/Framer Motion apply some inline styles at runtime (e.g. `style={{ y: ... }}` for parallax transforms). If this is tightened later, test the parallax and countdown components carefully.
- `script-src 'self'` alone is not enough as-is: `index.html` and `public/404.html` each carry a small inline `<script>` (the GitHub Pages SPA redirect trick, see `ARCHITECTURE.md`), so restoring CSP would need either a hash/nonce for those two scripts or `'unsafe-inline'` in `script-src`.
- Fonts are self-hosted (see below) specifically so the CSP does not need to allow a third-party font CDN — keep it that way rather than adding `fonts.googleapis.com` back in.
- There is no `connect-src` need beyond `'self'` because the site makes no runtime API calls; if that ever changes, tighten this deliberately rather than defaulting to `*`.

## Fonts

Noto Serif TC, Noto Sans TC, and Fraunces are self-hosted under `public/fonts/` rather than loaded from Google Fonts. This removes a third-party network dependency (useful given the site's rural/low-bandwidth audience) and keeps the CSP `font-src` scoped to `'self'`.

## Dependencies

- Run `npm audit` before any release; the project currently has 0 known vulnerabilities.
- Keep dependencies minimal — do not add a package for something that can be done with a few lines of code (this project intentionally has no state-management library, no CSS-in-JS runtime, no UI kit beyond what's in `components/ui/`).
- When updating dependencies, run `npm run build`, `npm run test`, and `npm run test:e2e` before merging — content validation, unit tests, and e2e tests together cover the app's actual behavior.

## Reporting an issue

This is a small community project with no dedicated security contact. If you find a security issue (e.g. a way to inject content, a dependency vulnerability, a misconfigured header), open a GitHub issue on the repository, or contact the site's current maintainer directly (see the account handoff checklist in `MAINTENANCE.md` for who that is).
