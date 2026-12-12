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

type ServiceCardFormValue = {
  icon: string;
  title: string;
  description: string;
  category: string;
  iconImage: string;
};

type ServicesFormValues = {
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage: string;
  cards: ServiceCardFormValue[];
};

function toServicesDefaultValues(
  data: Record<string, unknown>,
): ServicesFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
    eyebrow: (data.eyebrow as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    backgroundImage: (data.backgroundImage as string) ?? "",
    cards:
      rawCards.length > 0
        ? rawCards.map((card) => ({
            icon: (card.icon as string) ?? "spark",
            title: (card.title as string) ?? "",
            description: (card.description as string) ?? "",
            category: (card.category as string) ?? "",
            iconImage: (card.iconImage as string) ?? "",
          }))
        : [{ icon: "spark", title: "", description: "", category: "", iconImage: "" }],
  };
}

export function ServicesSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServicesFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const iconOptionLabels: Record<string, string> = {
    shield: "Cybersecurity (shield)",
    nodes: "Data & Cloud (network)",
    terminal: "Software & Development (terminal)",
    sync: "Consulting & Training (sync)",
    security: "Security",
    online: "Cloud / online",
    innovation: "Innovation",
    corporate: "Corporate",
  };

  function handleValid(values: ServicesFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      backgroundImage: values.backgroundImage,
      cards: values.cards.map((card) => ({
        icon: card.icon,
        title: card.title,
        description: card.description,
        category: card.category,
        iconImage: card.iconImage,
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
        Eyebrow
        <input
          {...register("eyebrow", { required: "Eyebrow is required" })}
          placeholder="OUR CAPABILITIES"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
          placeholder="CORE PILLARS"
        />
        <FieldHint>Main heading for this services block.</FieldHint>
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
          placeholder="Briefly describe your service offering and value."
        />
        <FieldHint>Use a short summary that supports the heading.</FieldHint>
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div className="admin-section-group">
        <h4>Service cards</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Card title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Card title is required",
                })}
                placeholder="Business Setup"
              />
              <FieldHint>Short name of this service card.</FieldHint>
            </label>
            <label>
              Card description
              <textarea
                rows={3}
                {...register(`cards.${index}.description`, {
                  required: "Card description is required",
                })}
                placeholder="Describe what this service includes."
              />
              <FieldHint>1-2 lines explaining this service.</FieldHint>
            </label>
            <label>
              Icon
              <Controller
                control={control}
                name={`cards.${index}.icon`}
                rules={{ required: "Icon is required" }}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) => field.onChange(val)}
                    options={HOME_SERVICE_CARD_ICON_OPTIONS}
                  />
                )}
              />
              <FieldHint>
                {`Choose an icon: ${HOME_SERVICE_CARD_ICON_OPTIONS.map(
                  (key) => iconOptionLabels[key] ?? key,
                ).join(", ")}.`}
              </FieldHint>
              {errors.cards?.[index]?.icon ? (
                <p className="admin-field-error">
                  {errors.cards[index]?.icon?.message}
                </p>
              ) : null}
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
              icon: "security",
              title: "",
              description: "",
              category: "",
              iconImage: "",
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
