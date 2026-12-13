"use client";

import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import StaynexPropertySpecIcon from "@/components/icons/StaynexPropertySpecIcon";
import {
  STAYNEX_PROPERTY_SPEC_ICON_OPTIONS,
  normalizeStaynexPropertySpecIcon,
  type StaynexPropertySpecIconKey,
} from "@/data/staynex-property-spec-icon-options";

type Props = {
  label: string;
  value: unknown;
  onChange: (value: string) => void;
  fallbackKey?: StaynexPropertySpecIconKey;
};

export default function PropertySpecIconPicker({
  label,
  value,
  onChange,
  fallbackKey = "mapPin",
}: Props) {
  const normalized = normalizeStaynexPropertySpecIcon(String(value ?? ""), fallbackKey);

  return (
    <label>
      <span className="admin-field-label">{label}</span>
      <StaynexHomeIconPicker
        value={normalized}
        onChange={(next) =>
          onChange(normalizeStaynexPropertySpecIcon(next, fallbackKey))
        }
        options={STAYNEX_PROPERTY_SPEC_ICON_OPTIONS}
        fallbackKey={fallbackKey}
        renderIcon={(name, className) => (
          <StaynexPropertySpecIcon name={name} className={className} size={20} />
        )}
      />
    </label>
  );
}
