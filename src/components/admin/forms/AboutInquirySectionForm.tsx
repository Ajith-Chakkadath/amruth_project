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

export function AboutInquirySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo((): AboutInquiryFormValues => {
    const mapData = section.data.map as AboutInquiryFormValues["map"] | undefined;
    const formFieldsData = section.data.formFields as Record<string, string> | undefined;
    return {
      title: (section.data.title as string) ?? adamClinicAboutInquiryDefaults.title,
      description: (section.data.description as string) ?? adamClinicAboutInquiryDefaults.description,
      submitLabel: (section.data.submitLabel as string) ?? adamClinicAboutInquiryDefaults.submitLabel,
      contactCardTitle:
        (section.data.contactCardTitle as string) ?? adamClinicAboutInquiryDefaults.contactCardTitle,
      requestOptions:
        ((section.data.requestOptions as string[]) ?? []).length > 0
          ? (section.data.requestOptions as string[]).map((value) => ({ value }))
          : adamClinicAboutInquiryDefaults.requestOptions.map((value) => ({ value })),
      contacts:
        ((section.data.contacts as InquiryContact[]) ?? []).length > 0
          ? (section.data.contacts as InquiryContact[])
          : adamClinicAboutInquiryDefaults.contacts.map((c) => ({ ...c })),
      map: {
        ...adamClinicAboutInquiryDefaults.map,
        ...mapData,
      },
      formFields: {
        ...adamClinicAboutInquiryDefaults.formFields,
        ...formFieldsData,
      },
    };
  }, [section.data]);

  const { register, setValue, watch, control, handleSubmit, formState: { isSubmitting } } =
    useForm<AboutInquiryFormValues>({ defaultValues });
  const { fields: contactFields } = useFieldArray({
    control,
    name: "contacts",
  });
  const { fields: optionFields, append: appendOption, remove: removeOption } = useFieldArray({
    control,
    name: "requestOptions",
  });
  const mapImage = watch("map.mapImage");

  function handleValid(values: AboutInquiryFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      submitLabel: values.submitLabel,
      contactCardTitle: values.contactCardTitle,
      requestOptions: values.requestOptions
        .map((option) => option.value.trim())
        .filter(Boolean),
      contacts: values.contacts,
      map: values.map,
      formFields: values.formFields,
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
        Description
        <textarea rows={2} {...register("description", { required: true })} />
      </label>
      <label>
        Submit button label
        <input {...register("submitLabel", { required: true })} />
      </label>

      <h4>Form labels &amp; placeholders</h4>
      <label>
        Full name label
        <input {...register("formFields.fullNameLabel")} />
      </label>
      <label>
        Full name placeholder
        <input {...register("formFields.fullNamePlaceholder")} />
      </label>
      <label>
        Email label
        <input {...register("formFields.emailLabel")} />
      </label>
      <label>
        Email placeholder
        <input {...register("formFields.emailPlaceholder")} />
      </label>
      <label>
        Facility label
        <input {...register("formFields.facilityLabel")} />
      </label>
      <label>
        Facility placeholder
        <input {...register("formFields.facilityPlaceholder")} />
      </label>
      <label>
        Department label
        <input {...register("formFields.departmentLabel")} />
      </label>
      <label>
        Department placeholder
        <input {...register("formFields.departmentPlaceholder")} />
      </label>
      <label>
        Request type label
        <input {...register("formFields.requestTypeLabel")} />
      </label>
      <label>
        Message label
        <input {...register("formFields.messageLabel")} />
      </label>
      <label>
        Message placeholder
        <textarea rows={2} {...register("formFields.messagePlaceholder")} />
      </label>
      <label>
        Success message
        <input {...register("formFields.successMessage")} />
      </label>
      <label>
        Error message
        <input {...register("formFields.errorMessage")} />
      </label>

      <h4>Request type options</h4>
      {optionFields.map((field, index) => (
        <div key={field.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input {...register(`requestOptions.${index}.value`, { required: true })} style={{ flex: 1 }} />
          <button type="button" onClick={() => removeOption(index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => appendOption({ value: "New option" })} style={{ marginBottom: 16 }}>
        Add request type
      </button>

      <h4>Direct contact card</h4>
      <label>
        Card title
        <input {...register("contactCardTitle", { required: true })} />
      </label>
      {contactFields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 16, padding: 12, border: "1px solid #e2e8f0" }}>
          <legend>Contact {index + 1}</legend>
          <label>
            Icon
            <select {...register(`contacts.${index}.icon`)}>
              {INQUIRY_CONTACT_ICONS.map((icon) => (
                <option key={icon.value} value={icon.value}>
                  {icon.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Label (uppercase)
            <input {...register(`contacts.${index}.label`, { required: true })} />
          </label>
          <label>
            Value
            <input {...register(`contacts.${index}.value`, { required: true })} />
          </label>
          <label>
            Note (optional, e.g. 24/7 support)
            <input {...register(`contacts.${index}.note`)} />
          </label>
        </fieldset>
      ))}

      <h4>Map card</h4>
      <input type="hidden" {...register("map.mapImage")} />
      <ImageUploadField
        label="Map image (optional)"
        value={mapImage ?? ""}
        onChange={(value) => setValue("map.mapImage", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
      />
      <label>
        Location title
        <input {...register("map.title", { required: true })} />
      </label>
      <label>
        Location subtitle
        <input {...register("map.subtitle", { required: true })} />
      </label>
      <label>
        Map link (Google Maps)
        <input {...register("map.linkHref")} placeholder="https://maps.google.com/..." />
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

