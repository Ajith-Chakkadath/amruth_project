"use client";

import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import StaynexContactIcon from "@/components/icons/StaynexContactIcon";
import {
  STAYNEX_CONTACT_ICON_OPTIONS,
  normalizeStaynexContactIcon,
} from "@/data/staynex-contact-icon-options";

type Props = {
  value: unknown;
  onChange: (value: string) => void;
};

export default function ContactHqIconPicker({ value, onChange }: Props) {
  const normalized = normalizeStaynexContactIcon(String(value ?? ""));

  return (
    <label>
      <span className="admin-field-label">Icon</span>
      <StaynexHomeIconPicker
        value={normalized}
        onChange={(next) => onChange(normalizeStaynexContactIcon(next))}
        options={STAYNEX_CONTACT_ICON_OPTIONS}
        fallbackKey="location"
        renderIcon={(name, className) => (
          <StaynexContactIcon name={name} className={className} size={20} />
        )}
      />
    </label>
  );
}
