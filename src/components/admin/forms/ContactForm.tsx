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

type ContactFormValues = {
  headline: string;
  subtext: string;
};

function toContactDefaultValues(
  data: Record<string, unknown>,
): ContactFormValues {
  return {
    headline: (data.headline as string) ?? "",
    subtext: (data.subtext as string) ?? "",
  };
}

export function ContactSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toContactDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ defaultValues });

  function handleValid(values: ContactFormValues) {
    onSave({
      headline: values.headline,
      subtext: values.subtext,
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
        Headline
        <input
          {...register("headline", { required: "Headline is required" })}
        />
        {errors.headline ? (
          <p className="admin-field-error">{errors.headline.message}</p>
        ) : null}
      </label>

      <label>
        Subtext
        <textarea
          rows={4}
          {...register("subtext", { required: "Subtext is required" })}
        />
        {errors.subtext ? (
          <p className="admin-field-error">{errors.subtext.message}</p>
        ) : null}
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






