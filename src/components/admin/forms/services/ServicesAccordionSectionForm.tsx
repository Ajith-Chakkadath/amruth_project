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

type ServicesAccordionCardFormValue = {
  title: string;
  description: string;
  category: string;
  icon: string;
  iconImage: string;
  pointsLines: string;
};

type ServicesAccordionFormValues = {
  cards: ServicesAccordionCardFormValue[];
};

function toServicesAccordionDefaultValues(
  data: Record<string, unknown>,
): ServicesAccordionFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
    cards:
      rawCards.length > 0
        ? rawCards.map((card) => ({
            title: (card.title as string) ?? "",
            description: (card.description as string) ?? "",
            category: (card.category as string) ?? "",
            icon: (card.icon as string) ?? "",
            iconImage: (card.iconImage as string) ?? "",
            pointsLines: Array.isArray(card.points)
              ? (card.points as string[]).join("\n")
              : "",
          }))
        : [{ title: "", description: "", category: "", icon: "", iconImage: "", pointsLines: "" }],
  };
}

export function ServicesAccordionSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesAccordionDefaultValues(section.data),
    [section.data],
  );
  const {
    control,
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServicesAccordionFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const cards = watch("cards");

  function handleValid(values: ServicesAccordionFormValues) {
    onSave({
      cards: values.cards.map((card) => ({
        title: card.title,
        description: card.description,
        category: card.category,
        icon: card.icon || undefined,
        iconImage: card.iconImage,
        points: card.pointsLines
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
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

      <div className="admin-section-group">
        <h4>Accordion items</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Item title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Item title is required",
                })}
              />
            </label>
            <label>
              Item description
              <textarea
                rows={4}
                {...register(`cards.${index}.description`, {
                  required: "Item description is required",
                })}
              />
            </label>
            <label>
              Category
              <input {...register(`cards.${index}.category`)} />
            </label>
            <label>
              Icon
              <Controller
                control={control}
                name={`cards.${index}.icon`}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) => field.onChange(typeof val === "string" ? val : "")}
                  />
                )}
              />
            </label>
            <label>
              Bullet points (one per line)
              <textarea rows={4} {...register(`cards.${index}.pointsLines`)} />
            </label>
            <label>
              Item image
              <input type="hidden" {...register(`cards.${index}.iconImage`)} />
              <ImageUploadField
                label="Item image URL"
                value={cards?.[index]?.iconImage ?? ""}
                onChange={(value) =>
                  setValue(`cards.${index}.iconImage`, value, {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
                folder={`sections/${section.type}/cards`}
                placeholder="/home/hero-bg.jpg"
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove item
            </button>
            {errors.cards?.[index]?.title ? (
              <p className="admin-field-error">{errors.cards[index]?.title?.message}</p>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              title: "",
              description: "",
              category: "",
              icon: "",
              iconImage: "",
              pointsLines: "",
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
