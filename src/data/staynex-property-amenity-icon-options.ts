/** Icons for property detail amenity chips. */
export const STAYNEX_PROPERTY_AMENITY_ICON_OPTIONS = [
  { key: "pool", label: "Pool" },
  { key: "gym", label: "Gym" },
  { key: "cinema", label: "Home cinema" },
  { key: "wine", label: "Wine cellar" },
  { key: "smart", label: "Smart home" },
  { key: "spa", label: "Spa / wellness" },
  { key: "star", label: "Other" },
] as const;

export type StaynexPropertyAmenityIconKey =
  (typeof STAYNEX_PROPERTY_AMENITY_ICON_OPTIONS)[number]["key"];

const VALID_KEYS = new Set<string>(
  STAYNEX_PROPERTY_AMENITY_ICON_OPTIONS.map((option) => option.key),
);

export function normalizeStaynexPropertyAmenityIcon(
  icon: string | undefined,
  fallback: StaynexPropertyAmenityIconKey = "star",
): StaynexPropertyAmenityIconKey {
  const key = String(icon ?? "")
    .trim()
    .toLowerCase();
  if (VALID_KEYS.has(key)) {
    return key as StaynexPropertyAmenityIconKey;
  }
  return fallback;
}
