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

export function ServicesFooterSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      brand: (section.data.brand as string) ?? adamClinicServicesFooterDefaults.brand,
      description:
        (section.data.description as string) ?? adamClinicServicesFooterDefaults.description,
      solutionsTitle:
        (section.data.solutionsTitle as string) ?? adamClinicServicesFooterDefaults.solutionsTitle,
      solutionLinks:
        ((section.data.solutionLinks as FooterLink[]) ?? []).length > 0
          ? (section.data.solutionLinks as FooterLink[])
          : adamClinicServicesFooterDefaults.solutionLinks,
      contactTitle:
        (section.data.contactTitle as string) ?? adamClinicServicesFooterDefaults.contactTitle,
      phone: (section.data.phone as string) ?? adamClinicServicesFooterDefaults.phone,
      email: (section.data.email as string) ?? adamClinicServicesFooterDefaults.email,
      location: (section.data.location as string) ?? adamClinicServicesFooterDefaults.location,
      newsletterTitle:
        (section.data.newsletterTitle as string) ?? adamClinicServicesFooterDefaults.newsletterTitle,
      emailPlaceholder:
        (section.data.emailPlaceholder as string) ??
        adamClinicServicesFooterDefaults.emailPlaceholder,
      subscribeLabel:
        (section.data.subscribeLabel as string) ?? adamClinicServicesFooterDefaults.subscribeLabel,
      copyright: (section.data.copyright as string) ?? adamClinicServicesFooterDefaults.copyright,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "solutionLinks" });

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Brand name
        <input {...register("brand", { required: true })} />
      </label>
      <label>
        Brand description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>

      <label>
        Solutions column title
        <input {...register("solutionsTitle", { required: true })} />
      </label>
      <h4>Solution links</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
          <input
            {...register(`solutionLinks.${index}.label`, { required: true })}
            placeholder="Label"
          />
          <input
            {...register(`solutionLinks.${index}.href`, { required: true })}
            placeholder="/products"
            style={{ flex: 1, minWidth: 140 }}
          />
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ label: "New link", href: "/products" })}
        style={{ marginBottom: 16 }}
      >
        Add solution link
      </button>

      <label>
        Contact column title
        <input {...register("contactTitle", { required: true })} />
      </label>
      <label>
        Phone
        <input {...register("phone", { required: true })} />
      </label>
      <label>
        Email
        <input {...register("email", { required: true })} />
      </label>
      <label>
        Location
        <input {...register("location", { required: true })} />
      </label>

      <label>
        Newsletter column title
        <input {...register("newsletterTitle", { required: true })} />
      </label>
      <label>
        Email placeholder
        <input {...register("emailPlaceholder")} />
      </label>
      <label>
        Subscribe button label
        <input {...register("subscribeLabel")} />
      </label>

      <label>
        Copyright line
        <textarea rows={2} {...register("copyright", { required: true })} />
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

