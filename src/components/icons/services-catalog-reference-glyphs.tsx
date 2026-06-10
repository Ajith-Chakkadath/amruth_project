import type { ReactNode } from "react";
import { getHomeWhyReferenceGlyph } from "@/components/icons/home-why-reference-glyphs";

/** Reference glyphs for services catalog cards (site + admin preview). */
export const SERVICES_CATALOG_REFERENCE_GLYPHS: Record<string, ReactNode> = {
  stethoscope: (
    <>
      <path
        d="M8.25 4.75a3.75 3.75 0 0 1 7.5 0V8.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M12 8.5v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path
        d="M8.25 17.25c0-2.35 1.7-4.25 3.75-4.25s3.75 1.9 3.75 4.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M15.75 15.25h3.25a1.75 1.75 0 0 1 0 3.5H14.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  pediatrics: (
    <>
      <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="9.75" cy="11.25" r="0.85" fill="currentColor" />
      <circle cx="14.25" cy="11.25" r="0.85" fill="currentColor" />
      <path
        d="M9.25 14.75c1.1 1.35 2.65 2 2.75 2s1.65-.65 2.75-2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12 6.25c.35-.85 1-.85 1.35 0"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </>
  ),
  heart: (
    <>
      <path
        d="M12 20.75s-6.25-4-6.25-8.5C5.75 9.15 7.85 7.25 10 7.25c1.35 0 2 .85 2 .85s.65-.85 2-.85c2.15 0 4.25 1.9 4.25 5 0 4.5-6.25 8.5-6.25 8.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.25 12.25h2.1l1.15-1.65 1.2 1.65h2.3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  microscope: getHomeWhyReferenceGlyph("modernTech"),
  scalpel: (
    <>
      <path
        d="M6.25 18.25 14.75 9.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14.75 9.75 17.25 7.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M16.5 7.5 18 9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  pharmacy: (
    <>
      <path
        d="M8.25 10.25h7.5v8.5H8.25z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M10.25 10.25V8.5a1.75 1.75 0 0 1 3.5 0v1.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12 13.25v3.75M10.5 15.125h3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </>
  ),
  rehab: (
    <>
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 8.25V12l2.65 1.85"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M16.1 8.35a7 7 0 0 0-2.35 8.15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M13.85 15.65 12.1 15.1 13.2 13.35"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  mentalHealth: (
    <>
      <path
        d="M15.25 9.75c0-2.65-2.15-4.75-4.75-4.75S5.75 7.1 5.75 9.75c0 2.1 1.35 3.65 2.75 4.75V18h4.75v-3.5c1.4-1.1 2.75-2.65 2.75-4.75z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11.25 6.25h1.5v2.25h-1.5z M11 5.25h2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
};

export function getServicesCatalogReferenceGlyph(name: string): ReactNode | undefined {
  return SERVICES_CATALOG_REFERENCE_GLYPHS[name];
}
