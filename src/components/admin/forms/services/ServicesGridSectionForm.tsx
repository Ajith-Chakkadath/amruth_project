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

type ServicesGridCardFormValue = {
  category: string;
  title: string;
  description: string;
  featuresLines: string;
  icon: string;
};

type ServicesGridFormValues = {
  cards: ServicesGridCardFormValue[];
};

function toServicesGridDefaultValues(
  data: Record<string, unknown>,
): ServicesGridFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
    cards:
      rawCards.length > 0
        ? rawCards.map((card) => ({
            category: (card.category as string) ?? "",
            title: (card.title as string) ?? "",
            description: (card.description as string) ?? "",
            featuresLines: Array.isArray(card.features)
              ? (card.features as string[]).join("\n")
              : "",
            icon: (card.icon as string) ?? "security",
          }))
        : [
            {
              category: "",
              title: "",
              description: "",
              featuresLines: "",
              icon: "security",
            },
          ],
  };
}

export function ServicesGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesGridDefaultValues(section.data),
    [section.data],
  );

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServicesGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });

  function handleValid(values: ServicesGridFormValues) {
    onSave({
      title: "",
      description: "",
      filters: ["ALL"],
      cards: values.cards.map((card) => ({
        category: card.category,
        title: card.title,
        description: card.description,
        features: card.featuresLines
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        cta: "",
        icon: card.icon,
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

      <p className="admin-field-hint">
        This section is fixed to the reference layout (2x2 capability cards).
      </p>

      <div className="admin-section-group">
        <h4>Service cards</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Category tag
              <input
                {...register(`cards.${index}.category`, {
                  required: "Category is required",
                })}
                placeholder="Threat Intel"
              />
            </label>
            <label>
              Title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Title is required",
                })}
                placeholder="CYBERSECURITY"
              />
            </label>
            <label>
              Description
              <textarea
                rows={4}
                {...register(`cards.${index}.description`, {
                  required: "Description is required",
                })}
                placeholder="Short capability description."
              />
            </label>
            <label>
              Features (one per line)
              <textarea
                rows={4}
                {...register(`cards.${index}.featuresLines`)}
                placeholder={"Zero Trust\nEdge Monitoring\nSOC Ops"}
              />
            </label>
            <label>
              Icon token
              <input
                {...register(`cards.${index}.icon`, {
                  required: "Icon token is required",
                })}
                placeholder="security"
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
            append({
              category: "",
              title: "",
              description: "",
              featuresLines: "",
              icon: "security",
            })
          }
        >
          Add card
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
