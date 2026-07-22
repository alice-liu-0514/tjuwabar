// Content files and some components reference public/ assets with a root-absolute
// path (e.g. "/illustrations/room-0.svg"). Vite only base-prefixes paths it can see
// statically (html attributes, CSS url()) — not runtime strings — so under a
// GitHub Pages project path (base "/tjuwabar/") those would 404. Route them through
// this helper wherever they're rendered.
export function withBase(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
