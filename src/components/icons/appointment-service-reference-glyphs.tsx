import type { ReactNode } from "react";
import { getServicesCatalogReferenceGlyph } from "@/components/icons/services-catalog-reference-glyphs";

const STETHOSCOPE = getServicesCatalogReferenceGlyph("stethoscope");

const DENTAL_TOOTH = (
  <>
    <path
      d="M12 4.75c2.2 0 4 1.55 4.15 3.8.12 1.75-.35 3.55-1.35 5.45-.65 1.15-1.25 2.15-2.25 2.15-1 0-1.6-1-2.25-2.15-1-1.9-1.47-3.7-1.35-5.45C9.25 6.3 10.8 4.75 12 4.75z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path d="M9.25 7.5h5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9.75 9.5h4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path
      d="M9.5 13.25v4c0 .85.55 1.5 1.25 1.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M14.5 13.25v4c0 .85-.55 1.5-1.25 1.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </>
);

const DUMBBELL = (
  <>
    <rect
      x="3"
      y="10.5"
      width="4.75"
      height="4"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <rect
      x="16.25"
      y="10.5"
      width="4.75"
      height="4"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M7.75 12.5h8.5"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
    />
  </>
);

const SYRINGE_VIAL = (
  <>
    <rect
      x="3.25"
      y="9.75"
      width="2.5"
      height="7.75"
      rx="0.6"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M3.6 7.75v2.25M5.4 7.75v2.25"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M4.5 17.5v1.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M16.75 7.5v1.75"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <rect
      x="15.25"
      y="9.25"
      width="3.75"
      height="7.25"
      rx="0.85"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M15.75 9.25h2.75"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </>
);

/** Reference glyphs for appointment service cards (site + admin preview). */
export const APPOINTMENT_SERVICE_REFERENCE_GLYPHS: Record<string, ReactNode> = {
  consultation: STETHOSCOPE,
  stethoscope: STETHOSCOPE,
  general: STETHOSCOPE,
  dental: DENTAL_TOOTH,
  physio: DUMBBELL,
  rehabilitation: DUMBBELL,
  vaccine: SYRINGE_VIAL,
  vaccination: SYRINGE_VIAL,
};

export function getAppointmentServiceGlyph(name: string): ReactNode | undefined {
  const key = name.trim().toLowerCase();
  return APPOINTMENT_SERVICE_REFERENCE_GLYPHS[key];
}
