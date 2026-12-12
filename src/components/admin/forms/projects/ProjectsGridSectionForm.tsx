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

type ProjectsGridItemFormValue = {
  category: string;
  title: string;
  image: string;
  imageAlt: string;
};

type ProjectsGridFormValues = {
  items: ProjectsGridItemFormValue[];
};

function toProjectsGridDefaultValues(data: Record<string, unknown>): ProjectsGridFormValues {
  const items = Array.isArray(data.items) ? (data.items as Record<string, unknown>[]) : [];
  return {
    items:
      items.length > 0
        ? items.map((item) => ({
            category: (item.category as string) ?? "",
            title: (item.title as string) ?? "",
            image: (item.image as string) ?? "",
            imageAlt: (item.imageAlt as string) ?? "",
          }))
        : [{ category: "", title: "", image: "", imageAlt: "" }],
  };
}

export function ProjectsGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toProjectsGridDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectsGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const watchedItems = useWatch({ control, name: "items" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ProjectsGridFormValues) {
    onSave({
      items: values.items
        .map((item) => ({
          category: item.category.trim(),
          title: item.title.trim(),
          image: item.image.trim(),
          imageAlt: item.imageAlt.trim() || undefined,
        }))
        .filter((item) => item.category || item.title || item.image),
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

      <div className="admin-section-group">
        <h4>Portfolio grid items</h4>
        <FieldHint>
          Each card appears in the 3Ã2 portfolio grid on the Projects page. Upload an image for
          every project.
        </FieldHint>

        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <h5 style={{ margin: "0 0 12px" }}>Project {index + 1}</h5>

            <label>
              Category
              <input
                {...register(`items.${index}.category`, {
                  required: "Category is required",
                })}
                placeholder="Real Estate"
              />
              {errors.items?.[index]?.category ? (
                <p className="admin-field-error">{errors.items[index]?.category?.message}</p>
              ) : null}
            </label>

            <label>
              Project title
              <input
                {...register(`items.${index}.title`, {
                  required: "Title is required",
                })}
                placeholder="RAK Waterfront Series"
              />
              {errors.items?.[index]?.title ? (
                <p className="admin-field-error">{errors.items[index]?.title?.message}</p>
              ) : null}
            </label>

            <input type="hidden" {...register(`items.${index}.image`, { required: true })} />
            <ImageUploadField
              label="Project image"
              value={watchedItems?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`items.${index}.image`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/items`}
              placeholder="/projects/rak-waterfront.jpg"
            />
            {errors.items?.[index]?.image ? (
              <p className="admin-field-error">{errors.items[index]?.image?.message}</p>
            ) : null}

            <label>
              Image alt text
              <input
                {...register(`items.${index}.imageAlt`)}
                placeholder="Describe the project image for accessibility and SEO"
              />
              <FieldHint>
                Leave blank to auto-generate from project title and category.
              </FieldHint>
            </label>

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove project
            </button>
          </div>
        ))}

        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              category: "",
              title: "",
              image: "",
              imageAlt: "",
            })
          }
        >
          Add project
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
