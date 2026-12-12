/** Ensure internal nav paths are root-relative (e.g. `about` → `/about`). */
export function normalizeSitePath(href: string, fallback = "/"): string {
  const trimmed = href.trim();
  if (!trimmed) return fallback;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed)) return fallback;
  const path = trimmed.split(/[?#]/)[0] ?? "";
  if (!path) return fallback;
  if (path.startsWith("/")) return path;
  return `/${path}`;
}
