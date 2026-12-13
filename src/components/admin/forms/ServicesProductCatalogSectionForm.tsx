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

export function ServicesProductCatalogSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicServicesProductCatalogDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicServicesProductCatalogDefaults.description,
      filters:
        ((section.data.filters as typeof adamClinicServicesProductCatalogDefaults.filters) ?? [])
          .length > 0
          ? (section.data.filters as typeof adamClinicServicesProductCatalogDefaults.filters)
          : adamClinicServicesProductCatalogDefaults.filters,
      products:
        ((section.data.products as typeof adamClinicServicesProductCatalogDefaults.products) ?? [])
          .length > 0
          ? (section.data.products as typeof adamClinicServicesProductCatalogDefaults.products)
          : adamClinicServicesProductCatalogDefaults.products,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields: filterFields, append: appendFilter, remove: removeFilter } = useFieldArray({
    control,
    name: "filters",
  });
  const { fields: productFields, append: appendProduct, remove: removeProduct } = useFieldArray({
    control,
    name: "products",
  });
  const filters = watch("filters");
  const products = watch("products");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Optional section heading above the grid. Leave blank to show only the category tabs and
        service cards.
      </p>
      <label>
        Title (optional)
        <input {...register("title")} />
      </label>
      <label>
        Description (optional)
        <textarea rows={2} {...register("description")} />
      </label>

      <h4>Category filters</h4>
      {filterFields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <label>
            Filter ID (e.g. all, diagnostics)
            <input {...register(`filters.${index}.id` as const, { required: true })} />
          </label>
          <label>
            Label
            <input {...register(`filters.${index}.label` as const, { required: true })} />
          </label>
          {filterFields.length > 1 ? (
            <button type="button" onClick={() => removeFilter(index)}>
              Remove filter
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() => appendFilter({ id: "", label: "" })}
        style={{ marginBottom: 16 }}
      >
        Add filter
      </button>

      <h4>Service cards</h4>
      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        Default icons match the reference: stethoscope, child face, heart with pulse, microscope,
        scalpel, pharmacy cross, rehab clock, and mental health. Search the picker for 100+ icons
        — previews match the live services page.
      </p>
      {productFields.map((field, index) => (
        <div key={field.id} className="admin-field-group" style={{ marginBottom: 20 }}>
          <label>
            Title
            <input {...register(`products.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Description
            <textarea rows={3} {...register(`products.${index}.description` as const)} />
          </label>
          <input type="hidden" {...register(`products.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={products?.[index]?.icon}
              onChange={(icon) =>
                setValue(`products.${index}.icon`, icon, { shouldDirty: true })
              }
              options={ADAM_CLINIC_SERVICES_CATALOG_ICON_OPTIONS}
              fallbackKey="stethoscope"
              renderIcon={(name, className) => (
                <ServicesCapabilityIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Category filter
            <select {...register(`products.${index}.filterId` as const)}>
              {(filters ?? []).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label} ({f.id})
                </option>
              ))}
            </select>
          </label>
          <input type="hidden" {...register(`products.${index}.image` as const)} />
          <ImageUploadField
            label="Card image"
            value={products?.[index]?.image ?? ""}
            onChange={(value) =>
              setValue(`products.${index}.image`, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
          />
          <label>
            Book button label
            <input
              {...register(`products.${index}.buttonLabel` as const)}
              placeholder="Book Appointment"
            />
          </label>
          <label>
            Book button link
            <input
              {...register(`products.${index}.buttonHref` as const)}
              placeholder="/contact?apply=1"
            />
          </label>
          <button type="button" onClick={() => removeProduct(index)}>
            Remove service
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          appendProduct({
            icon: "stethoscope",
            title: "",
            description: "",
            filterId: filters?.[0]?.id ?? "all",
            image: "",
            buttonLabel: "Book Appointment",
            buttonHref: "/contact?apply=1",
          })
        }
        style={{ marginBottom: 16 }}
      >
        Add service card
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

