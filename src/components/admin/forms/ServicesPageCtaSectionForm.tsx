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

export function ServicesPageCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      titleLines: resolveCtaTitle(section.data),
      description:
        (section.data.description as string) ?? adamClinicServicesPageCtaDefaults.description,
      primaryActionLabel:
        (section.data.primaryAction as { label?: string })?.label ??
        adamClinicServicesPageCtaDefaults.primaryAction.label,
      primaryActionHref:
        (section.data.primaryAction as { href?: string })?.href ??
        adamClinicServicesPageCtaDefaults.primaryAction.href,
      secondaryActionLabel:
        (section.data.secondaryAction as { label?: string })?.label ??
        adamClinicServicesPageCtaDefaults.secondaryAction.label,
      secondaryActionHref:
        (section.data.secondaryAction as { href?: string })?.href ??
        adamClinicServicesPageCtaDefaults.secondaryAction.href,
    }),
    [section.data],
  );

  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues });

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((values) => {
        const titleValue = values.titleLines.trim();
        onSave({
          title: titleValue.includes("\n")
            ? titleValue
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean)
            : titleValue,
          description: values.description,
          primaryAction: {
            label: values.primaryActionLabel,
            href: values.primaryActionHref,
          },
          secondaryAction: {
            label: values.secondaryActionLabel,
            href: values.secondaryActionHref,
          },
        });
      })}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <label>
        Heading
        <textarea rows={2} {...register("titleLines", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>
      <label>
        Primary button label
        <input {...register("primaryActionLabel", { required: true })} />
      </label>
      <label>
        Primary button link
        <input {...register("primaryActionHref", { required: true })} />
      </label>
      <label>
        Secondary button label
        <input {...register("secondaryActionLabel", { required: true })} />
      </label>
      <label>
        Secondary button link
        <input {...register("secondaryActionHref", { required: true })} />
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

