/** Returns a custom favicon URL from CMS, or undefined to use the default app icon. */
export function resolveSiteFavicon(src?: string | null): string | undefined {
  const trimmed = src?.trim();
  return trimmed || undefined;
}
