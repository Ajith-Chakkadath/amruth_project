import type { ReactNode } from "react";
import AboutMissionIcon from "@/components/sections/about/AboutMissionIcon";
import { getServicesCatalogReferenceGlyph } from "@/components/icons/services-catalog-reference-glyphs";

const ICONS: Record<string, ReactNode> = {
  pill: (
    <rect
      x="7"
      y="4"
      width="10"
      height="16"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.5"
      transform="rotate(-35 12 12)"
    />
  ),
  medicalBag: (
    <>
      <rect x="6" y="9" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 9V7.2A3 3 0 0 1 15 7.2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12v4M10 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="5" width="12" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 5V4a3 3 0 0 1 6 0v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="13" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.5 14.5 16 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  microscope: (
    <>
      <path d="M4 19.25h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10.25 19.25V13.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M10.25 13.75Q14 9.25 18.75 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M18.75 11.5V7.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M18.75 7.25 20.75 5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16.25 11.5h4.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17.5 11.5v2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  robotArm: (
    <>
      <path d="M6 18V10l4-3 4 3v8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="10" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 10h4v3h-4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M18 13v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  syringe: (
    <>
      <path d="M8 16l8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 6l2-2M6 14l-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="15" y="9" width="4" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M17 7v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  ambulance: (
    <>
      <rect x="3" y="9" width="14" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M17 11h3v4h-3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 11v4M10 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  dental: (
    <>
      <path
        d="M8 8c0-2 1.5-3 4-3s4 1 4 3c0 3-1.5 5-4 7-2.5-2-4-4-4-7z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10 10h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  eyeCare: (
    <>
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  orthopedics: (
    <>
      <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 8h8M8 16h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  ultrasound: (
    <>
      <rect x="5" y="6" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 15c1.5-2 2.5-3 4-3s2.5 1 4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  thermometer: (
    <>
      <path d="M12 4v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  bandage: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" transform="rotate(45 12 12)" />
      <path d="M10 10h4v4h-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" transform="rotate(45 12 12)" />
    </>
  ),
  vaccine: (
    <>
      <rect x="14" y="8" width="4" height="9" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 16l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 18l2-2M14 6l2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 6v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  xray: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  bloodTest: (
    <>
      <path d="M5 20h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 4v8l-3 4h6l-3-4V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  wheelchair: (
    <>
      <circle cx="9" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 8v4h5l2 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9.5 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
};

export default function ServicesCapabilityIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const referenceGlyph = getServicesCatalogReferenceGlyph(name);
  const glyph = referenceGlyph ?? ICONS[name];

  if (glyph) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {glyph}
      </svg>
    );
  }

  return <AboutMissionIcon name={name} className={className} />;
}
