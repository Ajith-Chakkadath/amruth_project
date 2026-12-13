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

export function ClientsComplianceSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicClientsComplianceDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicClientsComplianceDefaults.description,
      approvalBadges:
        ((section.data.approvalBadges as typeof adamClinicClientsComplianceDefaults.approvalBadges) ??
          []).length > 0
          ? (section.data.approvalBadges as typeof adamClinicClientsComplianceDefaults.approvalBadges)
          : adamClinicClientsComplianceDefaults.approvalBadges,
      certifications:
        ((section.data.certifications as typeof adamClinicClientsComplianceDefaults.certifications) ??
          []).length > 0
          ? (section.data.certifications as typeof adamClinicClientsComplianceDefaults.certifications)
          : adamClinicClientsComplianceDefaults.certifications,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields: badgeFields, append: appendBadge, remove: removeBadge } = useFieldArray({
    control,
    name: "approvalBadges",
  });
  const { fields: certFields, append: appendCert, remove: removeCert } = useFieldArray({
    control,
    name: "certifications",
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
        <textarea rows={4} {...register("description", { required: true })} />
      </label>

      <h4>Approval badges</h4>
      {badgeFields.map((field, index) => (
        <div key={field.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input
            {...register(`approvalBadges.${index}.label`, { required: true })}
            style={{ flex: 1 }}
          />
          <button type="button" onClick={() => removeBadge(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => appendBadge({ label: "NEW BADGE" })}
        style={{ marginBottom: 16 }}
      >
        Add approval badge
      </button>

      <h4>Certification icons</h4>
      {certFields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <label>
            Icon
            <select {...register(`certifications.${index}.icon` as const)}>
              {ADAM_CLINIC_CLIENTS_COMPLIANCE_ICONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Label
            <input {...register(`certifications.${index}.label` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => removeCert(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => appendCert({ icon: "gavel", label: "NEW CERT" })}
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

