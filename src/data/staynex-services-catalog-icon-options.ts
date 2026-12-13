import { THEA_ABOUT_MISSION_ICON_OPTIONS } from "@/data/staynex-about-mission-icon-options";
import { THEA_SERVICES_CAPABILITY_ICONS } from "@/data/staynex-services-icon-options";

/** Service card icons shown first in admin (matches reference catalog). */
export const THEA_SERVICES_CATALOG_REFERENCE_ICONS = [
  { key: "buy", label: "Property Buying (House/Key)" },
  { key: "sell", label: "Property Selling (Modern house)" },
  { key: "lease", label: "Leasing Services (Document/Key)" },
  { key: "invest", label: "Investment Advisory (Graph/Growth)" },
  { key: "stethoscope", label: "Client consultation" },
  { key: "pediatrics", label: "Family buyers" },
  { key: "heart", label: "Client priority" },
  { key: "microscope", label: "Market analysis" },
  { key: "scalpel", label: "Transaction precision" },
  { key: "pharmacy", label: "Property service" },
  { key: "rehab", label: "Timeline support" },
  { key: "mentalHealth", label: "Advisory insight" },
] as const;

function mergeIconOptions(
  ...lists: ReadonlyArray<ReadonlyArray<{ readonly key: string; readonly label: string }>>
): { key: string; label: string }[] {
  const seen = new Set<string>();
  const merged: { key: string; label: string }[] = [];
  for (const list of lists) {
    for (const option of list) {
      if (seen.has(option.key)) continue;
      seen.add(option.key);
      merged.push({ key: option.key, label: option.label });
    }
  }
  return merged;
}

/** Full icon library for Services page catalog cards. */
export const THEA_SERVICES_CATALOG_ICON_OPTIONS = mergeIconOptions(
  THEA_SERVICES_CATALOG_REFERENCE_ICONS,
  THEA_SERVICES_CAPABILITY_ICONS,
  THEA_ABOUT_MISSION_ICON_OPTIONS,
);
