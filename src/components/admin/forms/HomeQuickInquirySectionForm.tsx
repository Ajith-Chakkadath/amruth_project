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

export function HomeQuickInquirySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? adamClinicHomeQuickInquiryDefaults.title,
      description: (section.data.description as string) ?? adamClinicHomeQuickInquiryDefaults.description,
      submitLabel: (section.data.submitLabel as string) ?? adamClinicHomeQuickInquiryDefaults.submitLabel,
      successMessage:
        (section.data.successMessage as string) ?? adamClinicHomeQuickInquiryDefaults.successMessage,
      errorMessage:
        (section.data.errorMessage as string) ?? adamClinicHomeQuickInquiryDefaults.errorMessage,
      contacts:
        (section.data.contacts as typeof adamClinicHomeQuickInquiryDefaults.contacts) ??
        adamClinicHomeQuickInquiryDefaults.contacts,
      serviceOptions:
        (section.data.serviceOptions as string[]) ?? adamClinicHomeQuickInquiryDefaults.serviceOptions,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields: contactFields, append: appendContact, remove: removeContact } = useFieldArray({
    control,
    name: "contacts",
  });
  const serviceOptions = watch("serviceOptions") ?? [];

  function addServiceOption() {
    setValue("serviceOptions", [...serviceOptions, ""], { shouldDirty: true });
  }

  function removeServiceOption(index: number) {
    setValue(
      "serviceOptions",
      serviceOptions.filter((_, itemIndex) => itemIndex !== index),
      { shouldDirty: true },
    );
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Title
        <input {...register("title", { required: true })} />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>
      <label>
        Submit button label
        <input {...register("submitLabel")} />
      </label>

      <h4>Contact details</h4>
      {contactFields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <input type="hidden" {...register(`contacts.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <ContactHqIconPicker
              value={watch(`contacts.${index}.icon`)}
              onChange={(icon) =>
                setValue(`contacts.${index}.icon`, icon as "phone" | "mail" | "location", {
                  shouldDirty: true,
                })
              }
            />
          </label>
          <label>
            Value
            <input {...register(`contacts.${index}.value` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => removeContact(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => appendContact({ icon: "phone", value: "" })}
      >
        Add contact
      </button>

      <h4>Service type options</h4>
      {serviceOptions.map((_, index) => (
        <div key={`service-option-${index}`} className="admin-field-group">
          <label>
            Option
            <input {...register(`serviceOptions.${index}` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => removeServiceOption(index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={addServiceOption}>
        Add service option
      </button>

      <label>
        Success message
        <input {...register("successMessage")} />
      </label>
      <label>
        Error message
        <input {...register("errorMessage")} />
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

