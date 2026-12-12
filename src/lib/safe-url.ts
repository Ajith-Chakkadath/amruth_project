const ALLOWED_MAP_HOSTS = new Set(["www.google.com", "maps.google.com"]);

export function isSafeHref(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith("//")) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("#") || trimmed.startsWith("?")) {
    return true;
  }

  try {
    const url = new URL(trimmed);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function safeHref(value: string, fallback = "#"): string {
  return isSafeHref(value) ? value.trim() : fallback;
}

export function isApprovedMapEmbedUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === "https:" &&
      ALLOWED_MAP_HOSTS.has(url.hostname.toLowerCase()) &&
      url.pathname.startsWith("/maps")
    );
  } catch {
    return false;
  }
}

export const DEFAULT_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Nad%20Al%20Sheba%2C%20Dubai%2C%20United%20Arab%20Emirates&output=embed";

export function sanitizeCmsData(value: unknown, key?: string): unknown {
  if (typeof value === "string") {
    if (key === "href") return safeHref(value);
    if (key === "mapImage") return isApprovedMapEmbedUrl(value) ? value.trim() : DEFAULT_MAP_EMBED_URL;
    return value;
  }
  if (Array.isArray(value)) return value.map((item) => sanitizeCmsData(item));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([entryKey, entryValue]) => [
        entryKey,
        sanitizeCmsData(entryValue, entryKey),
      ]),
    );
  }
  return value;
}
