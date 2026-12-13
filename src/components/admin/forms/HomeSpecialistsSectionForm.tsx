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

export function HomeSpecialistsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? adamClinicHomeSpecialistsDefaults.eyebrow,
      title: (section.data.title as string) ?? adamClinicHomeSpecialistsDefaults.title,
      viewAllLabel:
        (section.data.viewAllLabel as string) ?? adamClinicHomeSpecialistsDefaults.viewAllLabel,
      viewAllHref: (section.data.viewAllHref as string) ?? adamClinicHomeSpecialistsDefaults.viewAllHref,
      doctors:
        ((section.data.doctors as SpecialistItem[]) ?? []).length > 0
          ? (section.data.doctors as SpecialistItem[]).map((doctor) => ({
              name: doctor.name ?? "",
              specialty: doctor.specialty ?? "",
              image: doctor.image ?? "",
            }))
          : adamClinicHomeSpecialistsDefaults.doctors,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "doctors" });
  const doctors = watch("doctors");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Light section with four doctor cards, portrait images, and a link to the full doctors page.
      </p>

      <label>
        Eyebrow label
        <input {...register("eyebrow", { required: true })} placeholder="OUR TEAM" />
      </label>
      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="Meet Our Specialists" />
      </label>
      <label>
        View all link label
        <input {...register("viewAllLabel", { required: true })} placeholder="View All Doctors" />
      </label>
      <label>
        View all link URL
        <input {...register("viewAllHref", { required: true })} placeholder="/doctors" />
      </label>

      <h4>Specialist cards</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <label>
            Name
            <input {...register(`doctors.${index}.name` as const, { required: true })} />
          </label>
          <label>
            Specialty
            <input {...register(`doctors.${index}.specialty` as const, { required: true })} />
          </label>
          <input type="hidden" {...register(`doctors.${index}.image` as const)} />
          <ImageUploadField
            label="Portrait image"
            value={doctors?.[index]?.image ?? ""}
            onChange={(value) =>
              setValue(`doctors.${index}.image`, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
          />
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove specialist
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ name: "", specialty: "", image: "" })}
        style={{ marginBottom: 16 }}
      >
        Add specialist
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

