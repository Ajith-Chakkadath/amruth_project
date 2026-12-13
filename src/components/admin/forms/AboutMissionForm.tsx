"use client";

/* Shared import surface preserves the existing form behavior and markup while
   keeping each section independently maintainable. */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useMemo, useRef, type FormHTMLAttributes, type RefObject } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "../IconPicker";
import { adamClinicAboutCtaDefaults } from "@/data/adam-clinic-about-sections";
import { SectionForm, SectionFormProps, SectionHeading, FieldHint } from "./shared";

type AboutMissionFormValues = {
  label: string;
  headlineLead: string;
  headlineBold: string;
  description: string;
  pillar1Title: string;
  pillar1Description: string;
  pillar2Title: string;
  pillar2Description: string;
};

function toAboutMissionDefaults(data: Record<string, unknown>): AboutMissionFormValues {
  const pillars = Array.isArray(data.pillars) ? (data.pillars as Record<string, unknown>[]) : [];
  const p1 = pillars[0] ?? {};
  const p2 = pillars[1] ?? {};
  return {
    label: (data.label as string) ?? "",
    headlineLead: (data.headlineLead as string) ?? "",
    headlineBold: (data.headlineBold as string) ?? "",
    description: (data.description as string) ?? "",
    pillar1Title: (p1.title as string) ?? "",
    pillar1Description: (p1.description as string) ?? "",
    pillar2Title: (p2.title as string) ?? "",
    pillar2Description: (p2.description as string) ?? "",
  };
}

export function AboutMissionSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AboutMissionFormValues>({
    defaultValues: useMemo(() => toAboutMissionDefaults(section.data), [section.data]),
  });
  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((v) =>
        onSave({
          label: v.label.trim(),
          headlineLead: v.headlineLead.trim(),
          headlineBold: v.headlineBold.trim(),
          description: v.description.trim(),
          pillars: [
            { title: v.pillar1Title.trim(), description: v.pillar1Description.trim() },
            { title: v.pillar2Title.trim(), description: v.pillar2Description.trim() },
          ],
        }))}
    >
      <SectionHeading section={section} />
      <label>Label<input {...register("label")} /></label>
      <label>Headline lead<textarea rows={2} {...register("headlineLead")} /></label>
      <label>Headline bold<textarea rows={2} {...register("headlineBold")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Pillar 1 title<input {...register("pillar1Title")} /></label>
      <label>Pillar 1 description<textarea rows={2} {...register("pillar1Description")} /></label>
      <label>Pillar 2 title<input {...register("pillar2Title")} /></label>
      <label>Pillar 2 description<textarea rows={2} {...register("pillar2Description")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}






