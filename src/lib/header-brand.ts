import { defaultHeaderBrand } from "@/data/site-defaults";

const LEGACY_HEADER_BRANDS = [
  /^thea medical store$/i,
  /^thea medical$/i,
  /^adam clinic/i,
  /^cryptonexis/i,
  /^owtc/i,
];

/** Prefer Staynex when DB still has legacy branding. */
export function resolveHeaderBrand(brand?: string | null) {
  const trimmed = brand?.trim();
  if (!trimmed) return defaultHeaderBrand;
  if (LEGACY_HEADER_BRANDS.some((pattern) => pattern.test(trimmed))) {
    return defaultHeaderBrand;
  }
  return trimmed;
}
