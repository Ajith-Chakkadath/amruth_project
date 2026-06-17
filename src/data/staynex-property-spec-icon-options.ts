/** Lucide-based icons for property listing cards (home featured + directory). */
export const STAYNEX_PROPERTY_SPEC_ICON_OPTIONS = [
  { key: "mapPin", label: "Location pin" },
  { key: "bed", label: "Bedrooms" },
  { key: "bath", label: "Bathrooms" },
  { key: "ruler", label: "Square feet (ruler)" },
  { key: "triangle", label: "Square feet (triangle)" },
  { key: "car", label: "Parking" },
  { key: "home", label: "Home" },
  { key: "building", label: "Building" },
] as const;

export type StaynexPropertySpecIconKey =
  (typeof STAYNEX_PROPERTY_SPEC_ICON_OPTIONS)[number]["key"];

export const STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS = {
  location: "mapPin",
  beds: "bed",
  baths: "bath",
  area: "ruler",
} as const satisfies Record<string, StaynexPropertySpecIconKey>;

export const STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS = {
  location: "mapPin",
  beds: "bed",
  baths: "bath",
  area: "triangle",
  parking: "car",
} as const satisfies Record<string, StaynexPropertySpecIconKey>;

const VALID_STAYNEX_PROPERTY_SPEC_ICON_KEYS = new Set<string>(
  STAYNEX_PROPERTY_SPEC_ICON_OPTIONS.map((option) => option.key),
);

const LEGACY_PROPERTY_SPEC_ICON_ALIASES: Record<string, StaynexPropertySpecIconKey> = {
  location: "mapPin",
  mappin: "mapPin",
  "map-pin": "mapPin",
  bedrooms: "bed",
  beds: "bed",
  bathrooms: "bath",
  baths: "bath",
  sqft: "ruler",
  area: "ruler",
  triangle: "triangle",
  parking: "car",
};

export function normalizeStaynexPropertySpecIcon(
  icon: string | undefined,
  fallback: StaynexPropertySpecIconKey = "mapPin",
): StaynexPropertySpecIconKey {
  const key = String(icon ?? "")
    .trim()
    .toLowerCase();
  if (LEGACY_PROPERTY_SPEC_ICON_ALIASES[key]) {
    return LEGACY_PROPERTY_SPEC_ICON_ALIASES[key];
  }
  if (VALID_STAYNEX_PROPERTY_SPEC_ICON_KEYS.has(key)) {
    return key as StaynexPropertySpecIconKey;
  }
  return fallback;
}
