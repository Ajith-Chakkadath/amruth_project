"use client";

import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import StaynexPropertyAmenityIcon from "@/components/icons/StaynexPropertyAmenityIcon";
import {
  STAYNEX_PROPERTY_AMENITY_ICON_OPTIONS,
  normalizeStaynexPropertyAmenityIcon,
  type StaynexPropertyAmenityIconKey,
} from "@/data/staynex-property-amenity-icon-options";

type Props = {
  label?: string;
  value: unknown;
  onChange: (value: string) => void;
  fallbackKey?: StaynexPropertyAmenityIconKey;
};

export default function PropertyAmenityIconPicker({
  label = "Icon",
  value,
  onChange,
  fallbackKey = "star",
}: Props) {
  const normalized = normalizeStaynexPropertyAmenityIcon(String(value ?? ""), fallbackKey);

  return (
    <label>
      <span className="admin-field-label">{label}</span>
      <StaynexHomeIconPicker
        value={normalized}
        onChange={(next) =>
          onChange(normalizeStaynexPropertyAmenityIcon(next, fallbackKey))
        }
        options={STAYNEX_PROPERTY_AMENITY_ICON_OPTIONS}
        fallbackKey={fallbackKey}
        renderIcon={(name, className) => (
          <StaynexPropertyAmenityIcon name={name} className={className} size={20} />
        )}
      />
    </label>
  );
}
