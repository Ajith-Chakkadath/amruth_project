"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";
import { ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS } from "@/data/adam-clinic-services-catalog-icon-options";
import { ADAM_CLINIC_SERVICES_TILE_ICONS } from "@/data/adam-clinic-services-icon-options";
import {
  adamClinicServicesCapabilityCardsDefaults,
  adamClinicServicesPageHeroDefaults,
  adamClinicServicesProductCatalogDefaults,
  adamClinicServicesRegulatoryDefaults,
  adamClinicServicesSpecializedDefaults,
  adamClinicServicesFooterDefaults,
  adamClinicServicesPageCtaDefaults,
} from "@/data/adam-clinic-services-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

const ACCENT_OPTIONS = ["teal", "blue"] as const;
function SectionHeading({ section }: { section: SectionFormProps["section"] }) {
  return (
    <h3>
      {section.type}{" "}
      <span className="admin-muted" style={{ fontWeight: 400 }}>
        (order {section.order}, id {section.id})
      </span>
    </h3>
  );
}
















type FooterLink = { label: string; href: string };




function resolveCtaTitle(data: Record<string, unknown>) {
  const title = data.title;
  if (typeof title === "string") return title;
  if (Array.isArray(title)) return title.join("\n");
  return adamClinicServicesPageCtaDefaults.title;
}

export function ServicesPageHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      badge: (section.data.badge as string) ?? adamClinicServicesPageHeroDefaults.badge,
      title: (section.data.title as string) ?? adamClinicServicesPageHeroDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicServicesPageHeroDefaults.description,
    }),
    [section.data],
  );

  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues });

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <label>
        Badge
        <input {...register("badge", { required: true })} />
      </label>
      <label>
        Title
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>
      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}

