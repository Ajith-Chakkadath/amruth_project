import { THEA_HERO_FEATURE_ICON_OPTIONS } from "@/data/staynex-hero-feature-icon-options";
import {
  THEA_INSTITUTION_ICON_OPTIONS,
  THEA_WHY_CHOOSE_ICON_OPTIONS,
} from "@/data/staynex-home-icon-options";
import { THEA_SERVICES_CAPABILITY_ICONS } from "@/data/staynex-services-icon-options";
import { THEA_SERVICE_ICON_OPTIONS } from "@/data/staynex-home-icon-options";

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

/** Full icon library for home “Why Staynex” features (admin picker). */
const STAYNEX_WHY_ICON_OPTIONS = [
  { key: "expertVerification", label: "Expert Verification" },
  { key: "globalReach", label: "Global Reach" },
  { key: "exclusiveAccess", label: "Exclusive Access" },
  { key: "conciergeService", label: "Concierge Service" },
];

export const THEA_HOME_WHY_CHOOSE_ICON_OPTIONS = mergeIconOptions(
  STAYNEX_WHY_ICON_OPTIONS,
  THEA_WHY_CHOOSE_ICON_OPTIONS,
  THEA_HERO_FEATURE_ICON_OPTIONS,
  THEA_SERVICES_CAPABILITY_ICONS,
  THEA_INSTITUTION_ICON_OPTIONS,
  THEA_SERVICE_ICON_OPTIONS,
);
