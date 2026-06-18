/** Social platforms for contact page follow links. */
export const STAYNEX_SOCIAL_ICON_OPTIONS = [
  { key: "facebook", label: "Facebook" },
  { key: "twitter", label: "Twitter" },
  { key: "instagram", label: "Instagram" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "youtube", label: "YouTube" },
] as const;

export type StaynexSocialIconKey = (typeof STAYNEX_SOCIAL_ICON_OPTIONS)[number]["key"];

const VALID_KEYS = new Set<string>(STAYNEX_SOCIAL_ICON_OPTIONS.map((option) => option.key));

const LEGACY_ALIASES: Record<string, StaynexSocialIconKey> = {
  x: "twitter",
  fb: "facebook",
  ig: "instagram",
  linkedin: "linkedin",
  youtube: "youtube",
};

export function normalizeStaynexSocialIcon(
  platform: string | undefined,
  fallback: StaynexSocialIconKey = "facebook",
): StaynexSocialIconKey {
  const key = String(platform ?? "")
    .trim()
    .toLowerCase();
  if (LEGACY_ALIASES[key]) {
    return LEGACY_ALIASES[key];
  }
  if (VALID_KEYS.has(key)) {
    return key as StaynexSocialIconKey;
  }
  return fallback;
}
