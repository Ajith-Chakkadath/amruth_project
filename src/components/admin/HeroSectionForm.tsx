"use client";

import { useEffect, useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";
import { adamHomeHeroDefaults } from "@/data/adam-home-page-sections";
import {
  adamHomeHeroFeatureCardDefaults,
  THEA_HERO_FEATURE_ICON_OPTIONS,
} from "@/data/staynex-hero-feature-icon-options";

type HeroFormValues = {
  badge: string;
  titleLines: string;
  description: string;
  backgroundImage: string;
};

type HeroSectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

function toDefaultValues(data: Record<string, unknown>): HeroFormValues {
  const badge = (data.badge as string) ?? adamHomeHeroDefaults.badge;
  const title = Array.isArray(data.title) ? (data.title as string[]) : adamHomeHeroDefaults.title;
  const description = (data.description as string) ?? adamHomeHeroDefaults.description;
  const backgroundImage = (data.backgroundImage as string) ?? adamHomeHeroDefaults.backgroundImage;

  return {
    badge,
    titleLines: title.join("\n"),
    description,
    backgroundImage,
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
  const sectionSnapshot = useMemo(() => JSON.stringify(section.data), [section.data]);

  const {
    register,
    setValue,
    watch,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HeroFormValues>({
    defaultValues,
  });
  const backgroundImage = watch("backgroundImage");

  useEffect(() => {
    reset(toDefaultValues(JSON.parse(sectionSnapshot) as Record<string, unknown>));
  }, [section.id, sectionSnapshot, reset]);

  function handleValid(values: HeroFormValues) {
    const titleArray = values.titleLines
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    onSave({
      badge: values.badge,
      title: titleArray,
      description: values.description,
      backgroundImage: values.backgroundImage,
      overlayLabel: "",
      overlayText: "",
    });
  }

  return (
    <form
      className="admin-form hero-section-form"
      onSubmit={handleSubmit(handleValid)}
      suppressHydrationWarning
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
        <input {...register("badge")} placeholder="Luxury Real Estate LLC" suppressHydrationWarning />
      </label>

      <label>
        Headline (one line per row)
        <textarea
          rows={3}
          {...register("titleLines", { required: "Headline is required" })}
          placeholder={"Find Your\nDream Property"}
          suppressHydrationWarning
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
          placeholder="Experience the pinnacle of luxury living..."
          suppressHydrationWarning
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <input type="hidden" {...register("backgroundImage")} />
      <ImageUploadField
        label="Hero image (optional)"
        value={backgroundImage}
        onChange={(value) => setValue("backgroundImage", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Upload a background image"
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
