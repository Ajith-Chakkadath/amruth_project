import type { ReactNode } from "react";
import EmergencyAsteriskIcon from "@/components/icons/EmergencyAsteriskIcon";
import { getHomeWhyReferenceGlyph } from "@/components/icons/home-why-reference-glyphs";
import { ADAM_CLINIC_INSTITUTION_ICON_OPTIONS } from "@/data/adam-clinic-home-icon-options";
import { ADAM_CLINIC_SERVICES_CAPABILITY_ICONS } from "@/data/adam-clinic-services-icon-options";
import HomeInstitutionIcon from "@/components/sections/home/HomeInstitutionIcon";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";

const SERVICE_ICON_KEYS = new Set(ADAM_CLINIC_SERVICES_CAPABILITY_ICONS.map((o) => o.key));
const INSTITUTION_ICON_KEYS = new Set(ADAM_CLINIC_INSTITUTION_ICON_OPTIONS.map((o) => o.key));

const HERO_GLYPHS: Record<string, ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 10H21" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 3V7M16 3V7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <rect x="7" y="13" width="3" height="3" rx="0.5" fill="currentColor" />
    </>
  ),
  doctorSearch: (
    <>
      <circle cx="10" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M5 18C5 14.686 7.239 12 10 12C12.761 12 15 14.686 15 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="17" cy="17" r="3.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M19.5 19.5L21.5 21.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>
  ),
  phone: (
    <path
      d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L13 14l4 1.5v3a2 2 0 0 1-2 1.8A14 14 0 0 1 4.7 8.5 2 2 0 0 1 6.5 4z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  mail: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  ),
  location: (
    <>
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  star: (
    <path
      d="M12 3.5 14.2 8.4l5.3.8-3.8 3.7.9 5.3L12 15.8 7.4 18.2l.9-5.3-3.8-3.7 5.3-.8L12 3.5z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 18c0-2.5 1.8-4.5 4-4.5M13 18c0-2 1.3-3.5 3-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  shield: (
    <path
      d="M12 3 5 6v5c0 4.4 3 8.5 7 9.5 4-1 7-5.1 7-9.5V6l-7-3z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  telemedicine: (
    <>
      <rect x="3" y="7" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 10l6-3.5v11L15 14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
};

const ICONS: Record<string, ReactNode> = {
  licensedCompliant: (
    <>
      <path
        d="M12 3 5 6v5c0 4.4 3 8.5 7 9.5 4-1 7-5.1 7-9.5V6l-7-3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="11" r="2.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12.75 12.75 14.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  fullService: (
    <>
      <path
        d="M12 3 5 6v5c0 4.4 3 8.5 7 9.5 4-1 7-5.1 7-9.5V6l-7-3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 9v6M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  strategicLocation: (
    <>
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  highQuality: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7"
        fontWeight="700"
        fontFamily="Montserrat, Arial, sans-serif"
      >
        HQ
      </text>
    </>
  ),
  patientCentric: (
    <>
      <path
        d="M12 20s-6.5-4.2-6.5-8.2C5.5 9.2 7.6 7 10 7c1.4 0 2 1 2 1s.6-1 2-1c2.4 0 4.5 2.2 4.5 4.8C18.5 15.8 12 20 12 20z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 10v3M10.5 11.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  experiencedTeam: (
    <>
      <circle cx="9" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 18c0-2.5 1.8-4.5 4-4.5M13 18c0-2 1.3-3.5 3-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  affordableCare: (
    <>
      <path d="M6 7h12v10H6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 11h6M9 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 7h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  personalizedCare: (
    <>
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 19c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 6l1.5 1.5L20 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  emergencySupport: (
    <>
      <rect x="4" y="8" width="13" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M17 11h3v4h-3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 11v4M10 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="19" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  telemedicine: (
    <>
      <rect x="3" y="7" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 10l6-3.5v11L15 14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  familyCare: (
    <>
      <circle cx="8" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 18c0-2.2 1.8-4 4-4M16 18c0-2.2 1.8-4 4-4M9 18c0-1.5 1.3-2.5 3-2.5s3 1 3 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  wellnessFocus: (
    <>
      <path d="M12 4c3 4 5 6.5 5 9a5 5 0 1 1-10 0c0-2.5 2-5 5-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 13v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
};

export default function HomeWhyChooseIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  if (name === "emergency") {
    return <EmergencyAsteriskIcon className={className} size={20} />;
  }

  const referenceGlyph = getHomeWhyReferenceGlyph(name);
  if (referenceGlyph) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {referenceGlyph}
      </svg>
    );
  }

  if (SERVICE_ICON_KEYS.has(name as (typeof ADAM_CLINIC_SERVICES_CAPABILITY_ICONS)[number]["key"])) {
    return <ServicesCapabilityIcon name={name} className={className} />;
  }

  if (INSTITUTION_ICON_KEYS.has(name as (typeof ADAM_CLINIC_INSTITUTION_ICON_OPTIONS)[number]["key"])) {
    return <HomeInstitutionIcon name={name} className={className} />;
  }

  const glyph =
    ICONS[name] ?? HERO_GLYPHS[name] ?? getHomeWhyReferenceGlyph("certifiedExperts");

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {glyph}
    </svg>
  );
}




