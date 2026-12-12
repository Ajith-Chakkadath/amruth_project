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

type AboutFrameworkPillarFormValue = {
  letter: string;
  title: string;
  description: string;
};

type AboutFrameworkFormValues = {
  title: string;
  description: string;
  pillars: AboutFrameworkPillarFormValue[];
};

function toAboutFrameworkDefaultValues(
  data: Record<string, unknown>,
): AboutFrameworkFormValues {
  const rawPillars = Array.isArray(data.pillars)
    ? (data.pillars as Record<string, unknown>[])
    : [];

  const fallbackPillars: AboutFrameworkPillarFormValue[] = [
    { letter: "O", title: "Operational Excellence", description: "" },
    { letter: "N", title: "Next-Gen Learning", description: "" },
    { letter: "E", title: "Entrepreneurial Growth", description: "" },
  ];

  return {
    title: (data.title as string) ?? "The O.N.E Framework",
    description: (data.description as string) ?? "",
    pillars:
      rawPillars.length > 0
        ? rawPillars.map((item) => ({
            letter: (item.letter as string) ?? "",
            title: (item.title as string) ?? "",
            description: (item.description as string) ?? "",
          }))
        : fallbackPillars,
  };
}

export function AboutFrameworkSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutFrameworkDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AboutFrameworkFormValues>({ defaultValues });
  const { fields } = useFieldArray({ control, name: "pillars" });

  function handleValid(values: AboutFrameworkFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      pillars: values.pillars.map((pillar) => ({
        letter: pillar.letter.trim(),
        title: pillar.title.trim(),
        description: pillar.description.trim(),
      })),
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
        Framework Title
        <input {...register("title", { required: true })} />
      </label>

      <label>
        Framework Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>

      <div>
        <h4>Framework Pillars (O, N, E)</h4>
        {fields.map((field, index) => (
          <div
            key={field.id}
            style={{
              marginBottom: 16,
              padding: 16,
              border: "1px solid #e2e8f0",
              borderRadius: 12,
            }}
          >
            <label>
              Letter
              <input {...register(`pillars.${index}.letter`, { required: true })} />
            </label>
            <label>
              Title
              <input {...register(`pillars.${index}.title`, { required: true })} />
            </label>
            <label>
              Description
              <textarea
                rows={4}
                {...register(`pillars.${index}.description`, { required: true })}
              />
            </label>
          </div>
        ))}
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
