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

export function ServicesSpecializedSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicServicesSpecializedDefaults.title,
      items:
        ((section.data.items as typeof adamClinicServicesSpecializedDefaults.items) ?? []).length > 0
          ? (section.data.items as typeof adamClinicServicesSpecializedDefaults.items)
          : adamClinicServicesSpecializedDefaults.items,
      tiles:
        ((section.data.tiles as typeof adamClinicServicesSpecializedDefaults.tiles) ?? []).length === 4
          ? (section.data.tiles as typeof adamClinicServicesSpecializedDefaults.tiles)
          : adamClinicServicesSpecializedDefaults.tiles,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields: itemFields } = useFieldArray({ control, name: "items" });
  const tiles = watch("tiles");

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

      <h4>Text blocks</h4>
      {itemFields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <label>
            Accent
            <select {...register(`items.${index}.accent` as const)}>
              {ACCENT_OPTIONS.map((accent) => (
                <option key={accent} value={accent}>
                  {accent}
                </option>
              ))}
            </select>
          </label>
          <label>
            Title
            <input {...register(`items.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Description
            <textarea rows={2} {...register(`items.${index}.description` as const, { required: true })} />
          </label>
        </div>
      ))}

      <h4>Grid tiles (4 required)</h4>
      {tiles?.map((tile, index) => (
        <div key={`tile-${index}`} className="admin-field-group">
          <p className="admin-muted">Tile {index + 1}</p>
          <input type="hidden" {...register(`tiles.${index}.variant` as const)} />
          <p>
            <strong>Variant:</strong> {tile.variant}
          </p>
          {tile.variant === "stat" || tile.variant === "product" ? (
            <>
              <input type="hidden" {...register(`tiles.${index}.icon` as const)} />
              <label>
                <span className="admin-field-label">Icon</span>
                <AdamClinicHomeIconPicker
                  value={tiles[index]?.icon}
                  onChange={(icon) =>
                    setValue(`tiles.${index}.icon`, icon, { shouldDirty: true })
                  }
                  options={ADAM_CLINIC_SERVICES_TILE_ICONS}
                  fallbackKey="microscope"
                  renderIcon={(name, className) => (
                    <ServicesCapabilityIcon name={name} className={className} />
                  )}
                />
              </label>
            </>
          ) : null}
          {tile.variant === "stat" ? (
            <>
              <label>
                Value
                <input {...register(`tiles.${index}.value` as const)} />
              </label>
              <label>
                Label
                <input {...register(`tiles.${index}.label` as const)} />
              </label>
            </>
          ) : null}
          {tile.variant === "product" ? (
            <>
              <label>
                Title
                <input {...register(`tiles.${index}.title` as const)} />
              </label>
              <label>
                Label
                <input {...register(`tiles.${index}.label` as const)} />
              </label>
            </>
          ) : null}
          {tile.variant === "image" || tile.variant === "brand" ? (
            <>
              <input type="hidden" {...register(`tiles.${index}.image` as const)} />
              <ImageUploadField
                label={tile.variant === "image" ? "Photo" : "Logo"}
                value={tiles[index]?.image ?? ""}
                onChange={(value) =>
                  setValue(`tiles.${index}.image`, value, { shouldDirty: true })
                }
                folder={`sections/${section.type}`}
              />
            </>
          ) : null}
          {tile.variant === "brand" ? (
            <>
              <label>
                Brand line
                <input {...register(`tiles.${index}.brandLine` as const)} />
              </label>
              <label>
                Brand subtext
                <input {...register(`tiles.${index}.brandSub` as const)} />
              </label>
            </>
          ) : null}
        </div>
      ))}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}

