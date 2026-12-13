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

export function AboutMissionSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(() => {
    const cards = (section.data.cards as MissionCard[] | undefined) ?? [];
    const normalizedCards =
      cards.length > 0
        ? cards.map((card) => ({
            icon: card.icon ?? "rocket",
            title: card.title ?? "",
            description: card.description ?? "",
            bullets: card.bullets,
          }))
        : (adamClinicAboutMissionDefaults.cards as MissionCard[]);
    return {
      sectionTitle:
        (section.data.sectionTitle as string) ?? adamClinicAboutMissionDefaults.sectionTitle,
      sectionDescription:
        (section.data.sectionDescription as string) ?? adamClinicAboutMissionDefaults.sectionDescription,
      cards: normalizedCards,
    };
  }, [section.data]);

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({
      defaultValues,
    });
  const { fields } = useFieldArray({ control, name: "cards" });
  const cards = watch("cards");

  function handleValid(values: typeof defaultValues) {
    onSave({
      sectionTitle: values.sectionTitle,
      sectionDescription: values.sectionDescription,
      cards: values.cards.map((card) => {
        const bullets =
          card.bullets && card.bullets.filter((b) => b.trim()).length > 0
            ? card.bullets.filter((b) => b.trim())
            : undefined;
        const description = card.description?.trim() || undefined;
        return {
          icon: card.icon,
          title: card.title,
          ...(bullets ? { bullets } : { description }),
        };
      }),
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
        <input {...register("sectionTitle", { required: true })} placeholder="Our Foundation" />
      </label>
      <label>
        Section description
        <textarea rows={2} {...register("sectionDescription", { required: true })} />
      </label>

      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        Default icons: rocket (Mission), eye (Vision), heart (Core Values). Search the picker for
        100+ medical and UI icons — previews match the live about page.
      </p>
      {fields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 20, padding: 12, border: "1px solid #e2e8f0" }}>
          <legend>Card {index + 1}</legend>
          <input type="hidden" {...register(`cards.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={cards?.[index]?.icon}
              onChange={(icon) =>
                setValue(`cards.${index}.icon`, icon, { shouldDirty: true })
              }
              options={ADAM_CLINIC_ABOUT_MISSION_ICON_OPTIONS}
              fallbackKey="heart"
              renderIcon={(name, className) => (
                <AboutMissionIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Title
            <input {...register(`cards.${index}.title`, { required: true })} />
          </label>
          <label>
            Description (leave empty if using bullets)
            <textarea rows={3} {...register(`cards.${index}.description`)} />
          </label>
          <label>
            Bullets (one per line, for Core Values)
            <textarea
              rows={4}
              defaultValue={defaultValues.cards[index]?.bullets?.join("\n") ?? ""}
              onBlur={(e) => {
                setValue(
                  `cards.${index}.bullets`,
                  e.target.value
                    .split("\n")
                    .map((line) => line.trim())
                    .filter(Boolean),
                  { shouldDirty: true },
                );
              }}
            />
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

