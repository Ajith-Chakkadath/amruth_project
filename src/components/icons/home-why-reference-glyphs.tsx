import type { ReactNode } from "react";

/** Reference glyphs for home “Why Adam Clinic” (site + admin picker preview). */
export const HOME_WHY_REFERENCE_GLYPHS: Record<string, ReactNode> = {
  certifiedExperts: (
    <>
      <path
        d="M12.00 2.50 L13.88 5.00 L16.75 3.77 L17.13 6.87 L20.23 7.25 L19.00 10.12 L21.50 12.00 L19.00 13.88 L20.23 16.75 L17.13 17.13 L16.75 20.23 L13.88 19.00 L12.00 21.50 L10.12 19.00 L7.25 20.23 L6.87 17.13 L3.77 16.75 L5.00 13.88 L2.50 12.00 L5.00 10.12 L3.77 7.25 L6.87 6.87 L7.25 3.77 L10.12 5.00 Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.35 12.1 11.1 14.15 15.05 9.55"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  availability: (
    <>
      <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.85" />
      <path
        d="M12 6.75V12"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <path
        d="M12 12 15.1 14.35"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </>
  ),
  modernTech: (
    <>
      <path d="M4 19.25h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M10.25 19.25V13.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M10.25 13.75Q14 9.25 18.75 11.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M18.75 11.5V7.25" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M18.75 7.25 20.75 5.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16.25 11.5h4.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M17.5 11.5v2.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  safeEnvironment: (
    <>
      <path
        d="M12 3.25 6.25 6.35v4.55c0 3.95 2.65 7.45 5.75 8.85 3.1-1.4 5.75-4.9 5.75-8.85V6.35L12 3.25z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12 9.75v4.5M9.75 12h4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </>
  ),
};

export function getHomeWhyReferenceGlyph(name: string): ReactNode | undefined {
  if (name === "microscope") return HOME_WHY_REFERENCE_GLYPHS.modernTech;
  return HOME_WHY_REFERENCE_GLYPHS[name];
}

export const HOME_WHY_REFERENCE_ICON_KEYS = Object.keys(
  HOME_WHY_REFERENCE_GLYPHS,
) as (keyof typeof HOME_WHY_REFERENCE_GLYPHS)[];
