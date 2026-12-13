import { defaultHeaderBrand } from "@/data/site-defaults";

/** Resolve the configured header brand, falling back when it is blank. */
export function resolveHeaderBrand(brand?: string | null) {
  const trimmed = brand?.trim();
  if (!trimmed) return defaultHeaderBrand;
  return trimmed;
}
