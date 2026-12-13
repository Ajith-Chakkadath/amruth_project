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

type AboutCtaFormValues = {
  titleLines: string;
  description: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
};

function toAboutCtaDefaultValues(
  data: Record<string, unknown>,
): AboutCtaFormValues {
  const primaryAction = {
    ...adamClinicAboutCtaDefaults.primaryAction,
    ...((data.primaryAction as Record<string, unknown>) ?? {}),
  };
  const secondaryAction = {
    ...adamClinicAboutCtaDefaults.secondaryAction,
    ...((data.secondaryAction as Record<string, unknown>) ?? {}),
  };

  const titleLines = Array.isArray(data.title)
    ? (data.title as string[]).join("\n")
    : typeof data.title === "string"
      ? data.title
      : adamClinicAboutCtaDefaults.title;

  return {
    titleLines,
    description: (data.description as string) || adamClinicAboutCtaDefaults.description,
    primaryActionLabel: (primaryAction.label as string) || adamClinicAboutCtaDefaults.primaryAction.label,
    primaryActionHref: (primaryAction.href as string) || adamClinicAboutCtaDefaults.primaryAction.href,
    secondaryActionLabel:
      (secondaryAction.label as string) || adamClinicAboutCtaDefaults.secondaryAction.label,
    secondaryActionHref:
      (secondaryAction.href as string) || adamClinicAboutCtaDefaults.secondaryAction.href,
  };
}

export function AboutCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutCtaDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutCtaFormValues>({ defaultValues });

  function handleValid(values: AboutCtaFormValues) {
    const titleValue = values.titleLines.trim();
    onSave({
      title: titleValue.includes("\n")
        ? titleValue
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)
        : titleValue,
      description: values.description,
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
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Blue banner at the bottom of the About page with heading, description, and two
        buttons (Book Online Now and Contact Support).
      </p>

      <label>
        Heading
        <textarea
          rows={2}
          {...register("titleLines", { required: "Title is required" })}
          placeholder="Ready to prioritize your health?"
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
          placeholder="Join the thousands of patients who trust Adam Clinic LLC..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Primary button (white)</h4>
        <label>
          Label
          <input
            {...register("primaryActionLabel", {
              required: "Primary action label is required",
            })}
            placeholder="Book Online Now"
          />
          {errors.primaryActionLabel ? (
            <p className="admin-field-error">
              {errors.primaryActionLabel.message}
            </p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("primaryActionHref", {
              required: "Primary action href is required",
            })}
          />
          {errors.primaryActionHref ? (
            <p className="admin-field-error">
              {errors.primaryActionHref.message}
            </p>
          ) : null}
        </label>
      </div>

      <div>
        <h4>Secondary button (outline)</h4>
        <label>
          Label
          <input
            {...register("secondaryActionLabel", {
              required: "Secondary action label is required",
            })}
            placeholder="Contact Support"
          />
          {errors.secondaryActionLabel ? (
            <p className="admin-field-error">
              {errors.secondaryActionLabel.message}
            </p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("secondaryActionHref", {
              required: "Secondary action href is required",
            })}
          />
          {errors.secondaryActionHref ? (
            <p className="admin-field-error">
              {errors.secondaryActionHref.message}
            </p>
          ) : null}
        </label>
      </div>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}






