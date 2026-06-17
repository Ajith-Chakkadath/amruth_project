import type { ReactNode } from "react";
import {
  normalizeStaynexPropertyAmenityIcon,
  type StaynexPropertyAmenityIconKey,
} from "@/data/staynex-property-amenity-icon-options";

type Props = {
  name?: string;
  className?: string;
  size?: number;
  fallback?: StaynexPropertyAmenityIconKey;
};

const AMENITY_PATHS: Record<StaynexPropertyAmenityIconKey, ReactNode> = {
  pool: (
    <path
      d="M4 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  ),
  gym: (
    <>
      <path d="M6 10h12M8 7v6M16 7v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 10h2M18 10h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  cinema: (
    <>
      <rect x="4" y="7" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 10l4 2-4 2V10z" fill="currentColor" />
    </>
  ),
  wine: (
    <>
      <path d="M9 4h6l-1 7a3 3 0 0 1-4 0L9 4z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 11v7M9 18h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  smart: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  spa: (
    <>
      <path
        d="M12 4c2 3 4 4 4 7a4 4 0 0 1-8 0c0-3 2-4 4-7z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M8 18h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
};

export default function StaynexPropertyAmenityIcon({
  name,
  className,
  size = 18,
  fallback = "star",
}: Props) {
  const iconKey = normalizeStaynexPropertyAmenityIcon(name, fallback);

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      {AMENITY_PATHS[iconKey]}
    </svg>
  );
}

export type { StaynexPropertyAmenityIconKey };
