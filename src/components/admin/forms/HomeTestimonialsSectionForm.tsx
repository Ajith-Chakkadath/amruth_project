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

export function HomeTestimonialsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? adamClinicHomeTestimonialsDefaults.eyebrow,
      title: (section.data.title as string) ?? adamClinicHomeTestimonialsDefaults.title,
      items:
        ((section.data.items as TestimonialItem[]) ?? []).length > 0
          ? (section.data.items as TestimonialItem[]).map((item) => ({
              quote: item.quote ?? "",
              name: item.name ?? "",
              role: item.role ?? "Patient",
              rating: item.rating ?? 5,
            }))
          : adamClinicHomeTestimonialsDefaults.items,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Dark navy section with three patient review cards — star rating, quote, name, and role.
        Initials on avatars are generated from the patient name.
      </p>

      <label>
        Eyebrow label
        <input {...register("eyebrow", { required: true })} placeholder="TESTIMONIALS" />
      </label>
      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="What Our Patients Say" />
      </label>

      <h4>Testimonial cards</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <label>
            Star rating (1–5)
            <input
              type="number"
              min={1}
              max={5}
              {...register(`items.${index}.rating` as const, { valueAsNumber: true, required: true })}
            />
          </label>
          <label>
            Quote
            <textarea rows={3} {...register(`items.${index}.quote` as const, { required: true })} />
          </label>
          <label>
            Patient name
            <input {...register(`items.${index}.name` as const, { required: true })} />
          </label>
          <label>
            Role
            <input {...register(`items.${index}.role` as const)} placeholder="Patient" />
          </label>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove testimonial
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ quote: "", name: "", role: "Patient", rating: 5 })}
        style={{ marginBottom: 16 }}
      >
        Add testimonial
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

