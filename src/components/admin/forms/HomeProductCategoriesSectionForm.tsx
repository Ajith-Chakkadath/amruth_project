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

export function HomeProductCategoriesSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicHomeProductsDefaults.title,
      categories:
        ((section.data.categories as CategoryItem[]) ?? []).length >= 4
          ? (section.data.categories as CategoryItem[]).slice(0, 4).map((cat) => ({
              layout: cat.layout ?? "small",
              title: cat.title ?? "",
              description: cat.description ?? "",
              image: cat.image ?? "",
              theme: cat.theme ?? "pharma",
            }))
          : adamClinicHomeProductsDefaults.categories,
    }),
    [section.data],
  );

  const { register, setValue, watch, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const categories = watch("categories");

  function handleValid(values: typeof defaultValues) {
    onSave(values);
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="Product Categories" />
      </label>

      <h4>Category cards (4 required for layout)</h4>
      {categories?.map((_, index) => (
        <div key={index} style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <p className="admin-muted">Card {index + 1}</p>
          <label>
            Layout
            <select {...register(`categories.${index}.layout` as const)}>
              <option value="tall">Tall (left column)</option>
              <option value="wide">Wide (top right)</option>
              <option value="small">Small (bottom row)</option>
            </select>
          </label>
          <label>
            Theme
            <select {...register(`categories.${index}.theme` as const)}>
              {CATEGORY_THEMES.map((theme) => (
                <option key={theme} value={theme}>
                  {theme}
                </option>
              ))}
            </select>
          </label>
          <label>
            Title
            <input {...register(`categories.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Description (optional for small cards)
            <textarea rows={2} {...register(`categories.${index}.description` as const)} />
          </label>
          <input type="hidden" {...register(`categories.${index}.image` as const)} />
          <ImageUploadField
            label="Background image (optional)"
            value={categories[index]?.image ?? ""}
            onChange={(value) =>
              setValue(`categories.${index}.image`, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
            placeholder="Leave empty for theme gradient"
          />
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

