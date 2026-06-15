import { defaultSeoDefaults } from "@/data/site-defaults";

const BRAND_SUFFIX_PATTERN = /\s*\|\s*Adam Clinic LLC\s*$/i;
const BRAND_PREFIX_PATTERN = /^Adam Clinic LLC\s*\|\s*/i;

/** Strip brand from stored titles so the root layout template adds it once. */
export function normalizeSeoTitleForTemplate(
  title: string,
  brand = defaultSeoDefaults.defaultTitle,
): string {
  let normalized = title.trim();
  if (!normalized) return "";

  normalized = normalized.replace(BRAND_SUFFIX_PATTERN, "").trim();
  normalized = normalized.replace(BRAND_PREFIX_PATTERN, "").trim();

  if (!normalized || normalized.toLowerCase() === brand.toLowerCase()) {
    return brand;
  }

  return normalized;
}
