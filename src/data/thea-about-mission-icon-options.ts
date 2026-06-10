import { THEA_HOME_WHY_CHOOSE_ICON_OPTIONS } from "@/data/thea-home-why-icon-options";

/** Lucide-based icons tuned for About foundation cards (shown first in admin). */
export const THEA_ABOUT_MISSION_LUCIDE_ICONS = [
  { key: "heart", label: "Heart (Core Values)" },
  { key: "rocket", label: "Rocket (Mission)" },
  { key: "eye", label: "Eye (Vision)" },
  { key: "target", label: "Target / goal" },
  { key: "compass", label: "Compass" },
  { key: "lightbulb", label: "Lightbulb / ideas" },
  { key: "handHeart", label: "Caring hands" },
  { key: "users", label: "Team / community" },
  { key: "userCheck", label: "Patient care" },
  { key: "shield", label: "Shield" },
  { key: "shieldCheck", label: "Shield with check" },
  { key: "award", label: "Award" },
  { key: "medal", label: "Medal" },
  { key: "badgeCheck", label: "Verified badge" },
  { key: "star", label: "Star" },
  { key: "sparkles", label: "Excellence" },
  { key: "stethoscope", label: "Stethoscope" },
  { key: "activity", label: "Vitals / activity" },
  { key: "brain", label: "Neurology / mind" },
  { key: "pill", label: "Pharmacy / pill" },
  { key: "syringe", label: "Syringe" },
  { key: "ambulance", label: "Ambulance" },
  { key: "hospital", label: "Hospital" },
  { key: "building2", label: "Clinic building" },
  { key: "microscope", label: "Microscope" },
  { key: "clock", label: "Clock / hours" },
  { key: "calendar", label: "Calendar" },
  { key: "mapPin", label: "Location" },
  { key: "phone", label: "Phone" },
  { key: "mail", label: "Email" },
  { key: "leaf", label: "Wellness" },
  { key: "thumbsUp", label: "Thumbs up" },
  { key: "circleCheck", label: "Check circle" },
  { key: "values", label: "Core values (heart alias)" },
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

/** Curated icons for Staynex Core Principles cards (Mission + Vision). */
export const STAYNEX_PRINCIPLES_ICON_OPTIONS = [
  { key: "target", label: "Target (Mission)" },
  { key: "eye", label: "Eye (Vision)" },
  { key: "compass", label: "Compass" },
  { key: "lightbulb", label: "Lightbulb" },
  { key: "handHeart", label: "Caring hands" },
  { key: "award", label: "Award" },
  { key: "shieldCheck", label: "Shield with check" },
  { key: "sparkles", label: "Excellence" },
  { key: "circleCheck", label: "Check circle" },
] as const;

/** Full icon library for About → Our Foundation cards (admin picker + site). */
export const THEA_ABOUT_MISSION_ICON_OPTIONS = mergeIconOptions(
  STAYNEX_PRINCIPLES_ICON_OPTIONS,
  THEA_ABOUT_MISSION_LUCIDE_ICONS,
  THEA_HOME_WHY_CHOOSE_ICON_OPTIONS,
);
