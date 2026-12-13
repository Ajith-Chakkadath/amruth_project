"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";
import { ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS } from "@/data/adam-clinic-services-catalog-icon-options";
import { ADAM_CLINIC_SERVICES_TILE_ICONS } from "@/data/adam-clinic-services-icon-options";
import {
  adamClinicServicesCapabilityCardsDefaults,
  adamClinicServicesPageHeroDefaults,
  adamClinicServicesProductCatalogDefaults,
  adamClinicServicesRegulatoryDefaults,
  adamClinicServicesSpecializedDefaults,
  adamClinicServicesFooterDefaults,
  adamClinicServicesPageCtaDefaults,
} from "@/data/adam-clinic-services-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

const ACCENT_OPTIONS = ["teal", "blue"] as const;
function SectionHeading({ section }: { section: SectionFormProps["section"] }) {
  return (
    <h3>
      {section.type}{" "}
      <span className="admin-muted" style={{ fontWeight: 400 }}>
        (order {section.order}, id {section.id})
      </span>
    </h3>
  );
}
















type FooterLink = { label: string; href: string };




function resolveCtaTitle(data: Record<string, unknown>) {
  const title = data.title;
  if (typeof title === "string") return title;
  if (Array.isArray(title)) return title.join("\n");
  return adamClinicServicesPageCtaDefaults.title;
}

export function ServicesCapabilityCardsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      cards:
        ((section.data.cards as typeof adamClinicServicesCapabilityCardsDefaults.cards) ?? [])
          .length > 0
          ? (section.data.cards as typeof adamClinicServicesCapabilityCardsDefaults.cards)
          : adamClinicServicesCapabilityCardsDefaults.cards,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const cards = watch("cards");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <h4>Service cards</h4>
      {fields.map((field, cardIndex) => (
        <div key={field.id} className="admin-field-group" style={{ marginBottom: 20 }}>
          <input type="hidden" {...register(`cards.${cardIndex}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={cards?.[cardIndex]?.icon}
              onChange={(icon) =>
                setValue(`cards.${cardIndex}.icon`, icon, { shouldDirty: true })
              }
              options={ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS}
              fallbackKey="pill"
              renderIcon={(name, className) => (
                <ServicesCapabilityIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Title
            <input {...register(`cards.${cardIndex}.title` as const, { required: true })} />
          </label>
          <label>
            Description
            <textarea rows={3} {...register(`cards.${cardIndex}.description` as const, { required: true })} />
          </label>
          <input type="hidden" {...register(`cards.${cardIndex}.image` as const)} />
          <ImageUploadField
            label="Card image"
            value={cards?.[cardIndex]?.image ?? ""}
            onChange={(value) =>
              setValue(`cards.${cardIndex}.image`, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
            placeholder="Upload card photo"
          />
          <p className="admin-muted">Features (one per line in list below)</p>
          {(cards?.[cardIndex]?.features ?? []).map((_, featureIndex) => (
            <label key={`${field.id}-f-${featureIndex}`}>
              Feature {featureIndex + 1}
              <input
                {...register(`cards.${cardIndex}.features.${featureIndex}` as const, {
                  required: true,
                })}
              />
            </label>
          ))}
          <button
            type="button"
            onClick={() => {
              const next = [...(cards?.[cardIndex]?.features ?? []), ""];
              setValue(`cards.${cardIndex}.features`, next, { shouldDirty: true });
            }}
          >
            Add feature
          </button>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(cardIndex)}>
              Remove card
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          append({
            icon: "pill",
            title: "",
            description: "",
            image: "",
            features: ["", ""],
          })
        }
        style={{ marginBottom: 16 }}
      >
        Add card
      </button>
      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}

