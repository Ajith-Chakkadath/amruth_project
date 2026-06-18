"use client";

import TheaHomeIconPicker from "@/components/admin/TheaHomeIconPicker";
import StaynexSocialIcon from "@/components/icons/StaynexSocialIcon";
import {
  STAYNEX_SOCIAL_ICON_OPTIONS,
  normalizeStaynexSocialIcon,
  type StaynexSocialIconKey,
} from "@/data/staynex-social-icon-options";

type Props = {
  value: unknown;
  onChange: (value: string) => void;
  fallbackKey?: StaynexSocialIconKey;
};

export default function ContactSocialIconPicker({
  value,
  onChange,
  fallbackKey = "facebook",
}: Props) {
  const normalized = normalizeStaynexSocialIcon(String(value ?? ""), fallbackKey);

  return (
    <label>
      <span className="admin-field-label">Platform icon</span>
      <TheaHomeIconPicker
        value={normalized}
        onChange={(next) => onChange(normalizeStaynexSocialIcon(next, fallbackKey))}
        options={STAYNEX_SOCIAL_ICON_OPTIONS}
        fallbackKey={fallbackKey}
        renderIcon={(name, className) => (
          <StaynexSocialIcon platform={name} className={className} size={20} />
        )}
      />
    </label>
  );
}
