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

type IntroFormValues = {
  titleLines: string;
  description: string;
  more: string;
  statsLines: string;
  cardLabel: string;
  cardDescription: string;
  cardLinkLabel: string;
  cardHref: string;
};

function toIntroDefaultValues(data: Record<string, unknown>): IntroFormValues {
  const stats = Array.isArray(data.stats)
    ? (data.stats as Array<{ value?: string; label?: string }>)
        .map((s) => `${s.value ?? ""} | ${s.label ?? ""}`)
        .join("\n")
    : "UAE | JURISDICTION\nRAK | ECONOMIC ZONE";

  return {
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
    more: (data.more as string) ?? "",
    statsLines: stats,
    cardLabel: (data.cardLabel as string) ?? "",
    cardDescription: (data.cardDescription as string) ?? "",
    cardLinkLabel: (data.cardLinkLabel as string) ?? "",
    cardHref: (data.cardHref as string) ?? "/about",
  };
}

export function IntroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIntroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IntroFormValues>({ defaultValues });

  function handleValid(values: IntroFormValues) {
    const stats = values.statsLines
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [value, label] = line.split("|").map((part) => part.trim());
        return { value: value ?? "", label: label ?? "" };
      })
      .filter((s) => s.value && s.label);

    onSave({
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
      more: values.more,
      stats,
      cardLabel: values.cardLabel,
      cardDescription: values.cardDescription,
      cardLinkLabel: values.cardLinkLabel,
      cardHref: values.cardHref,
      highlights: [],
      image: "",
      href: values.cardHref,
      expcount: 0,
    });
  }

  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{
        marginBottom: 24,
        paddingBottom: 24,
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <SectionHeading section={section} />

      <label>
        Title lines (one per line)
        <textarea
          rows={2}
          {...register("titleLines", { required: "Title is required" })}
          placeholder={"The Foundation of\nDigital Trust"}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Description (paragraph 1)
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
          placeholder="Cryptonexis Limited stands at the forefront of the UAE's evolving digital economy..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <label>
        Description (paragraph 2)
        <textarea
          rows={4}
          {...register("more")}
          placeholder="Our approach is built on three core pillars..."
        />
      </label>

      <label>
        Stats (one per line: VALUE | LABEL)
        <textarea
          rows={2}
          {...register("statsLines")}
          placeholder={"UAE | JURISDICTION\nRAK | ECONOMIC ZONE"}
        />
      </label>

      <h4>Licensing card</h4>

      <label>
        Card label
        <input {...register("cardLabel")} placeholder="LICENSING AUTHORITY" />
      </label>

      <label>
        Card description
        <textarea
          rows={3}
          {...register("cardDescription")}
          placeholder="Cryptonexis Limited is registered and regulated within the RAK Economic Zone..."
        />
      </label>

      <label>
        Card link label
        <input {...register("cardLinkLabel")} placeholder="REVIEW CERTIFICATION" />
      </label>

      <label>
        Card link URL
        <input {...register("cardHref")} placeholder="/about" />
      </label>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}
