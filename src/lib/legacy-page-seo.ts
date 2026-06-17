import { defaultPageSeoBySlug } from "@/data/site-defaults";

const LEGACY_SEO_PATTERN =
  /adam clinic|owtc|owcc|cryptonexis|mohap|healthcare|medical team|patient support|appointments?/i;

function resolveSeoField(
  value: string | null | undefined,
  fallback?: string,
): string | undefined {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || LEGACY_SEO_PATTERN.test(trimmed)) {
    return fallback ?? undefined;
  }
  return trimmed;
}

export function isLegacyPageSeo(
  seoTitle?: string | null,
  seoDescription?: string | null,
): boolean {
  const title = seoTitle ?? "";
  const description = seoDescription ?? "";
  return (
    !title.trim() ||
    !description.trim() ||
    LEGACY_SEO_PATTERN.test(title) ||
    LEGACY_SEO_PATTERN.test(description)
  );
}

/** Replace legacy or missing SEO copy with Staynex defaults when stored values are outdated. */
export function resolveLegacyPageSeo(
  slug: string,
  seoTitle?: string | null,
  seoDescription?: string | null,
): { seoTitle?: string; seoDescription?: string } {
  const defaults = defaultPageSeoBySlug[slug];
  return {
    seoTitle: resolveSeoField(seoTitle, defaults?.seoTitle),
    seoDescription: resolveSeoField(seoDescription, defaults?.seoDescription),
  };
}
