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

export function ClientsTrustedBySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicClientsTrustedByDefaults.title,
      logos:
        ((section.data.logos as typeof adamClinicClientsTrustedByDefaults.logos) ?? []).length > 0
          ? (section.data.logos as typeof adamClinicClientsTrustedByDefaults.logos)
          : adamClinicClientsTrustedByDefaults.logos,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, setValue, watch, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "logos" });
  const watchedLogos = watch("logos");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <label>
        Section title
        <input {...register("title", { required: true })} />
      </label>

      <h4>Partner logos (circular)</h4>
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="admin-field-group"
          style={{ marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #eef2f6" }}
        >
          <ImageUploadField
            label={`Logo ${index + 1}`}
            value={(watchedLogos?.[index]?.src as string) ?? ""}
            onChange={(value) => setValue(`logos.${index}.src`, value, { shouldDirty: true })}
            folder={`sections/${section.type}`}
            placeholder="Upload partner logo"
          />
          <input type="hidden" {...register(`logos.${index}.src` as const)} />
          <label>
            Alt text
            <input {...register(`logos.${index}.alt` as const)} placeholder="Partner name" />
          </label>
          <button type="button" onClick={() => remove(index)}>
            Remove logo
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ src: "", alt: "Partner institution" })}
        style={{ marginBottom: 16 }}
      >
        Add logo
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

