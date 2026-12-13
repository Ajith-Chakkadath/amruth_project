import { ADAM_CLINIC_HERO_FEATURE_ICON_OPTIONS } from "@/data/adam-clinic-hero-feature-icon-options";
import {
  ADAM_CLINIC_INSTITUTION_ICON_OPTIONS,
  ADAM_CLINIC_WHY_CHOOSE_ICON_OPTIONS,
} from "@/data/adam-clinic-home-icon-options";
import { ADAM_CLINIC_SERVICES_CAPABILITY_ICONS } from "@/data/adam-clinic-services-icon-options";
import { ADAM_CLINIC_SERVICE_ICON_OPTIONS } from "@/data/adam-clinic-home-icon-options";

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

/** Full icon library for home “Why Adam Clinic” features (admin picker). */
export const ADAM_CLINIC_HOME_WHY_CHOOSE_ICON_OPTIONS = mergeIconOptions(
  ADAM_CLINIC_WHY_CHOOSE_ICON_OPTIONS,
  ADAM_CLINIC_HERO_FEATURE_ICON_OPTIONS,
  ADAM_CLINIC_SERVICES_CAPABILITY_ICONS,
  ADAM_CLINIC_INSTITUTION_ICON_OPTIONS,
  ADAM_CLINIC_SERVICE_ICON_OPTIONS,
);


