import type { ReactNode } from "react";
import { getHomeWhyReferenceGlyph } from "@/components/icons/home-why-reference-glyphs";

/** Reference glyphs for About accreditations (site + admin preview). */
export const ABOUT_ACCREDITATION_GLYPHS: Record<string, ReactNode> = {
  medal: (
    <>
      <circle cx="12" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 5.2 13.05 7.35 15.45 7.6 13.55 9.2 14.15 11.55 12 10.35 9.85 11.55 10.45 9.2 8.55 7.6 10.95 7.35 12 5.2z"
        fill="currentColor"
      />
      <path
        d="M9 13.35 7.35 18.75 12 16.35 16.65 18.75 15 13.35"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </>
  ),
  starBadge: (
    <>
      <path
        d="M12 3.25 14.55 8.1 19.35 8.55 15.7 11.75 16.75 16.45 12 14.1 7.25 16.45 8.3 11.75 4.65 8.55 9.45 8.1 12 3.25z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 8.1 13.02 10.85 16 10.85 13.5 12.7 14.25 15.65 12 14.05 9.75 15.65 10.5 12.7 8 10.85 10.98 10.85 12 8.1z"
        fill="currentColor"
      />
    </>
  ),
  isoBadge: getHomeWhyReferenceGlyph("certifiedExperts"),
  shieldCross: getHomeWhyReferenceGlyph("safeEnvironment"),
};

export function getAboutAccreditationGlyph(name: string): ReactNode | undefined {
  if (name === "isoBadge" || name === "certifiedExperts") {
    return ABOUT_ACCREDITATION_GLYPHS.isoBadge;
  }
  if (name === "shieldCross" || name === "safeEnvironment") {
    return ABOUT_ACCREDITATION_GLYPHS.shieldCross;
  }
  return ABOUT_ACCREDITATION_GLYPHS[name];
}
