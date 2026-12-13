"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import HomeInstitutionIcon from "@/components/sections/home/HomeInstitutionIcon";
import HomeWhyChooseIcon from "@/components/sections/home/HomeWhyChooseIcon";
import { ADAM_CLINIC_INSTITUTION_ICON_OPTIONS } from "@/data/adam-clinic-home-icon-options";
import { ADAM_CLINIC_HOME_WHY_CHOOSE_ICON_OPTIONS } from "@/data/adam-clinic-home-why-icon-options";
import {
  adamClinicHomeAboutDefaults,
  adamClinicHomeProductsDefaults,
  adamClinicHomeQuickInquiryDefaults,
  adamClinicHomeServicesDefaults,
  adamClinicHomeSpecialistsDefaults,
  adamClinicHomeTestimonialsDefaults,
  adamClinicHomeTrustedByDefaults,
  adamClinicHomeWhyChooseDefaults,
} from "@/data/adam-clinic-home-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

const CATEGORY_THEMES = ["pharma", "equipment", "surgical", "consumables"] as const;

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




type ServiceItem = {
  title: string;
  description: string;
  image: string;
  href: string;
  linkLabel: string;
};




type SpecialistItem = { name: string; specialty: string; image: string };




type CategoryItem = {
  layout: "tall" | "wide" | "small";
  title: string;
  description: string;
  image: string;
  theme: (typeof CATEGORY_THEMES)[number];
};










type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};

export function HomeWhyChooseSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? adamClinicHomeWhyChooseDefaults.eyebrow,
      title: (section.data.title as string) ?? adamClinicHomeWhyChooseDefaults.title,
      description: (section.data.description as string) ?? adamClinicHomeWhyChooseDefaults.description,
      image: (section.data.image as string) ?? "",
      items:
        (section.data.items as typeof adamClinicHomeWhyChooseDefaults.items) ??
        adamClinicHomeWhyChooseDefaults.items,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const image = watch("image");
  const items = watch("items");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Eyebrow label
        <input {...register("eyebrow", { required: true })} placeholder="WHY ADAM CLINIC" />
      </label>
      <label>
        Title
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>

      <input type="hidden" {...register("image")} />
      <ImageUploadField
        label="Featured image (optional)"
        value={image}
        onChange={(value) => setValue("image", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Leave empty for default illustration"
      />

      <h4>Features</h4>
      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        Default icons match the site design: verified seal, clock, side-view microscope, and
        medical shield. Use the icon picker below to choose from the full library — previews
        match the live home page.
      </p>
      {fields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <input type="hidden" {...register(`items.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={items?.[index]?.icon}
              onChange={(icon) =>
                setValue(`items.${index}.icon`, icon, { shouldDirty: true })
              }
              options={ADAM_CLINIC_HOME_WHY_CHOOSE_ICON_OPTIONS}
              fallbackKey="certifiedExperts"
              renderIcon={(name, className) => (
                <HomeWhyChooseIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Title
            <input {...register(`items.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Description (optional, not shown on site)
            <textarea rows={2} {...register(`items.${index}.description` as const)} />
          </label>
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          append({ icon: "certifiedExperts", title: "", description: "" })
        }
      >
        Add feature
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

