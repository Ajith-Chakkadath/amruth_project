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

type ProjectsIntegrityItemFormValue = {
  icon: string;
  title: string;
  description: string;
};

type ProjectsIntegrityFormValues = {
  heading: string;
  description: string;
  items: ProjectsIntegrityItemFormValue[];
};

function toProjectsIntegrityDefaultValues(data: Record<string, unknown>): ProjectsIntegrityFormValues {
  const items = Array.isArray(data.items) ? (data.items as Record<string, unknown>[]) : [];
  return {
    heading: (data.heading as string) ?? "",
    description: (data.description as string) ?? "",
    items:
      items.length > 0
        ? items.map((item) => ({
            icon: (item.icon as string) ?? "verified",
            title: (item.title as string) ?? "",
            description: (item.description as string) ?? "",
          }))
        : [
            {
              icon: "verified",
              title: "",
              description: "",
            },
          ],
  };
}

export function ProjectsIntegritySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toProjectsIntegrityDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectsIntegrityFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ProjectsIntegrityFormValues) {
    onSave({
      heading: values.heading.trim(),
      description: values.description.trim(),
      items: values.items
        .map((item) => ({
          icon: item.icon.trim() || "verified",
          title: item.title.trim(),
          description: item.description.trim(),
        }))
        .filter((item) => item.title || item.description),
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
        Section heading
        <input {...register("heading", { required: "Heading is required" })} />
        {errors.heading ? (
          <p className="admin-field-error">{errors.heading.message}</p>
        ) : null}
      </label>

      <label>
        Section description
        <textarea rows={3} {...register("description", { required: "Description is required" })} />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div className="admin-section-group">
        <h4>Integrity items</h4>
        <FieldHint>Open the icon dropdown to pick the logo shown on the Projects page.</FieldHint>

        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <h5 style={{ margin: "0 0 12px" }}>Item {index + 1}</h5>

            <div>
              <span className="admin-field-label">Icon</span>
              <Controller
                control={control}
                name={`items.${index}.icon`}
                rules={{ required: "Icon is required" }}
                render={({ field: iconField }) => (
                  <ProjectsIntegrityIconPicker
                    value={iconField.value}
                    onChange={iconField.onChange}
                  />
                )}
              />
            </div>

            <label>
              Title
              <input
                {...register(`items.${index}.title`, { required: "Title is required" })}
                placeholder="Licensed and compliant"
              />
              {errors.items?.[index]?.title ? (
                <p className="admin-field-error">{errors.items[index]?.title?.message}</p>
              ) : null}
            </label>

            <label>
              Description
              <textarea
                rows={3}
                {...register(`items.${index}.description`, { required: "Description is required" })}
              />
              {errors.items?.[index]?.description ? (
                <p className="admin-field-error">{errors.items[index]?.description?.message}</p>
              ) : null}
            </label>

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove item
            </button>
          </div>
        ))}

        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              icon: "verified",
              title: "",
              description: "",
            })
          }
        >
          Add item
        </button>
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






