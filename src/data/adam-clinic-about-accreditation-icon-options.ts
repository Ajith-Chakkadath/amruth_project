import { ADAM_CLINIC_ABOUT_MISSION_ICON_OPTIONS } from "@/data/adam-clinic-about-mission-icon-options";

/** Accreditation-specific icons (shown first in admin picker). */
export const ADAM_CLINIC_ABOUT_ACCREDITATION_REFERENCE_ICONS = [
  { key: "medal", label: "Medal with star & ribbon (JCI)" },
  { key: "starBadge", label: "8-point star badge (Patient Safety)" },
  { key: "isoBadge", label: "ISO seal with checkmark" },
  { key: "shieldCross", label: "Shield with medical cross (WHO)" },
  { key: "certifiedExperts", label: "Verified seal (same as ISO)" },
  { key: "safeEnvironment", label: "Shield with plus (same as WHO)" },
  { key: "award", label: "Award / trophy" },
  { key: "badgeCheck", label: "Badge check" },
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

/** Full icon library for About accreditations (admin picker + site). */
export const ADAM_CLINIC_ABOUT_ACCREDITATION_ICON_OPTIONS = mergeIconOptions(
  ADAM_CLINIC_ABOUT_ACCREDITATION_REFERENCE_ICONS,
  ADAM_CLINIC_ABOUT_MISSION_ICON_OPTIONS,
);


