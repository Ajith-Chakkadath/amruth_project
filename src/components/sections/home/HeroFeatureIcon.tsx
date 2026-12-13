import type { ReactNode } from "react";
import EmergencyAsteriskIcon from "@/components/icons/EmergencyAsteriskIcon";
import { THEA_SERVICES_CAPABILITY_ICONS } from "@/data/staynex-services-icon-options";
import { THEA_INSTITUTION_ICON_OPTIONS } from "@/data/staynex-home-icon-options";
import { THEA_WHY_CHOOSE_ICON_OPTIONS } from "@/data/staynex-home-icon-options";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";
import HomeInstitutionIcon from "@/components/sections/home/HomeInstitutionIcon";
import HomeWhyChooseIcon from "@/components/sections/home/HomeWhyChooseIcon";

const SERVICE_ICON_KEYS = new Set(THEA_SERVICES_CAPABILITY_ICONS.map((o) => o.key));
const INSTITUTION_ICON_KEYS = new Set(THEA_INSTITUTION_ICON_OPTIONS.map((o) => o.key));
const WHY_CHOOSE_ICON_KEYS = new Set(THEA_WHY_CHOOSE_ICON_OPTIONS.map((o) => o.key));

const HERO_ICONS: Record<string, ReactNode> = {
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
    <>
      <path
        d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L13 14l4 1.5v3a2 2 0 0 1-2 1.8A14 14 0 0 1 4.7 8.5 2 2 0 0 1 6.5 4z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </>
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

export default function HeroFeatureIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  if (name === "emergency") {
    return <EmergencyAsteriskIcon className={className} size={22} />;
  }

  if (SERVICE_ICON_KEYS.has(name as (typeof THEA_SERVICES_CAPABILITY_ICONS)[number]["key"])) {
    return <ServicesCapabilityIcon name={name} className={className} />;
  }
  if (INSTITUTION_ICON_KEYS.has(name as (typeof THEA_INSTITUTION_ICON_OPTIONS)[number]["key"])) {
    return <HomeInstitutionIcon name={name} className={className} />;
  }
  if (WHY_CHOOSE_ICON_KEYS.has(name as (typeof THEA_WHY_CHOOSE_ICON_OPTIONS)[number]["key"])) {
    return <HomeWhyChooseIcon name={name} className={className} />;
  }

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
      {HERO_ICONS[name] ?? HERO_ICONS.calendar}
    </svg>
  );
}
