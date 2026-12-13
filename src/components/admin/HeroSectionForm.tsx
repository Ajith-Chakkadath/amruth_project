"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";
import { adamHomeHeroDefaults } from "@/data/adam-home-page-sections";
import {
  adamHomeHeroFeatureCardDefaults,
  ADAM_CLINIC_HERO_FEATURE_ICON_OPTIONS,
} from "@/data/adam-clinic-hero-feature-icon-options";

type FeatureCardForm = {
  icon: string;
  iconTone: "blue" | "red";
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

type HeroFormValues = {
  badge: string;
  titleLines: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  backgroundImage: string;
  featureCards: FeatureCardForm[];
};

type HeroSectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

function normalizeFeatureCards(data: Record<string, unknown>): FeatureCardForm[] {
  const raw = data.featureCards;
  if (!Array.isArray(raw) || raw.length === 0) {
    return adamHomeHeroFeatureCardDefaults.map((card) => ({ ...card }));
  }
  return raw.map((item, index) => {
    const card = (item ?? {}) as Record<string, unknown>;
    const fallback = adamHomeHeroFeatureCardDefaults[index] ?? adamHomeHeroFeatureCardDefaults[0];
    return {
      icon: String(card.icon ?? fallback.icon),
      iconTone: card.iconTone === "red" ? "red" : "blue",
      title: String(card.title ?? fallback.title),
      description: String(card.description ?? fallback.description),
      linkLabel: String(card.linkLabel ?? fallback.linkLabel),
      href: String(card.href ?? fallback.href),
    };
  });
}

function toDefaultValues(data: Record<string, unknown>): HeroFormValues {
  const badge = (data.badge as string) ?? adamHomeHeroDefaults.badge;
  const title = Array.isArray(data.title) ? (data.title as string[]) : adamHomeHeroDefaults.title;
  const description = (data.description as string) ?? adamHomeHeroDefaults.description;
  const primary = (data.primaryAction as Record<string, unknown>) ?? adamHomeHeroDefaults.primaryAction;
  const secondary =
    (data.secondaryAction as Record<string, unknown>) ?? adamHomeHeroDefaults.secondaryAction;
  const backgroundImage = (data.backgroundImage as string) ?? adamHomeHeroDefaults.backgroundImage;

  return {
    badge,
    titleLines: title.join("\n"),
    description,
    primaryLabel: (primary.label as string) ?? "",
    primaryHref: (primary.href as string) ?? "",
    secondaryLabel: (secondary.label as string) ?? "",
    secondaryHref: (secondary.href as string) ?? "",
    backgroundImage,
    featureCards: normalizeFeatureCards(data),
  };
}

export default function HeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: HeroSectionFormProps) {
  const defaultValues = useMemo(() => toDefaultValues(section.data), [section.data]);

  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HeroFormValues>({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "featureCards" });
  const backgroundImage = watch("backgroundImage");
  const featureCards = watch("featureCards");

  function handleValid(values: HeroFormValues) {
    const titleArray = values.titleLines
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    onSave({
      badge: values.badge,
      title: titleArray,
      description: values.description,
      primaryAction: {
        label: values.primaryLabel,
        href: values.primaryHref,
      },
      secondaryAction: {
        label: values.secondaryLabel,
        href: values.secondaryHref,
      },
      backgroundImage: values.backgroundImage,
      overlayLabel: "",
      overlayText: "",
      featureCards: values.featureCards.map((card) => ({
        icon: card.icon,
        iconTone: card.iconTone,
        title: card.title,
        description: card.description,
        linkLabel: card.linkLabel,
        href: card.href,
      })),
    });
  }

  return (
    <form
      className="admin-form hero-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <h3>
        Hero{" "}
        <span className="admin-muted" style={{ fontWeight: 400 }}>
          (order {section.order}, id {section.id})
        </span>
      </h3>

      <label>
        Badge label
        <input {...register("badge")} placeholder="Trustworthy Healthcare" />
      </label>

      <label>
        Headline (one line per row)
        <textarea
          rows={3}
          {...register("titleLines", { required: "Headline is required" })}
          placeholder={"Your Health,\nOur Priority"}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Supporting description
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
          placeholder="Experience world-class healthcare with a personal touch..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div className="hero-section-form__actions">
        <div>
          <h4>Primary action</h4>
          <label>
            Label
            <input
              {...register("primaryLabel", { required: "Primary label is required" })}
              placeholder="Get Started Today"
            />
          </label>
          <label>
            Href
            <input
              {...register("primaryHref", { required: "Primary href is required" })}
              placeholder="/contact"
            />
          </label>
        </div>

        <div>
          <h4>Secondary action</h4>
          <label>
            Label
            <input
              {...register("secondaryLabel", { required: "Secondary label is required" })}
              placeholder="Learn More"
            />
          </label>
          <label>
            Href
            <input
              {...register("secondaryHref", { required: "Secondary href is required" })}
              placeholder="/about"
            />
          </label>
        </div>
      </div>

      <input type="hidden" {...register("backgroundImage")} />
      <ImageUploadField
        label="Hero image (optional — leave empty for default illustration)"
        value={backgroundImage}
        onChange={(value) => setValue("backgroundImage", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Leave empty for default doctor illustration"
      />

      <h4 style={{ marginTop: 24 }}>Feature cards (bottom row)</h4>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Three cards shown below the hero — Book Appointment, Find Doctor, Emergency Contact, etc.
      </p>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="admin-field-group"
          style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #e2e8f0" }}
        >
          <p className="admin-muted">Card {index + 1}</p>
          <input type="hidden" {...register(`featureCards.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={featureCards?.[index]?.icon}
              onChange={(icon) =>
                setValue(`featureCards.${index}.icon`, icon, { shouldDirty: true })
              }
              options={ADAM_CLINIC_HERO_FEATURE_ICON_OPTIONS}
              fallbackKey="calendar"
              renderIcon={(name, className) => (
                <HeroFeatureIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Icon color style
            <select {...register(`featureCards.${index}.iconTone` as const)}>
              <option value="blue">Blue (default links)</option>
              <option value="red">Red (emergency style)</option>
            </select>
          </label>
          <label>
            Title
            <input {...register(`featureCards.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Description
            <textarea rows={2} {...register(`featureCards.${index}.description` as const)} />
          </label>
          <label>
            Link label
            <input {...register(`featureCards.${index}.linkLabel` as const, { required: true })} />
          </label>
          <label>
            Link URL
            <input
              {...register(`featureCards.${index}.href` as const, { required: true })}
              placeholder="/appointments or tel:+15550123"
            />
          </label>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove card
            </button>
          ) : null}
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          append({
            icon: "calendar",
            iconTone: "blue",
            title: "",
            description: "",
            linkLabel: "",
            href: "/contact",
          })
        }
        style={{ marginBottom: 16 }}
      >
        Add feature card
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


