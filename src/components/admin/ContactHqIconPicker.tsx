"use client";

import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";
import { ADAM_CLINIC_HERO_FEATURE_ICON_OPTIONS } from "@/data/adam-clinic-hero-feature-icon-options";

type Props = {
  value: unknown;
  onChange: (value: string) => void;
};

export default function ContactHqIconPicker({ value, onChange }: Props) {
  return (
    <label>
      <span className="admin-field-label">Icon</span>
      <AdamClinicHomeIconPicker
        value={value}
        onChange={onChange}
        options={ADAM_CLINIC_HERO_FEATURE_ICON_OPTIONS}
        fallbackKey="location"
        renderIcon={(name, className) => <HeroFeatureIcon name={name} className={className} />}
      />
    </label>
  );
}


