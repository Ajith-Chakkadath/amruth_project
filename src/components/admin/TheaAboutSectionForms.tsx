"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import TheaHomeIconPicker from "@/components/admin/TheaHomeIconPicker";
import AboutAccreditationIcon from "@/components/sections/about/AboutAccreditationIcon";
import AboutMissionIcon from "@/components/sections/about/AboutMissionIcon";
import { THEA_ABOUT_ACCREDITATION_ICON_OPTIONS } from "@/data/thea-about-accreditation-icon-options";
import { THEA_ABOUT_MISSION_ICON_OPTIONS } from "@/data/thea-about-mission-icon-options";
import {
  theaAboutHeroDefaults,
  theaAboutFooterDefaults,
  theaAboutInquiryDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutRegulatoryDefaults,
} from "@/data/thea-about-sections";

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

export function AboutHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? theaAboutHeroDefaults.eyebrow,
      title: (section.data.title as string) ?? theaAboutHeroDefaults.title,
      description: (section.data.description as string) ?? theaAboutHeroDefaults.description,
      stats:
        ((section.data.stats as typeof theaAboutHeroDefaults.stats) ?? []).length > 0
          ? (section.data.stats as typeof theaAboutHeroDefaults.stats)
          : theaAboutHeroDefaults.stats,
      image: (section.data.image as string) ?? theaAboutHeroDefaults.image,
    }),
    [section.data],
  );

  const { register, setValue, watch, control, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "stats" });
  const image = watch("image");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Badge label
        <input {...register("eyebrow", { required: true })} placeholder="EXCELLENCE IN HEALTHCARE" />
      </label>

      <label>
        Main heading
        <input {...register("title", { required: true })} placeholder="Setting the Standard for Modern Medicine" />
      </label>

      <label>
        Description
        <textarea rows={4} {...register("description", { required: true })} />
      </label>

      <h4>Statistics</h4>
      {fields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 16, padding: 12, border: "1px solid #e2e8f0" }}>
          <legend>Stat {index + 1}</legend>
          <label>
            Value
            <input {...register(`stats.${index}.value`, { required: true })} placeholder="15+" />
          </label>
          <label>
            Label
            <input {...register(`stats.${index}.label`, { required: true })} placeholder="Years of Service" />
          </label>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove stat
            </button>
          ) : null}
        </fieldset>
      ))}
      <button
        type="button"
        onClick={() => append({ value: "", label: "" })}
        style={{ marginBottom: 16 }}
      >
        Add statistic
      </button>

      <input type="hidden" {...register("image")} />
      <ImageUploadField
        label="Featured image"
        value={image}
        onChange={(value) => setValue("image", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Clinic interior or team photo"
      />

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}

type MissionCard = {
  icon: string;
  title: string;
  description?: string;
  bullets?: string[];
};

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
        : (theaAboutMissionDefaults.cards as MissionCard[]);
    return {
      sectionTitle:
        (section.data.sectionTitle as string) ?? theaAboutMissionDefaults.sectionTitle,
      sectionDescription:
        (section.data.sectionDescription as string) ?? theaAboutMissionDefaults.sectionDescription,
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
            <TheaHomeIconPicker
              value={cards?.[index]?.icon}
              onChange={(icon) =>
                setValue(`cards.${index}.icon`, icon, { shouldDirty: true })
              }
              options={THEA_ABOUT_MISSION_ICON_OPTIONS}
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

type LeaderMember = { name: string; role: string; bio: string; image?: string; accent?: string };

export function AboutLeadershipSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaAboutLeadershipDefaults.title,
      description:
        (section.data.description as string) ?? theaAboutLeadershipDefaults.description,
      viewAllLabel:
        (section.data.viewAllLabel as string) ?? theaAboutLeadershipDefaults.viewAllLabel,
      viewAllHref:
        (section.data.viewAllHref as string) ?? theaAboutLeadershipDefaults.viewAllHref,
      members:
        ((section.data.members as LeaderMember[]) ?? []).length > 0
          ? (section.data.members as LeaderMember[]).map((m) => ({
              name: m.name,
              role: m.role,
              bio: m.bio ?? "",
              image: m.image ?? "",
              accent: m.accent ?? "teal",
            }))
          : theaAboutLeadershipDefaults.members,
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

type AccreditationItem = { icon: string; label: string };

export function AboutRegulatorySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaAboutRegulatoryDefaults.title,
      accreditations:
        ((section.data.accreditations as AccreditationItem[]) ?? []).length > 0
          ? (section.data.accreditations as AccreditationItem[])
          : theaAboutRegulatoryDefaults.accreditations,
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
            <TheaHomeIconPicker
              value={accreditations?.[index]?.icon}
              onChange={(icon) =>
                setValue(`accreditations.${index}.icon`, icon, { shouldDirty: true })
              }
              options={THEA_ABOUT_ACCREDITATION_ICON_OPTIONS}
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
      title: (section.data.title as string) ?? theaAboutInquiryDefaults.title,
      description: (section.data.description as string) ?? theaAboutInquiryDefaults.description,
      submitLabel: (section.data.submitLabel as string) ?? theaAboutInquiryDefaults.submitLabel,
      contactCardTitle:
        (section.data.contactCardTitle as string) ?? theaAboutInquiryDefaults.contactCardTitle,
      requestOptions:
        ((section.data.requestOptions as string[]) ?? []).length > 0
          ? (section.data.requestOptions as string[]).map((value) => ({ value }))
          : theaAboutInquiryDefaults.requestOptions.map((value) => ({ value })),
      contacts:
        ((section.data.contacts as InquiryContact[]) ?? []).length > 0
          ? (section.data.contacts as InquiryContact[])
          : theaAboutInquiryDefaults.contacts.map((c) => ({ ...c })),
      map: {
        ...theaAboutInquiryDefaults.map,
        ...mapData,
      },
      formFields: {
        ...theaAboutInquiryDefaults.formFields,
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
      brand: (section.data.brand as string) ?? theaAboutFooterDefaults.brand,
      description: (section.data.description as string) ?? theaAboutFooterDefaults.description,
      productsTitle:
        (section.data.productsTitle as string) ?? theaAboutFooterDefaults.productsTitle,
      productLinks:
        ((section.data.productLinks as FooterLink[]) ?? []).length > 0
          ? (section.data.productLinks as FooterLink[])
          : theaAboutFooterDefaults.productLinks,
      inquiriesTitle:
        (section.data.inquiriesTitle as string) ?? theaAboutFooterDefaults.inquiriesTitle,
      phone: (section.data.phone as string) ?? theaAboutFooterDefaults.phone,
      email: (section.data.email as string) ?? theaAboutFooterDefaults.email,
      headquartersTitle:
        (section.data.headquartersTitle as string) ?? theaAboutFooterDefaults.headquartersTitle,
      location: (section.data.location as string) ?? theaAboutFooterDefaults.location,
      copyright: (section.data.copyright as string) ?? theaAboutFooterDefaults.copyright,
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
