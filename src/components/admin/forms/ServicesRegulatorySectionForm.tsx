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

export function ServicesRegulatorySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicServicesRegulatoryDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicServicesRegulatoryDefaults.description,
      tableTitle:
        (section.data.tableTitle as string) ?? adamClinicServicesRegulatoryDefaults.tableTitle,
      certifications:
        ((section.data.certifications as typeof adamClinicServicesRegulatoryDefaults.certifications) ??
          []).length > 0
          ? (section.data.certifications as typeof adamClinicServicesRegulatoryDefaults.certifications)
          : adamClinicServicesRegulatoryDefaults.certifications,
      standards:
        ((section.data.standards as typeof adamClinicServicesRegulatoryDefaults.standards) ?? [])
          .length > 0
          ? (section.data.standards as typeof adamClinicServicesRegulatoryDefaults.standards)
          : adamClinicServicesRegulatoryDefaults.standards,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields: certFields, append: appendCert, remove: removeCert } = useFieldArray({
    control,
    name: "certifications",
  });
  const { fields: standardFields, append: appendStandard, remove: removeStandard } = useFieldArray({
    control,
    name: "standards",
  });

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <label>
        Title
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>
      <label>
        Table title
        <input {...register("tableTitle", { required: true })} />
      </label>

      <h4>Certifications</h4>
      {certFields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <label>
            Title
            <input {...register(`certifications.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Subtitle
            <input {...register(`certifications.${index}.subtitle` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => removeCert(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => appendCert({ title: "", subtitle: "" })}
        style={{ marginBottom: 16 }}
      >
        Add certification
      </button>

      <h4>Equipment standards</h4>
      {standardFields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <label>
            Device category
            <input
              {...register(`standards.${index}.deviceCategory` as const, { required: true })}
            />
          </label>
          <label>
            Standard
            <input {...register(`standards.${index}.standard` as const, { required: true })} />
          </label>
          <label>
            Status
            <input {...register(`standards.${index}.status` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => removeStandard(index)}>
            Remove row
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          appendStandard({ deviceCategory: "", standard: "", status: "VERIFIED" })
        }
        style={{ marginBottom: 16 }}
      >
        Add standard row
      </button>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}

