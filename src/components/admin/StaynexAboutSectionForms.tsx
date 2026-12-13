"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import AboutMissionIcon from "@/components/sections/about/AboutMissionIcon";
import { STAYNEX_PRINCIPLES_ICON_OPTIONS } from "@/data/staynex-about-mission-icon-options";
import {
  theaAboutHeroDefaults,
  theaAboutFooterDefaults,
  theaAboutInquiryDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutRegulatoryDefaults,
} from "@/data/staynex-about-sections";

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

export function AboutHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(() => {
    const primaryAction = {
      ...theaAboutHeroDefaults.primaryAction,
      ...((section.data.primaryAction as Record<string, unknown>) ?? {}),
    };
    const secondaryAction = {
      ...theaAboutHeroDefaults.secondaryAction,
      ...((section.data.secondaryAction as Record<string, unknown>) ?? {}),
    };
    return {
      title: (section.data.title as string) ?? theaAboutHeroDefaults.title,
      description: (section.data.description as string) ?? theaAboutHeroDefaults.description,
      backgroundImage:
        (section.data.backgroundImage as string) ??
        (section.data.image as string) ??
        theaAboutHeroDefaults.backgroundImage,
      primaryActionLabel: (primaryAction.label as string) ?? theaAboutHeroDefaults.primaryAction.label,
      primaryActionHref: (primaryAction.href as string) ?? theaAboutHeroDefaults.primaryAction.href,
      secondaryActionLabel:
        (secondaryAction.label as string) ?? theaAboutHeroDefaults.secondaryAction.label,
      secondaryActionHref:
        (secondaryAction.href as string) ?? theaAboutHeroDefaults.secondaryAction.href,
    };
  }, [section.data]);

  const { register, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const backgroundImage = watch("backgroundImage");

  function handleValid(values: typeof defaultValues) {
    onSave({
      title: values.title,
      description: values.description,
      backgroundImage: values.backgroundImage,
      primaryAction: {
        label: values.primaryActionLabel,
        href: values.primaryActionHref,
      },
      secondaryAction: {
        label: values.secondaryActionLabel,
        href: values.secondaryActionHref,
      },
    });
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Full-width hero with background image, centered headline, and two call-to-action buttons.
      </p>

      <label>
        Main heading
        <input {...register("title", { required: true })} placeholder="Elevating Luxury Real Estate" />
      </label>

      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>

      <input type="hidden" {...register("backgroundImage")} />
      <ImageUploadField
        label="Background image"
        value={backgroundImage}
        onChange={(value) => setValue("backgroundImage", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Office or property interior"
      />

      <h4>Primary button</h4>
      <label>
        Label
        <input {...register("primaryActionLabel", { required: true })} placeholder="View Portfolio" />
      </label>
      <label>
        Link URL
        <input {...register("primaryActionHref", { required: true })} placeholder="/#featured-properties" />
      </label>

      <h4>Secondary button</h4>
      <label>
        Label
        <input {...register("secondaryActionLabel", { required: true })} placeholder="Our Team" />
      </label>
      <label>
        Link URL
        <input {...register("secondaryActionHref", { required: true })} placeholder="/about#team" />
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

type MissionCard = {
  icon: string;
  title: string;
  description?: string;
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
            icon: card.icon ?? "target",
            title: card.title ?? "",
            description: card.description ?? "",
          }))
        : (theaAboutMissionDefaults.cards as MissionCard[]);
    return {
      sectionTitle:
        (section.data.sectionTitle as string) ?? theaAboutMissionDefaults.sectionTitle,
      sectionDescription:
        (section.data.sectionDescription as string) ?? theaAboutMissionDefaults.sectionDescription,
      cards: normalizedCards.slice(0, 2),
    };
  }, [section.data]);

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields } = useFieldArray({ control, name: "cards" });
  const cards = watch("cards");

  function handleValid(values: typeof defaultValues) {
    onSave({
      sectionTitle: values.sectionTitle,
      sectionDescription: values.sectionDescription,
      cards: values.cards.map((card) => ({
        icon: card.icon,
        title: card.title,
        description: card.description?.trim() || "",
      })),
    });
  }

  const cardLabels = ["Mission card", "Vision card"] as const;

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Light gray section with a centered heading and two white principle cards (Mission and
        Vision). Recommended icons: target for Mission, eye for Vision.
      </p>

      <div className="admin-section-card" style={{ marginBottom: 16 }}>
        <h4 style={{ margin: "0 0 12px" }}>Section header</h4>
        <label>
          Main heading
          <input {...register("sectionTitle", { required: true })} placeholder="Core Principles" />
        </label>
        <label>
          Subheading
          <textarea
            rows={2}
            {...register("sectionDescription", { required: true })}
            placeholder="Our guiding values define every interaction and drive our commitment to professional excellence."
          />
        </label>
      </div>

      <h4 style={{ margin: "0 0 12px" }}>Principle cards</h4>
      {fields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 20, padding: 12, border: "1px solid #e2e8f0" }}>
          <legend>{cardLabels[index] ?? `Card ${index + 1}`}</legend>
          <input type="hidden" {...register(`cards.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <StaynexHomeIconPicker
              value={cards?.[index]?.icon}
              onChange={(icon) => setValue(`cards.${index}.icon`, icon, { shouldDirty: true })}
              options={STAYNEX_PRINCIPLES_ICON_OPTIONS}
              fallbackKey={index === 0 ? "target" : "eye"}
              renderIcon={(name, className) => (
                <AboutMissionIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Card title
            <input
              {...register(`cards.${index}.title`, { required: true })}
              placeholder={index === 0 ? "Our Mission" : "Our Vision"}
            />
          </label>
          <label>
            Card description
            <textarea
              rows={4}
              {...register(`cards.${index}.description`, { required: true })}
              placeholder={
                index === 0
                  ? "To provide a seamless, high-end real estate experience..."
                  : "To redefine the global luxury real estate landscape..."
              }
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
            }))
          : theaAboutLeadershipDefaults.members,
    }),
    [section.data],
  );

  const { register, setValue, watch, control, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "members" });
  const memberImages = watch("members");

  function handleValid(values: typeof defaultValues) {
    onSave({
      title: values.title,
      description: values.description,
      viewAllLabel: values.viewAllLabel?.trim() || "",
      viewAllHref: values.viewAllHref?.trim() || "",
      members: values.members.map((m) => ({
        name: m.name,
        role: m.role,
        bio: m.bio?.trim() || "",
        image: m.image?.trim() || "",
      })),
    });
  }

  const memberPlaceholders = theaAboutLeadershipDefaults.members;

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        White section with a centered heading and four-column team grid. Portrait photos are
        displayed in black and white automatically.
      </p>

      <div className="admin-section-card" style={{ marginBottom: 16 }}>
        <h4 style={{ margin: "0 0 12px" }}>Section header</h4>
        <label>
          Main heading
          <input {...register("title", { required: true })} placeholder="Meet Our Visionaries" />
        </label>
        <label>
          Subheading
          <textarea
            rows={2}
            {...register("description", { required: true })}
            placeholder="The industry's leading professionals dedicated to your success."
          />
        </label>
      </div>

      <details className="admin-muted" style={{ marginBottom: 16 }}>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>Optional view-all link</summary>
        <label style={{ marginTop: 12, display: "block" }}>
          Link label
          <input {...register("viewAllLabel")} placeholder="Leave empty to hide" />
        </label>
        <label>
          Link URL
          <input {...register("viewAllHref")} placeholder="/about#team" />
        </label>
      </details>

      <h4 style={{ margin: "0 0 12px" }}>Team members</h4>
      {fields.map((field, index) => {
        const placeholder = memberPlaceholders[index];
        return (
          <fieldset key={field.id} style={{ marginBottom: 20, padding: 12, border: "1px solid #e2e8f0" }}>
            <legend>Team member {index + 1}</legend>
            <input type="hidden" {...register(`members.${index}.image`)} />
            <ImageUploadField
              label="Portrait photo"
              value={memberImages[index]?.image ?? ""}
              onChange={(value) => setValue(`members.${index}.image`, value, { shouldDirty: true })}
              folder={`sections/${section.type}`}
              placeholder="Professional headshot (shown in grayscale)"
            />
            <label>
              Full name
              <input
                {...register(`members.${index}.name`, { required: true })}
                placeholder={placeholder?.name ?? "Alexander Sterling"}
              />
            </label>
            <label>
              Job title
              <input
                {...register(`members.${index}.role`, { required: true })}
                placeholder={placeholder?.role ?? "Founder & CEO"}
              />
            </label>
            {fields.length > 1 ? (
              <button type="button" onClick={() => remove(index)}>
                Remove member
              </button>
            ) : null}
          </fieldset>
        );
      })}
      <button
        type="button"
        onClick={() => append({ name: "", role: "", bio: "", image: "" })}
        style={{ marginBottom: 16 }}
      >
        Add team member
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
    useForm({ defaultValues });
  const { fields } = useFieldArray({ control, name: "accreditations" });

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
      {fields.map((field, index) => (
        <fieldset key={field.id} style={{ marginBottom: 12, padding: 12, border: "1px solid #eee" }}>
          <legend>Accreditation {index + 1}</legend>
          <label>
            Label
            <input {...register(`accreditations.${index}.label`, { required: true })} />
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

export function AboutInquirySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaAboutInquiryDefaults.title,
      description: (section.data.description as string) ?? theaAboutInquiryDefaults.description,
      submitLabel: (section.data.submitLabel as string) ?? theaAboutInquiryDefaults.submitLabel,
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
        <textarea rows={3} {...register("description", { required: true })} />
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
      copyright: (section.data.copyright as string) ?? theaAboutFooterDefaults.copyright,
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
        Brand
        <input {...register("brand", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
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
