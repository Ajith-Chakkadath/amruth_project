"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import {
  ADAM_CLINIC_CLIENTS_COMPLIANCE_ICONS,
  ADAM_CLINIC_CLIENTS_SECTOR_ICONS,
} from "@/data/adam-clinic-clients-icon-options";
import {
  adamClinicClientsComplianceDefaults,
  adamClinicClientsPageHeroDefaults,
  adamClinicClientsPartnerCtaDefaults,
  adamClinicClientsSectorsDefaults,
  adamClinicClientsTrustedByDefaults,
} from "@/data/adam-clinic-clients-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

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

export function ClientsSectorsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicClientsSectorsDefaults.title,
      titleAccent: (section.data.titleAccent as string) ?? adamClinicClientsSectorsDefaults.titleAccent,
      cards:
        ((section.data.cards as typeof adamClinicClientsSectorsDefaults.cards) ?? []).length > 0
          ? (section.data.cards as typeof adamClinicClientsSectorsDefaults.cards)
          : adamClinicClientsSectorsDefaults.cards,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, watch, setValue, formState: { isSubmitting } } =
    useForm({
      defaultValues,
    });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const watchedCards = watch("cards");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <label>
        Section title
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Underlined accent word
        <input {...register("titleAccent", { required: true })} />
      </label>

      <h4>Sector cards</h4>
      {fields.map((field, index) => {
        const layout = watchedCards?.[index]?.layout ?? "standard";
        const isFeatured = layout === "featured";
        return (
          <div
            key={field.id}
            className="admin-field-group"
            style={{ marginBottom: 24, paddingBottom: 16, borderBottom: "1px solid #e2e8f0" }}
          >
            <label>
              Layout
              <select {...register(`cards.${index}.layout` as const)}>
                <option value="featured">Featured (wide)</option>
                <option value="standard">Standard</option>
              </select>
            </label>
            <label>
              Style
              <select {...register(`cards.${index}.variant` as const)}>
                <option value="light">Light</option>
                <option value="dark">Dark navy</option>
              </select>
            </label>
            <label>
              Icon
              <select {...register(`cards.${index}.icon` as const)}>
                {ADAM_CLINIC_CLIENTS_SECTOR_ICONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Title
              <input {...register(`cards.${index}.title` as const, { required: true })} />
            </label>
            <label>
              Description
              <textarea rows={3} {...register(`cards.${index}.description` as const, { required: true })} />
            </label>
            {isFeatured ? (
              <>
                <label>
                  Bullet 1
                  <input {...register(`cards.${index}.bullets.0` as const)} />
                </label>
                <label>
                  Bullet 2
                  <input {...register(`cards.${index}.bullets.1` as const)} />
                </label>
                <label>
                  Bullet 3
                  <input {...register(`cards.${index}.bullets.2` as const)} />
                </label>
              </>
            ) : null}
            <ImageUploadField
              label={isFeatured ? "Side image" : "Thumbnail image (optional)"}
              value={(watchedCards?.[index]?.image as string) ?? ""}
              onChange={(value) =>
                setValue(`cards.${index}.image`, value, { shouldDirty: true })
              }
              folder={`sections/${section.type}`}
            />
            <input type="hidden" {...register(`cards.${index}.image` as const)} />
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" {...register(`cards.${index}.showFamilyDecor` as const)} />
              Show family decor (home healthcare)
            </label>
            <button type="button" onClick={() => remove(index)}>
              Remove card
            </button>
          </div>
        );
      })}
      <button
        type="button"
        onClick={() =>
          append({
            layout: "standard",
            variant: "light",
            icon: "hospital",
            title: "New sector",
            description: "",
            bullets: [],
            image: "",
          })
        }
        style={{ marginBottom: 16 }}
      >
        Add sector card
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

