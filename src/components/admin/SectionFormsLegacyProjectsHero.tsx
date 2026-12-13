"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type FormHTMLAttributes,
  type RefObject,
} from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { SectionForm, SectionFormProps, SectionHeading, SectionRow, getFieldHintFromLabel, useAutoFieldHints } from "./SectionFormsShared";

type ProjectsHeroFormValues = { eyebrow: string; titleLines: string; description: string };

export function ProjectsHeroSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? "",
      titleLines: Array.isArray(section.data.titleLines) ? (section.data.titleLines as string[]).join("\n") : "",
      description: (section.data.description as string) ?? "",
    }),
    [section.data],
  );
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<ProjectsHeroFormValues>({ defaultValues });
  return (
    <SectionForm className="admin-form admin-section-form" onSubmit={handleSubmit((v) => onSave({
      eyebrow: v.eyebrow.trim(),
      titleLines: v.titleLines.split("\n").map((x) => x.trim()).filter(Boolean),
      description: v.description.trim(),
    }))}>
      <SectionHeading section={section} />
      <label>Eyebrow<input {...register("eyebrow")} /></label>
      <label>Title lines (one per line)<textarea rows={3} {...register("titleLines")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

