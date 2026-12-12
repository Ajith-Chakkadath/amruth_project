"use client";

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
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import CapabilityIconPicker from "@/components/admin/CapabilityIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import { PROJECTS_INTEGRITY_DEFAULT_ITEMS } from "@/components/icons/ProjectsIntegrityIcon";
import ServicesLicensingIconPicker from "@/components/admin/ServicesLicensingIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "../../IconPicker";
import { SectionForm, SectionFormProps, SectionHeading, FieldHint } from "../form-shared";

type AboutRegulatoryFormValues = {
  badge: string;
  title: string;
  description: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  cardTitle: string;
  cardItems: string;
};

function toAboutRegulatoryDefaults(data: Record<string, unknown>): AboutRegulatoryFormValues {
  const stats = Array.isArray(data.stats) ? (data.stats as Record<string, unknown>[]) : [];
  const s1 = stats[0] ?? {};
  const s2 = stats[1] ?? {};
  return {
    badge: (data.badge as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    stat1Value: (s1.value as string) ?? "",
    stat1Label: (s1.label as string) ?? "",
    stat2Value: (s2.value as string) ?? "",
    stat2Label: (s2.label as string) ?? "",
    cardTitle: (data.cardTitle as string) ?? "",
    cardItems: Array.isArray(data.cardItems) ? (data.cardItems as string[]).join("\n") : "",
  };
}

export function AboutRegulatorySectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AboutRegulatoryFormValues>({
    defaultValues: useMemo(() => toAboutRegulatoryDefaults(section.data), [section.data]),
  });
  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((v) =>
        onSave({
          badge: v.badge.trim(),
          title: v.title.trim(),
          description: v.description.trim(),
          stats: [
            { value: v.stat1Value.trim(), label: v.stat1Label.trim() },
            { value: v.stat2Value.trim(), label: v.stat2Label.trim() },
          ],
          cardTitle: v.cardTitle.trim(),
          cardItems: v.cardItems.split("\n").map((x) => x.trim()).filter(Boolean),
        }))}
    >
      <SectionHeading section={section} />
      <label>Badge<input {...register("badge")} /></label>
      <label>Title<input {...register("title")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Stat 1 value<input {...register("stat1Value")} /></label>
      <label>Stat 1 label<input {...register("stat1Label")} /></label>
      <label>Stat 2 value<input {...register("stat2Value")} /></label>
      <label>Stat 2 label<input {...register("stat2Label")} /></label>
      <label>Card title<input {...register("cardTitle")} /></label>
      <label>Card items (one per line)<textarea rows={4} {...register("cardItems")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

