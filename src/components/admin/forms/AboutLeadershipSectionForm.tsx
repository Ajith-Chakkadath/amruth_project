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

export function AboutLeadershipSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicAboutLeadershipDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicAboutLeadershipDefaults.description,
      viewAllLabel:
        (section.data.viewAllLabel as string) ?? adamClinicAboutLeadershipDefaults.viewAllLabel,
      viewAllHref:
        (section.data.viewAllHref as string) ?? adamClinicAboutLeadershipDefaults.viewAllHref,
      members:
        ((section.data.members as LeaderMember[]) ?? []).length > 0
          ? (section.data.members as LeaderMember[]).map((m) => ({
              name: m.name,
              role: m.role,
              bio: m.bio ?? "",
              image: m.image ?? "",
              accent: m.accent ?? "teal",
            }))
          : adamClinicAboutLeadershipDefaults.members,
    }),
    [section.data],
  );

  const { register, setValue, watch, control, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields } = useFieldArray({ control, name: "members" });
  const memberImages = watch("members");

  function handleValid(values: typeof defaultValues) {
    onSave({
      title: values.title,
      description: values.description,
      viewAllLabel: values.viewAllLabel,
      viewAllHref: values.viewAllHref,
      members: values.members.map((m) => ({
        name: m.name,
        role: m.role,
        bio: m.bio?.trim() || "",
        image: m.image?.trim() || "",
        accent: m.accent?.trim() || "teal",
      })),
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
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Subtitle
        <textarea rows={2} {...register("description", { required: true })} />
      </label>
      <label>
        View all link label
        <input {...register("viewAllLabel", { required: true })} placeholder="View All Doctors" />
      </label>
      <label>
        View all link URL
        <input {...register("viewAllHref", { required: true })} placeholder="/about" />
      </label>

      {fields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 20, padding: 12, border: "1px solid #e2e8f0" }}>
          <legend>Team member {index + 1}</legend>
          <input type="hidden" {...register(`members.${index}.image`)} />
          <ImageUploadField
            label="Portrait photo (optional)"
            value={memberImages[index]?.image ?? ""}
            onChange={(value) => setValue(`members.${index}.image`, value, { shouldDirty: true })}
            folder={`sections/${section.type}`}
          />
          <label>
            Placeholder color (when no photo)
            <select {...register(`members.${index}.accent`)}>
              {TEAM_ACCENTS.map((accent) => (
                <option key={accent} value={accent}>
                  {accent}
                </option>
              ))}
            </select>
          </label>
          <label>
            Name
            <input {...register(`members.${index}.name`, { required: true })} />
          </label>
          <label>
            Role / specialty
            <input {...register(`members.${index}.role`, { required: true })} />
          </label>
        </fieldset>
      ))}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}

