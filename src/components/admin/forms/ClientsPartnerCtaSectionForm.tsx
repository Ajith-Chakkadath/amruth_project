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

export function ClientsPartnerCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicClientsPartnerCtaDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicClientsPartnerCtaDefaults.description,
      primaryAction: {
        label:
          (section.data.primaryAction as { label?: string })?.label ??
          adamClinicClientsPartnerCtaDefaults.primaryAction.label,
        href:
          (section.data.primaryAction as { href?: string })?.href ??
          adamClinicClientsPartnerCtaDefaults.primaryAction.href,
      },
      secondaryAction: {
        label:
          (section.data.secondaryAction as { label?: string })?.label ??
          adamClinicClientsPartnerCtaDefaults.secondaryAction.label,
        href:
          (section.data.secondaryAction as { href?: string })?.href ??
          adamClinicClientsPartnerCtaDefaults.secondaryAction.href,
      },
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
        Title
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={4} {...register("description", { required: true })} />
      </label>
      <h4>Primary button</h4>
      <label>
        Label
        <input {...register("primaryAction.label", { required: true })} />
      </label>
      <label>
        Link
        <input {...register("primaryAction.href", { required: true })} placeholder="/contact" />
      </label>
      <h4>Secondary button</h4>
      <label>
        Label
        <input {...register("secondaryAction.label", { required: true })} />
      </label>
      <label>
        Link
        <input {...register("secondaryAction.href", { required: true })} placeholder="/contact" />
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

