import type { ReactNode } from "react";

/** Reference glyphs for the StayNex “Why” section (site + admin picker preview). */
export const HOME_WHY_REFERENCE_GLYPHS: Record<string, ReactNode> = {
  expertVerification: (
    <>
      <path
        d="M12 2.9 13.75 5.2 16.45 4.08 16.82 6.95 19.9 7.58 18.62 10.3 21.1 12 18.62 13.7 19.9 16.42 16.82 17.05 16.45 19.92 13.75 18.8 12 21.1 10.25 18.8 7.55 19.92 7.18 17.05 4.1 16.42 5.38 13.7 2.9 12 5.38 10.3 4.1 7.58 7.18 6.95 7.55 4.08 10.25 5.2Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="m8.75 12.1 2.2 2.2 4.55-5"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  globalReach: (
    <>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.55" />
      <path
        d="M4 12h16M12 3.6c2.15 2.25 3.25 5.05 3.25 8.4S14.15 18.15 12 20.4C9.85 18.15 8.75 15.35 8.75 12S9.85 5.85 12 3.6Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  exclusiveAccess: (
    <>
      <rect
        x="5.25"
        y="10.1"
        width="13.5"
        height="9.15"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <path
        d="M8.25 10.1V7.75a3.75 3.75 0 0 1 7.5 0v2.35"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M12 13.75v2.45"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </>
  ),
  conciergeService: (
    <>
      <path
        d="M4.25 17.75h15.5"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M6.15 16.9c.35-4.1 3-7.1 5.85-7.1s5.5 3 5.85 7.1"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 7.35V5.5" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
      <path
        d="M9.95 5.5h4.1"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M5.75 20.05h12.5"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </>
  ),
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
