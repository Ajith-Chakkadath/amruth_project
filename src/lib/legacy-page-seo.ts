import { defaultPageSeoBySlug } from "@/data/site-defaults";

const LEGACY_SEO_PATTERN =
  /adam clinic|owtc|owcc|cryptonexis|mohap|healthcare|medical team|patient support|appointments?/i;

export function isLegacyPageSeo(
  seoTitle?: string | null,
  seoDescription?: string | null,
): boolean {
  const title = seoTitle ?? "";
  const description = seoDescription ?? "";
  return (
    !title.trim() ||
    LEGACY_SEO_PATTERN.test(title) ||
    LEGACY_SEO_PATTERN.test(description)
  );
}

/** Replace legacy clinic / OWTC SEO copy with Staynex defaults when stored values are outdated. */
export function resolveLegacyPageSeo(
  slug: string,
  seoTitle?: string | null,
  seoDescription?: string | null,
): { seoTitle?: string; seoDescription?: string } {
  const defaults = defaultPageSeoBySlug[slug];
  if (defaults && isLegacyPageSeo(seoTitle, seoDescription)) {
    return {
      seoTitle: defaults.seoTitle,
      seoDescription: defaults.seoDescription,
    };
  }

  return {
    seoTitle: seoTitle ?? undefined,
    seoDescription: seoDescription ?? undefined,
  };
}
