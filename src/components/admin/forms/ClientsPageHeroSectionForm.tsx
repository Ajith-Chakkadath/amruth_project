"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import {
  ADAM_CLINIC_CLIENTS_COMPLIANCE_ICONS,
  ADAM_CLINIC_CLIENTS_SECTOR_ICONS,
} from "@/data/adam-clinic-clients-icon-options";
import {
  adamClinicClientsComplianceDefaults,
  adamClinicClientsPageHeroDefaults,
  adamClinicClientsPartnerCtaDefaults,
  adamClinicClientsSectorsDefaults,
  adamClinicClientsTrustedByDefaults,
} from "@/data/adam-clinic-clients-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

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

export function ClientsPageHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      badge: (section.data.badge as string) ?? adamClinicClientsPageHeroDefaults.badge,
      titleLead: (section.data.titleLead as string) ?? adamClinicClientsPageHeroDefaults.titleLead,
      titleHighlight:
        (section.data.titleHighlight as string) ?? adamClinicClientsPageHeroDefaults.titleHighlight,
      titleAfter: (section.data.titleAfter as string) ?? adamClinicClientsPageHeroDefaults.titleAfter,
      description:
        (section.data.description as string) ?? adamClinicClientsPageHeroDefaults.description,
      backgroundImage:
        (section.data.backgroundImage as string) ?? adamClinicClientsPageHeroDefaults.backgroundImage,
      certifications:
        ((section.data.certifications as typeof adamClinicClientsPageHeroDefaults.certifications) ??
          []).length > 0
          ? (section.data.certifications as typeof adamClinicClientsPageHeroDefaults.certifications)
          : adamClinicClientsPageHeroDefaults.certifications,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, setValue, watch, formState: { isSubmitting } } =
    useForm({
      defaultValues,
    });
  const { fields, append, remove } = useFieldArray({ control, name: "certifications" });
  const backgroundImage = watch("backgroundImage");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <label>
        Badge / eyebrow
        <input {...register("badge", { required: true })} />
      </label>
      <label>
        Title line 1
        <input {...register("titleLead", { required: true })} />
      </label>
      <label>
        Title line 2 (accent color)
        <input {...register("titleHighlight", { required: true })} />
      </label>
      <label>
        Title line 3
        <input {...register("titleAfter", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>
      <ImageUploadField
        label="Background image"
        value={backgroundImage ?? ""}
        onChange={(value) => setValue("backgroundImage", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Upload hero background"
      />
      <input type="hidden" {...register("backgroundImage")} />
      <h4>Certification pills</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input
            {...register(`certifications.${index}.label`, { required: true })}
            placeholder="MOHAP Licensed"
            style={{ flex: 1 }}
          />
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ label: "New certification" })}
        style={{ marginBottom: 16 }}
      >
        Add certification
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

