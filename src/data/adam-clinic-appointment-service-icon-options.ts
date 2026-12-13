import { ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS } from "@/data/adam-clinic-services-catalog-icon-options";

/** Lucide-based healthcare icons for appointment booking (shown first in admin). */
export const ADAM_CLINIC_APPOINTMENT_LUCIDE_ICONS = [
  { key: "consultation", label: "Stethoscope (General Consultation)" },
  { key: "stethoscope", label: "Stethoscope" },
  { key: "dental", label: "Tooth (Dental Checkup)" },
  { key: "tooth", label: "Tooth" },
  { key: "physio", label: "Dumbbell (Physiotherapy)" },
  { key: "dumbbell", label: "Dumbbell" },
  { key: "heartPulse", label: "Heart pulse (Physiotherapy alt)" },
  { key: "vaccine", label: "Syringe (Vaccination)" },
  { key: "vaccination", label: "Syringe (Vaccination)" },
  { key: "syringe", label: "Syringe" },
  { key: "activity", label: "Vitals / activity" },
  { key: "heart", label: "Heart" },
  { key: "pill", label: "Pill / pharmacy" },
  { key: "microscope", label: "Microscope / diagnostics" },
  { key: "brain", label: "Neurology / mind" },
  { key: "bandage", label: "Bandage / wound care" },
  { key: "bone", label: "Orthopedics / bone" },
  { key: "baby", label: "Pediatrics" },
  { key: "thermometer", label: "Thermometer" },
  { key: "testTube", label: "Lab test" },
  { key: "cross", label: "Medical cross" },
  { key: "ambulance", label: "Ambulance" },
  { key: "hospital", label: "Hospital" },
  { key: "building2", label: "Clinic building" },
  { key: "shield", label: "Shield" },
  { key: "shieldCheck", label: "Shield with check" },
  { key: "userCheck", label: "Patient care" },
  { key: "leaf", label: "Wellness" },
  { key: "clock", label: "Clock / hours" },
  { key: "calendar", label: "Calendar" },
  { key: "circleCheck", label: "Check circle" },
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
export const ADAM_CLINIC_APPOINTMENT_SERVICE_ICON_OPTIONS = mergeIconOptions(
  ADAM_CLINIC_APPOINTMENT_LUCIDE_ICONS,
  ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS,
);


