import { defaultHeaderBrand } from "@/data/site-defaults";

const LEGACY_HEADER_BRANDS = [
  /^thea medical store$/i,
  /^thea medical$/i,
  /^cryptonexis/i,
  /^owtc/i,
];

/** Prefer Adam Clinic when DB still has legacy supplier branding. */
export function resolveHeaderBrand(brand?: string | null) {
  const trimmed = brand?.trim();
  if (!trimmed) return defaultHeaderBrand;
  if (LEGACY_HEADER_BRANDS.some((pattern) => pattern.test(trimmed))) {
    return defaultHeaderBrand;
  }
  return trimmed;
}
