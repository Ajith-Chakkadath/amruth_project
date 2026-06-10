"use client";

import TheaHomeIconPicker from "@/components/admin/TheaHomeIconPicker";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";
import { THEA_HERO_FEATURE_ICON_OPTIONS } from "@/data/thea-hero-feature-icon-options";

type Props = {
  value: unknown;
  onChange: (value: string) => void;
};

export default function ContactHqIconPicker({ value, onChange }: Props) {
  return (
    <label>
      <span className="admin-field-label">Icon</span>
      <TheaHomeIconPicker
        value={value}
        onChange={onChange}
        options={THEA_HERO_FEATURE_ICON_OPTIONS}
        fallbackKey="location"
        renderIcon={(name, className) => <HeroFeatureIcon name={name} className={className} />}
      />
    </label>
  );
}
