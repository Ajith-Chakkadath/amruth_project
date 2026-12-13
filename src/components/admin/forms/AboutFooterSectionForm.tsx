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

export function AboutFooterSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      brand: (section.data.brand as string) ?? adamClinicAboutFooterDefaults.brand,
      description: (section.data.description as string) ?? adamClinicAboutFooterDefaults.description,
      productsTitle:
        (section.data.productsTitle as string) ?? adamClinicAboutFooterDefaults.productsTitle,
      productLinks:
        ((section.data.productLinks as FooterLink[]) ?? []).length > 0
          ? (section.data.productLinks as FooterLink[])
          : adamClinicAboutFooterDefaults.productLinks,
      inquiriesTitle:
        (section.data.inquiriesTitle as string) ?? adamClinicAboutFooterDefaults.inquiriesTitle,
      phone: (section.data.phone as string) ?? adamClinicAboutFooterDefaults.phone,
      email: (section.data.email as string) ?? adamClinicAboutFooterDefaults.email,
      headquartersTitle:
        (section.data.headquartersTitle as string) ?? adamClinicAboutFooterDefaults.headquartersTitle,
      location: (section.data.location as string) ?? adamClinicAboutFooterDefaults.location,
      copyright: (section.data.copyright as string) ?? adamClinicAboutFooterDefaults.copyright,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "productLinks" });

  function handleValid(values: typeof defaultValues) {
    onSave(values);
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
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
        Products column title
        <input {...register("productsTitle", { required: true })} />
      </label>
      <h4>Product links</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
          <input {...register(`productLinks.${index}.label`, { required: true })} placeholder="Label" />
          <input {...register(`productLinks.${index}.href`, { required: true })} placeholder="/products" style={{ flex: 1, minWidth: 140 }} />
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ label: "New product", href: "/products" })}
        style={{ marginBottom: 16 }}
      >
        Add product link
      </button>

      <label>
        Inquiries column title
        <input {...register("inquiriesTitle", { required: true })} />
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
        Headquarters column title
        <input {...register("headquartersTitle", { required: true })} />
      </label>
      <label>
        Location
        <input {...register("location", { required: true })} />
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

