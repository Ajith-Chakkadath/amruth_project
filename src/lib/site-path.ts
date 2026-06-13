/** Ensure internal nav paths are root-relative (e.g. `about` → `/about`). */
export function normalizeSitePath(href: string, fallback = "/"): string {
  const trimmed = href.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  const path = trimmed.split(/[?#]/)[0] ?? "";
  if (!path) return fallback;
  if (path.startsWith("/")) return path;
  return `/${path}`;
}

/** Preserve query strings and hash fragments for in-page navigation. */
export function normalizeSiteNavHref(href: string, fallback = "/"): string {
  const trimmed = href.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  if (trimmed.startsWith("#") || trimmed.startsWith("/")) return trimmed;
  return `/${trimmed}`;
}

export type ParsedSiteNavHref = {
  external: boolean;
  href: string;
  pathname: string;
  search: string;
  hash: string;
};

export function parseSiteNavHref(href: string, fallback = "/"): ParsedSiteNavHref {
  const normalized = normalizeSiteNavHref(href, fallback);
  if (normalized.startsWith("http://") || normalized.startsWith("https://")) {
    return {
      external: true,
      href: normalized,
      pathname: normalized,
      search: "",
      hash: "",
    };
  }

  if (normalized.startsWith("#")) {
    return {
      external: false,
      href: normalized,
      pathname: "",
      search: "",
      hash: normalized,
    };
  }

  const url = new URL(normalized, "http://local");
  return {
    external: false,
    href: `${url.pathname}${url.search}${url.hash}`,
    pathname: url.pathname || "/",
    search: url.search,
    hash: url.hash,
  };
}

export function isSameSitePath(currentPathname: string, targetPathname: string): boolean {
  const current = currentPathname || "/";
  const target = targetPathname || "/";
  return current === target;
}
