"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import TheaHomeIconPicker from "@/components/admin/TheaHomeIconPicker";
import HomeInstitutionIcon from "@/components/sections/home/HomeInstitutionIcon";
import HomeWhyChooseIcon from "@/components/sections/home/HomeWhyChooseIcon";
import { THEA_INSTITUTION_ICON_OPTIONS } from "@/data/thea-home-icon-options";
import { THEA_HOME_WHY_CHOOSE_ICON_OPTIONS } from "@/data/thea-home-why-icon-options";
import {
  theaHomeAboutDefaults,
  theaHomeProductsDefaults,
  theaHomeQuickInquiryDefaults,
  theaHomeServicesDefaults,
  theaHomeSpecialistsDefaults,
  theaHomeTestimonialsDefaults,
  theaHomeTrustedByDefaults,
  theaHomeWhyChooseDefaults,
} from "@/data/thea-home-sections";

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
        <input {...register("title", { required: true })} placeholder="About THEA Medical Store" />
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

type ServiceItem = {
  title: string;
  description: string;
  image: string;
  href: string;
  linkLabel: string;
};

export function HomeServicesGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? theaHomeServicesDefaults.eyebrow,
      title: (section.data.title as string) ?? theaHomeServicesDefaults.title,
      items:
        ((section.data.items as ServiceItem[]) ?? []).length > 0
          ? (section.data.items as ServiceItem[]).map((item) => ({
              title: item.title ?? "",
              description: item.description ?? "",
              image: item.image ?? "",
              href: item.href ?? "/services",
              linkLabel: item.linkLabel ?? "View Details",
            }))
          : theaHomeServicesDefaults.items,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = watch("items");

  function handleValid(values: typeof defaultValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      items: values.items,
    });
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Eyebrow label
        <input {...register("eyebrow", { required: true })} placeholder="OUR EXPERTISE" />
      </label>

      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="Comprehensive Medical Services" />
      </label>

      <h4>Service cards</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <label>
            Title
            <input {...register(`items.${index}.title` as const, { required: true })} />
          </label>
          <label>
            Description
            <textarea rows={2} {...register(`items.${index}.description` as const, { required: true })} />
          </label>
          <input type="hidden" {...register(`items.${index}.image` as const)} />
          <ImageUploadField
            label="Card image"
            value={items?.[index]?.image ?? ""}
            onChange={(value) =>
              setValue(`items.${index}.image`, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
          />
          <label>
            Link URL
            <input {...register(`items.${index}.href` as const)} placeholder="/services" />
          </label>
          <label>
            Link label
            <input {...register(`items.${index}.linkLabel` as const)} placeholder="View Details" />
          </label>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove card
            </button>
          ) : null}
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          append({ title: "", description: "", image: "", href: "/services", linkLabel: "View Details" })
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

type SpecialistItem = { name: string; specialty: string; image: string };

export function HomeSpecialistsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? theaHomeSpecialistsDefaults.eyebrow,
      title: (section.data.title as string) ?? theaHomeSpecialistsDefaults.title,
      viewAllLabel:
        (section.data.viewAllLabel as string) ?? theaHomeSpecialistsDefaults.viewAllLabel,
      viewAllHref: (section.data.viewAllHref as string) ?? theaHomeSpecialistsDefaults.viewAllHref,
      doctors:
        ((section.data.doctors as SpecialistItem[]) ?? []).length > 0
          ? (section.data.doctors as SpecialistItem[]).map((doctor) => ({
              name: doctor.name ?? "",
              specialty: doctor.specialty ?? "",
              image: doctor.image ?? "",
            }))
          : theaHomeSpecialistsDefaults.doctors,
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

type CategoryItem = {
  layout: "tall" | "wide" | "small";
  title: string;
  description: string;
  image: string;
  theme: (typeof CATEGORY_THEMES)[number];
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
      title: (section.data.title as string) ?? theaHomeProductsDefaults.title,
      categories:
        ((section.data.categories as CategoryItem[]) ?? []).length >= 4
          ? (section.data.categories as CategoryItem[]).slice(0, 4).map((cat) => ({
              layout: cat.layout ?? "small",
              title: cat.title ?? "",
              description: cat.description ?? "",
              image: cat.image ?? "",
              theme: cat.theme ?? "pharma",
            }))
          : theaHomeProductsDefaults.categories,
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

export function HomeTrustedBySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaHomeTrustedByDefaults.title,
      items: (section.data.items as typeof theaHomeTrustedByDefaults.items) ??
        theaHomeTrustedByDefaults.items,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = watch("items");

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

      <h4>Institutions</h4>
      {fields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <input type="hidden" {...register(`items.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <TheaHomeIconPicker
              value={items?.[index]?.icon}
              onChange={(icon) =>
                setValue(`items.${index}.icon`, icon, { shouldDirty: true })
              }
              options={THEA_INSTITUTION_ICON_OPTIONS}
              fallbackKey="hospitals"
              renderIcon={(name, className) => (
                <HomeInstitutionIcon name={name} className={className} />
              )}
            />
          </label>
          <label>
            Label
            <input {...register(`items.${index}.label` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => append({ icon: "hospitals", label: "" })}>
        Add institution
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

export function HomeQuickInquirySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaHomeQuickInquiryDefaults.title,
      description: (section.data.description as string) ?? theaHomeQuickInquiryDefaults.description,
      submitLabel: (section.data.submitLabel as string) ?? theaHomeQuickInquiryDefaults.submitLabel,
      successMessage:
        (section.data.successMessage as string) ?? theaHomeQuickInquiryDefaults.successMessage,
      errorMessage:
        (section.data.errorMessage as string) ?? theaHomeQuickInquiryDefaults.errorMessage,
      contacts:
        (section.data.contacts as typeof theaHomeQuickInquiryDefaults.contacts) ??
        theaHomeQuickInquiryDefaults.contacts,
      serviceOptions:
        (section.data.serviceOptions as string[]) ?? theaHomeQuickInquiryDefaults.serviceOptions,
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
      eyebrow: (section.data.eyebrow as string) ?? theaHomeTestimonialsDefaults.eyebrow,
      title: (section.data.title as string) ?? theaHomeTestimonialsDefaults.title,
      items:
        ((section.data.items as TestimonialItem[]) ?? []).length > 0
          ? (section.data.items as TestimonialItem[]).map((item) => ({
              quote: item.quote ?? "",
              name: item.name ?? "",
              role: item.role ?? "Patient",
              rating: item.rating ?? 5,
            }))
          : theaHomeTestimonialsDefaults.items,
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

export function HomeWhyChooseSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? theaHomeWhyChooseDefaults.eyebrow,
      title: (section.data.title as string) ?? theaHomeWhyChooseDefaults.title,
      description: (section.data.description as string) ?? theaHomeWhyChooseDefaults.description,
      image: (section.data.image as string) ?? "",
      items:
        (section.data.items as typeof theaHomeWhyChooseDefaults.items) ??
        theaHomeWhyChooseDefaults.items,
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
            <TheaHomeIconPicker
              value={items?.[index]?.icon}
              onChange={(icon) =>
                setValue(`items.${index}.icon`, icon, { shouldDirty: true })
              }
              options={THEA_HOME_WHY_CHOOSE_ICON_OPTIONS}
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
