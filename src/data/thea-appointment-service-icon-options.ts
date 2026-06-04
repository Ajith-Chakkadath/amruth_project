import { THEA_SERVICES_CATALOG_ICON_OPTIONS } from "@/data/thea-services-catalog-icon-options";

export const THEA_APPOINTMENT_SERVICE_REFERENCE_ICONS = [
  { key: "consultation", label: "Stethoscope (General Consultation)" },
  { key: "dental", label: "Tooth (Dental Checkup)" },
  { key: "physio", label: "Dumbbell (Physiotherapy)" },
  { key: "vaccine", label: "Syringe & vial (Vaccination)" },
  { key: "stethoscope", label: "Stethoscope" },
  { key: "microscope", label: "Microscope" },
  { key: "heart", label: "Heart with pulse" },
  { key: "scalpel", label: "Scalpel / surgical" },
  { key: "pharmacy", label: "Pharmacy / medical bag" },
  { key: "mentalHealth", label: "Mental health" },
  { key: "ambulance", label: "Ambulance" },
  { key: "syringe", label: "Syringe" },
  { key: "pill", label: "Pill / capsule" },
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

/** Full icon library for appointment booking services (admin picker + site). */
export const THEA_APPOINTMENT_SERVICE_ICON_OPTIONS = mergeIconOptions(
  THEA_APPOINTMENT_SERVICE_REFERENCE_ICONS,
  THEA_SERVICES_CATALOG_ICON_OPTIONS,
);
