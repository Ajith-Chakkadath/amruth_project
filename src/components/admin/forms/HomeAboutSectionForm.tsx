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

export function HomeAboutSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? "",
      description: (section.data.description as string) ?? "",
      description2: (section.data.description2 as string) ?? "",
      image: (section.data.image as string) ?? "",
      missionTitle: (section.data.missionTitle as string) ?? "",
      missionText: (section.data.missionText as string) ?? "",
      visionTitle: (section.data.visionTitle as string) ?? "",
      visionText: (section.data.visionText as string) ?? "",
    }),
    [section.data],
  );

  const { register, setValue, watch, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const image = watch("image");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Title
        <input {...register("title", { required: true })} placeholder="About Adam Clinic" />
      </label>

      <label>
        Paragraph 1
        <textarea rows={4} {...register("description", { required: true })} />
      </label>

      <label>
        Paragraph 2
        <textarea rows={4} {...register("description2")} />
      </label>

      <input type="hidden" {...register("image")} />
      <ImageUploadField
        label="Featured image (optional)"
        value={image}
        onChange={(value) => setValue("image", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Leave empty for default illustration"
      />

      <h4>Mission card</h4>
      <label>
        Title
        <input {...register("missionTitle", { required: true })} placeholder="Our Mission" />
      </label>
      <label>
        Text
        <textarea rows={2} {...register("missionText", { required: true })} />
      </label>

      <h4>Vision card</h4>
      <label>
        Title
        <input {...register("visionTitle", { required: true })} placeholder="Our Vision" />
      </label>
      <label>
        Text
        <textarea rows={2} {...register("visionText", { required: true })} />
      </label>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}
