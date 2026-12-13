import { ADAM_CLINIC_ABOUT_MISSION_ICON_OPTIONS } from "@/data/adam-clinic-about-mission-icon-options";
import { ADAM_CLINIC_SERVICES_CAPABILITY_ICONS } from "@/data/adam-clinic-services-icon-options";

/** Service card icons shown first in admin (matches reference catalog). */
export const ADAM_CLINIC_SERVICES_CATALOG_REFERENCE_ICONS = [
  { key: "stethoscope", label: "Stethoscope (General Medicine)" },
  { key: "pediatrics", label: "Child face (Pediatrics)" },
  { key: "heart", label: "Heart with pulse (Cardiology)" },
  { key: "microscope", label: "Microscope (Diagnostics)" },
  { key: "scalpel", label: "Scalpel (Surgical Care)" },
  { key: "pharmacy", label: "Medical bag / cross (Pharmacy)" },
  { key: "rehab", label: "Clock with arrow (Rehabilitation)" },
  { key: "mentalHealth", label: "Head with idea (Mental Health)" },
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
export const ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS = mergeIconOptions(
  ADAM_CLINIC_SERVICES_CATALOG_REFERENCE_ICONS,
  ADAM_CLINIC_SERVICES_CAPABILITY_ICONS,
  ADAM_CLINIC_ABOUT_MISSION_ICON_OPTIONS,
);


