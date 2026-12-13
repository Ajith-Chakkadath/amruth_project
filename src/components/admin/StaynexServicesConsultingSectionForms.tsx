"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import ServicesConsultingIcon, {
  type ServicesConsultingIconName,
} from "@/components/sections/services/ServicesConsultingIcon";
import { THEA_SERVICES_CATALOG_ICON_OPTIONS } from "@/data/staynex-services-catalog-icon-options";
import {
  theaServicesConsultingCtaDefaults,
  theaServicesConsultingGridDefaults,
  theaServicesConsultingHeroDefaults,
  theaServicesStatsDefaults,
} from "@/data/staynex-services-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

const CONSULTING_GRID_ICON_OPTIONS = THEA_SERVICES_CATALOG_ICON_OPTIONS;

type ConsultingGridIcon = (typeof theaServicesConsultingGridDefaults.cards)[number]["icon"];

export function ServicesConsultingHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      badge: (section.data.badge as string) ?? theaServicesConsultingHeroDefaults.badge,
      title: (section.data.title as string) ?? theaServicesConsultingHeroDefaults.title,
      description:
        (section.data.description as string) ?? theaServicesConsultingHeroDefaults.description,
      backgroundImage:
        (section.data.backgroundImage as string) ?? theaServicesConsultingHeroDefaults.backgroundImage,
      primaryActionLabel:
        (section.data.primaryAction as { label?: string })?.label ??
        theaServicesConsultingHeroDefaults.primaryAction.label,
      primaryActionHref:
        (section.data.primaryAction as { href?: string })?.href ??
        theaServicesConsultingHeroDefaults.primaryAction.href,
      secondaryActionLabel:
        (section.data.secondaryAction as { label?: string })?.label ??
        theaServicesConsultingHeroDefaults.secondaryAction.label,
      secondaryActionHref:
        (section.data.secondaryAction as { href?: string })?.href ??
        theaServicesConsultingHeroDefaults.secondaryAction.href,
    }),
    [section.data],
  );

  const { register, setValue, watch, handleSubmit, reset, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const backgroundImage = watch("backgroundImage");

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit((values) => {
      onSave({
        badge: values.badge,
        title: values.title,
        description: values.description,
        backgroundImage: values.backgroundImage,
        primaryAction: { label: values.primaryActionLabel, href: values.primaryActionHref },
        secondaryAction: { label: values.secondaryActionLabel, href: values.secondaryActionHref },
      });
    })}>
      <div className="admin-section-group">
        <h2>Services hero</h2>
        <p className="admin-muted">Banner with background image, badge, headline, and CTA buttons.</p>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>
          Reset form to saved content
        </button>
      </div>
      <div className="admin-section-group">
        <label>Badge<input {...register("badge", { required: true })} /></label>
        <label>Title<input {...register("title", { required: true })} /></label>
        <label>Description<textarea rows={3} {...register("description", { required: true })} /></label>
        <input type="hidden" {...register("backgroundImage")} />
        <ImageUploadField
          label="Background image"
          value={backgroundImage ?? ""}
          onChange={(value) => setValue("backgroundImage", value, { shouldDirty: true })}
          folder={`sections/${section.type}`}
        />
        <label>Primary button label<input {...register("primaryActionLabel", { required: true })} /></label>
        <label>Primary button link<input {...register("primaryActionHref", { required: true })} /></label>
        <label>Secondary button label<input {...register("secondaryActionLabel", { required: true })} /></label>
        <label>Secondary button link<input {...register("secondaryActionHref", { required: true })} /></label>
      </div>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}

export function ServicesConsultingGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaServicesConsultingGridDefaults.title,
      description:
        (section.data.description as string) ?? theaServicesConsultingGridDefaults.description,
      cards:
        ((section.data.cards as typeof theaServicesConsultingGridDefaults.cards) ?? []).length > 0
          ? (section.data.cards as typeof theaServicesConsultingGridDefaults.cards)
          : theaServicesConsultingGridDefaults.cards,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, reset, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const cards = watch("cards");

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit(onSave)}>
      <div className="admin-section-group">
        <h2>Consulting services grid</h2>
        <p className="admin-muted">Section heading and service cards with feature bullet lists.</p>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>
          Reset form to saved content
        </button>
      </div>
      <div className="admin-section-group">
        <label>Section title<input {...register("title", { required: true })} /></label>
        <label>Section description<textarea rows={2} {...register("description", { required: true })} /></label>
      </div>
      <div className="admin-section-group">
        <h3>Service cards</h3>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card" style={{ marginBottom: 16 }}>
            <h4 style={{ marginTop: 0 }}>Card {index + 1}</h4>
            <label>
              Icon
              <StaynexHomeIconPicker
                value={cards?.[index]?.icon}
                onChange={(icon) =>
                  setValue(`cards.${index}.icon`, icon as ConsultingGridIcon, { shouldDirty: true })
                }
                options={CONSULTING_GRID_ICON_OPTIONS}
                fallbackKey="buy"
                renderIcon={(name, className) => (
                  <ServicesConsultingIcon name={name as ServicesConsultingIconName} className={className} />
                )}
              />
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <ServicesConsultingIcon name={(cards?.[index]?.icon as ServicesConsultingIconName) ?? "buy"} />
            </div>
            <label>Title<input {...register(`cards.${index}.title` as const, { required: true })} /></label>
            <label>Description<textarea rows={3} {...register(`cards.${index}.description` as const, { required: true })} /></label>
            <p className="admin-muted">Features</p>
            {(cards?.[index]?.features ?? []).map((_, featureIndex) => (
              <label key={`${field.id}-feature-${featureIndex}`}>
                Feature {featureIndex + 1}
                <input
                  {...register(`cards.${index}.features.${featureIndex}` as const, { required: true })}
                />
              </label>
            ))}
            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => {
                const next = [...(cards?.[index]?.features ?? []), ""];
                setValue(`cards.${index}.features`, next, { shouldDirty: true });
              }}
            >
              Add feature
            </button>
            {fields.length > 1 ? (
              <button type="button" className="admin-button-secondary" onClick={() => remove(index)}>
                Remove card
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              icon: "buy",
              title: "",
              description: "",
              features: ["", "", ""],
            })
          }
        >
          Add card
        </button>
      </div>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}

export function ServicesConsultingCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaServicesConsultingCtaDefaults.title,
      description:
        (section.data.description as string) ?? theaServicesConsultingCtaDefaults.description,
      primaryActionLabel:
        (section.data.primaryAction as { label?: string })?.label ??
        theaServicesConsultingCtaDefaults.primaryAction.label,
      primaryActionHref:
        (section.data.primaryAction as { href?: string })?.href ??
        theaServicesConsultingCtaDefaults.primaryAction.href,
      secondaryActionLabel:
        (section.data.secondaryAction as { label?: string })?.label ??
        theaServicesConsultingCtaDefaults.secondaryAction.label,
      secondaryActionHref:
        (section.data.secondaryAction as { href?: string })?.href ??
        theaServicesConsultingCtaDefaults.secondaryAction.href,
    }),
    [section.data],
  );

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({ defaultValues });

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((values) => {
        onSave({
          title: values.title,
          description: values.description,
          primaryAction: { label: values.primaryActionLabel, href: values.primaryActionHref },
          secondaryAction: { label: values.secondaryActionLabel, href: values.secondaryActionHref },
        });
      })}
    >
      <div className="admin-section-group">
        <h2>Services CTA banner</h2>
        <p className="admin-muted">Dark consultation call-to-action with two buttons.</p>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>
          Reset form to saved content
        </button>
      </div>
      <div className="admin-section-group">
        <label>Title<input {...register("title", { required: true })} /></label>
        <label>Description<textarea rows={3} {...register("description", { required: true })} /></label>
        <label>Primary button label<input {...register("primaryActionLabel", { required: true })} /></label>
        <label>Primary button link<input {...register("primaryActionHref", { required: true })} /></label>
        <label>Secondary button label<input {...register("secondaryActionLabel", { required: true })} /></label>
        <label>Secondary button link<input {...register("secondaryActionHref", { required: true })} /></label>
      </div>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}

export function ServicesStatsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      stats:
        ((section.data.stats as typeof theaServicesStatsDefaults.stats) ?? []).length > 0
          ? (section.data.stats as typeof theaServicesStatsDefaults.stats)
          : theaServicesStatsDefaults.stats,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, reset, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "stats" });

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit(onSave)}>
      <div className="admin-section-group">
        <h2>Services stats</h2>
        <p className="admin-muted">Key metrics row shown below the CTA banner.</p>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>
          Reset form to saved content
        </button>
      </div>
      <div className="admin-section-group">
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card" style={{ marginBottom: 12 }}>
            <label>Value<input {...register(`stats.${index}.value` as const, { required: true })} placeholder="$2.4B+" /></label>
            <label>Label<input {...register(`stats.${index}.label` as const, { required: true })} placeholder="TRANSACTION VALUE" /></label>
            {fields.length > 1 ? (
              <button type="button" className="admin-button-secondary" onClick={() => remove(index)}>
                Remove stat
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => append({ value: "", label: "" })}
        >
          Add stat
        </button>
      </div>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}
