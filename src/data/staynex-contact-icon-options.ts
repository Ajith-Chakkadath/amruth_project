/** Icons for Staynex contact blocks (office details, footer, home inquiry). */
export const STAYNEX_CONTACT_ICON_OPTIONS = [
  { key: "location", label: "Location pin" },
  { key: "phone", label: "Phone" },
  { key: "mail", label: "Email" },
  { key: "clock", label: "Business hours" },
] as const;

export type StaynexContactIconKey = (typeof STAYNEX_CONTACT_ICON_OPTIONS)[number]["key"];

const VALID_STAYNEX_CONTACT_ICON_KEYS = new Set<string>(
  STAYNEX_CONTACT_ICON_OPTIONS.map((option) => option.key),
);

export function normalizeStaynexContactIcon(icon: string | undefined): StaynexContactIconKey {
  const key = String(icon ?? "")
    .trim()
    .toLowerCase();
  if (key === "email") return "mail";
  if (key === "phonehandset") return "phone";
  if (key === "hours") return "clock";
  if (VALID_STAYNEX_CONTACT_ICON_KEYS.has(key)) {
    return key as StaynexContactIconKey;
  }
  return "location";
}
