"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import AboutAccreditationIcon from "@/components/sections/about/AboutAccreditationIcon";
import AboutMissionIcon from "@/components/sections/about/AboutMissionIcon";
import { ADAM_CLINIC_ABOUT_ACCREDITATION_ICON_OPTIONS } from "@/data/adam-clinic-about-accreditation-icon-options";
import { ADAM_CLINIC_ABOUT_MISSION_ICON_OPTIONS } from "@/data/adam-clinic-about-mission-icon-options";
import {
  adamClinicAboutHeroDefaults,
  adamClinicAboutFooterDefaults,
  adamClinicAboutInquiryDefaults,
  adamClinicAboutLeadershipDefaults,
  adamClinicAboutMissionDefaults,
  adamClinicAboutRegulatoryDefaults,
} from "@/data/adam-clinic-about-sections";

const TEAM_ACCENTS = ["teal", "slate", "blue", "steel"] as const;

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

const REGULATORY_ICONS = [
  { value: "shield", label: "Shield with checkmark (MOHAP Licensed)" },
  { value: "clipboard", label: "Clipboard with checkmark (Cold Chain)" },
] as const;
const HIGHLIGHT_ACCENTS = ["teal", "blue"] as const;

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




type MissionCard = {
  icon: string;
  title: string;
  description?: string;
  bullets?: string[];
};




type LeaderMember = { name: string; role: string; bio: string; image?: string; accent?: string };




type AccreditationItem = { icon: string; label: string };




const INQUIRY_CONTACT_ICONS = [
  { value: "phone", label: "Phone" },
  { value: "mail", label: "Email" },
  { value: "clock", label: "Hours" },
] as const;

type InquiryContact = {
  icon: "phone" | "mail" | "clock";
  label: string;
  value: string;
  note?: string;
};

type RequestOptionField = { value: string };

type AboutInquiryFormValues = {
  title: string;
  description: string;
  submitLabel: string;
  contactCardTitle: string;
  requestOptions: RequestOptionField[];
  contacts: InquiryContact[];
  map: {
    title: string;
    subtitle: string;
    mapImage?: string;
    linkHref?: string;
  };
  formFields: Record<string, string>;
};




type FooterLink = { label: string; href: string };

export function AboutRegulatorySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicAboutRegulatoryDefaults.title,
      accreditations:
        ((section.data.accreditations as AccreditationItem[]) ?? []).length > 0
          ? (section.data.accreditations as AccreditationItem[])
          : adamClinicAboutRegulatoryDefaults.accreditations,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({
      defaultValues,
    });
  const { fields, append, remove } = useFieldArray({ control, name: "accreditations" });
  const accreditations = watch("accreditations");

  function handleValid(values: typeof defaultValues) {
    onSave({
      title: values.title,
      accreditations: values.accreditations,
    });
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="Accreditations & Recognitions" />
      </label>

      <h4>Accreditation badges</h4>
      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        Defaults: medal (JCI), star badge (Patient Safety), ISO seal, shield with cross (WHO).
        Search the picker for 100+ icons — previews match the live about page.
      </p>
      {fields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 16, padding: 12, border: "1px solid #e2e8f0" }}>
          <legend>Badge {index + 1}</legend>
          <input type="hidden" {...register(`accreditations.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={accreditations?.[index]?.icon}
              onChange={(icon) =>
                setValue(`accreditations.${index}.icon`, icon, { shouldDirty: true })
              }
              options={ADAM_CLINIC_ABOUT_ACCREDITATION_ICON_OPTIONS}
              fallbackKey="medal"
              renderIcon={(name, className) => (
                <AboutAccreditationIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Label
            <input {...register(`accreditations.${index}.label`, { required: true })} />
          </label>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove badge
            </button>
          ) : null}
        </fieldset>
      ))}
      <button
        type="button"
        onClick={() => append({ icon: "medal", label: "" })}
        style={{ marginBottom: 16 }}
      >
        Add accreditation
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

