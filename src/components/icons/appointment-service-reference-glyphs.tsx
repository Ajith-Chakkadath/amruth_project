import type { ReactNode } from "react";
import { getServicesCatalogReferenceGlyph } from "@/components/icons/services-catalog-reference-glyphs";

const STETHOSCOPE = getServicesCatalogReferenceGlyph("stethoscope");

/** Reference glyphs for appointment service cards (site + admin preview). */
export const APPOINTMENT_SERVICE_REFERENCE_GLYPHS: Record<string, ReactNode> = {
  consultation: STETHOSCOPE,
  stethoscope: STETHOSCOPE,
  general: STETHOSCOPE,
  dental: (
    <path
      d="M9.25 5.25c1.15-2.15 2.85-3.25 4.75-3.25s3.6 1.1 4.75 3.25c1.35 2.55 1.35 5.65-.85 9.35-1.65 2.55-3.65 4.65-5.85 1.15-1.05 2.35-1.55 3.5-1.55s2.35.5 3.5 1.55c-2.2 2.2-4.2 3.3-5.85 4.65-2.2 1.65-3.7 3.65-4.55 6.2-.85 2.55-.85 5.65.85 9.35z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  ),
  physio: (
    <>
      <rect
        x="4"
        y="10"
        width="3.5"
        height="5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        x="16.5"
        y="10"
        width="3.5"
        height="5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7.5 12.5h9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </>
  ),
  rehabilitation: (
    <>
      <rect x="4" y="10" width="3.5" height="5" rx="1" stroke="currentColor" strokeWidth="1.75" />
      <rect x="16.5" y="10" width="3.5" height="5" rx="1" stroke="currentColor" strokeWidth="1.75" />
      <path d="M7.5 12.5h9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  vaccine: (
    <>
      <rect
        x="5.5"
        y="8"
        width="3"
        height="9"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M6.5 6.5v2M8 16.5l5-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14.5 7.5v2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="13.5"
        y="9.5"
        width="4"
        height="8"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </>
  ),
  vaccination: (
    <>
      <rect x="5.5" y="8" width="3" height="9" rx="1" stroke="currentColor" strokeWidth="1.75" />
      <path d="M6.5 6.5v2M8 16.5l5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M14.5 7.5v2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <rect x="13.5" y="9.5" width="4" height="8" rx="1" stroke="currentColor" strokeWidth="1.75" />
    </>
  ),
};

export function getAppointmentServiceGlyph(name: string): ReactNode | undefined {
  const key = name.trim().toLowerCase();
  return APPOINTMENT_SERVICE_REFERENCE_GLYPHS[key];
}
