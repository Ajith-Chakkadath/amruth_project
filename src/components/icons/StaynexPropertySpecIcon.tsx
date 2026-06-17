import { Bath, Bed, Building2, Car, Home, MapPin, Ruler, Triangle } from "lucide-react";
import {
  normalizeStaynexPropertySpecIcon,
  type StaynexPropertySpecIconKey,
} from "@/data/staynex-property-spec-icon-options";

type Props = {
  name: string;
  className?: string;
  size?: number;
  strokeWidth?: number;
  fallback?: StaynexPropertySpecIconKey;
};

const ICONS = {
  mapPin: MapPin,
  bed: Bed,
  bath: Bath,
  ruler: Ruler,
  triangle: Triangle,
  car: Car,
  home: Home,
  building: Building2,
} as const;

export default function StaynexPropertySpecIcon({
  name,
  className,
  size = 14,
  strokeWidth = 1.75,
  fallback = "mapPin",
}: Props) {
  const iconKey = normalizeStaynexPropertySpecIcon(name, fallback);
  const Icon = ICONS[iconKey];
  const areaClass = iconKey === "triangle" ? " staynex-property-spec-icon--area" : "";

  return (
    <Icon
      className={`${className ?? ""}${areaClass}`.trim()}
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}

export type { StaynexPropertySpecIconKey };
