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

type IndustriesGridItemFormValue = {
  icon: string;
  title: string;
  description: string;
};

type IndustriesGridFormValues = {
  title: string;
  description: string;
  items: IndustriesGridItemFormValue[];
  partnerTitle: string;
  partnerDescription: string;
  partnerHref: string;
};

function toIndustriesGridDefaultValues(
  data: Record<string, unknown>,
): IndustriesGridFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : [];
  const partnerCard = ((data.partnerCard as Record<string, unknown>) ??
    {}) as Record<string, unknown>;

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
            icon: (item.icon as string) ?? "SquareCode",
            title: (item.title as string) ?? "",
            description: (item.description as string) ?? "",
          }))
        : [
            {
              icon: "SquareCode",
              title: "",
              description: "",
            },
          ],
    partnerTitle: (partnerCard.title as string) ?? "",
    partnerDescription: (partnerCard.description as string) ?? "",
    partnerHref: (partnerCard.href as string) ?? "/contact",
  };
}

export function IndustriesGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIndustriesGridDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IndustriesGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: IndustriesGridFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      items: values.items.map((item) => ({
        icon: item.icon,
        title: item.title,
        description: item.description,
      })),
      partnerCard: {
        title: values.partnerTitle,
        description: values.partnerDescription,
        href: values.partnerHref,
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

      <label>
        Section title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Section description
        <textarea
          rows={3}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Industry cards</h4>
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
              Icon
              <Controller
                control={control}
                name={`items.${index}.icon`}
                defaultValue=""
                rules={{ required: true }}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) =>
                      field.onChange(typeof val === "string" ? val : "")
                    }
                  />
                )}
              />
            </label>
            <label>
              Title
              <input
                {...register(`items.${index}.title`, { required: true })}
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                {...register(`items.${index}.description`, { required: true })}
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove card
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({ icon: "SquareCode", title: "", description: "" })
          }
        >
          Add card
        </button>
      </div>

      <div>
        <h4>Partner card</h4>
        <label>
          Title
          <input
            {...register("partnerTitle", {
              required: "Partner title is required",
            })}
          />
          {errors.partnerTitle ? (
            <p className="admin-field-error">{errors.partnerTitle.message}</p>
          ) : null}
        </label>
        <label>
          Description
          <textarea
            rows={3}
            {...register("partnerDescription", {
              required: "Partner description is required",
            })}
          />
          {errors.partnerDescription ? (
            <p className="admin-field-error">
              {errors.partnerDescription.message}
            </p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("partnerHref", {
              required: "Partner href is required",
            })}
          />
          {errors.partnerHref ? (
            <p className="admin-field-error">{errors.partnerHref.message}</p>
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






