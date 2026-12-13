"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import PropertySpecIconPicker from "@/components/admin/PropertySpecIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import StaynexHomeIconPicker from "@/components/admin/StaynexHomeIconPicker";
import HomeHelpIcon from "@/components/sections/home/HomeHelpIcon";
import HomeInstitutionIcon from "@/components/sections/home/HomeInstitutionIcon";
import HomeWhyChooseIcon from "@/components/sections/home/HomeWhyChooseIcon";
import { THEA_HOME_HELP_ICON_OPTIONS } from "@/data/staynex-home-help-icon-options";
import { THEA_INSTITUTION_ICON_OPTIONS } from "@/data/staynex-home-icon-options";
import { STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS } from "@/data/staynex-property-spec-icon-options";
import { THEA_HOME_WHY_CHOOSE_ICON_OPTIONS } from "@/data/staynex-home-why-icon-options";
import {
  theaHomeAboutDefaults,
  theaHomeProductsDefaults,
  theaHomeQuickInquiryDefaults,
  theaHomeServicesDefaults,
  theaHomeSpecialistsDefaults,
  theaHomeTestimonialsDefaults,
  theaHomeTrustedByDefaults,
  theaHomeWhyChooseDefaults,
} from "@/data/staynex-home-sections";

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
        <input {...register("title", { required: true })} placeholder="About Staynex Real Estate" />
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
  icon: "buy" | "sell" | "rent" | "invest";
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
          ? (section.data.items as ServiceItem[]).map((item, index) => ({
              icon:
                item.icon ??
                theaHomeServicesDefaults.items[index % theaHomeServicesDefaults.items.length]
                  ?.icon ??
                "buy",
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
        <input {...register("title", { required: true })} placeholder="Professional Property Services" />
      </label>

      <h4>Service cards</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <input type="hidden" {...register(`items.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <StaynexHomeIconPicker
              value={items?.[index]?.icon}
              onChange={(icon) =>
                setValue(`items.${index}.icon`, icon as ServiceItem["icon"], {
                  shouldDirty: true,
                })
              }
              options={THEA_HOME_HELP_ICON_OPTIONS}
              fallbackKey="buy"
              renderIcon={(name, className) => (
                <HomeHelpIcon name={name} className={className} />
              )}
            />
          </label>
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
          append({
            icon: "buy",
            title: "",
            description: "",
            image: "",
            href: "/services",
            linkLabel: "View Details",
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

type SpecialistItem = {
  name: string;
  specialty: string;
  image: string;
  price: string;
  badge: string;
  badgeVariant: "sale" | "featured" | "new";
  beds: number;
  baths: number;
  sqft: number;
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
      eyebrow: (section.data.eyebrow as string) ?? theaHomeSpecialistsDefaults.eyebrow,
      title: (section.data.title as string) ?? theaHomeSpecialistsDefaults.title,
      description: (section.data.description as string) ?? theaHomeSpecialistsDefaults.description,
      viewAllLabel:
        (section.data.viewAllLabel as string) ?? theaHomeSpecialistsDefaults.viewAllLabel,
      viewAllHref: (section.data.viewAllHref as string) ?? theaHomeSpecialistsDefaults.viewAllHref,
      locationIcon:
        (section.data.locationIcon as string) ?? theaHomeSpecialistsDefaults.locationIcon,
      bedsIcon: (section.data.bedsIcon as string) ?? theaHomeSpecialistsDefaults.bedsIcon,
      bathsIcon: (section.data.bathsIcon as string) ?? theaHomeSpecialistsDefaults.bathsIcon,
      areaIcon: (section.data.areaIcon as string) ?? theaHomeSpecialistsDefaults.areaIcon,
      doctors:
        ((section.data.doctors as SpecialistItem[]) ?? []).length > 0
          ? (section.data.doctors as SpecialistItem[]).map((doctor, index) => {
              const fallback = theaHomeSpecialistsDefaults.doctors[index % 4];
              return {
                name: doctor.name ?? "",
                specialty: doctor.specialty ?? "",
                image: doctor.image ?? "",
                price: doctor.price ?? fallback?.price ?? "",
                badge: doctor.badge ?? fallback?.badge ?? "For Sale",
                badgeVariant: doctor.badgeVariant ?? fallback?.badgeVariant ?? "sale",
                beds: doctor.beds ?? fallback?.beds ?? 0,
                baths: doctor.baths ?? fallback?.baths ?? 0,
                sqft: doctor.sqft ?? fallback?.sqft ?? 0,
              };
            })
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
        Featured properties section with four property cards and a link to all listings.
      </p>

      <label>
        Eyebrow label
        <input {...register("eyebrow", { required: true })} placeholder="Featured Properties" />
      </label>
      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="Featured Properties" />
      </label>
      <label>
        Section subtitle
        <textarea
          rows={2}
          {...register("description", { required: true })}
          placeholder="Curated selection of our most prestigious listings worldwide."
        />
      </label>
      <label>
        View all link label
        <input {...register("viewAllLabel", { required: true })} placeholder="View All Properties" />
      </label>
      <label>
        View all link URL
        <input {...register("viewAllHref", { required: true })} placeholder="/doctors" />
      </label>

      <h4>Card icons</h4>
      <p className="admin-muted" style={{ marginTop: 0, marginBottom: 12 }}>
        Lucide icons shown on every featured property card.
      </p>
      <input type="hidden" {...register("locationIcon")} />
      <PropertySpecIconPicker
        label="Location icon"
        value={watch("locationIcon")}
        onChange={(value) => setValue("locationIcon", value, { shouldDirty: true })}
        fallbackKey={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.location}
      />
      <input type="hidden" {...register("bedsIcon")} />
      <PropertySpecIconPicker
        label="Bedrooms icon"
        value={watch("bedsIcon")}
        onChange={(value) => setValue("bedsIcon", value, { shouldDirty: true })}
        fallbackKey={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.beds}
      />
      <input type="hidden" {...register("bathsIcon")} />
      <PropertySpecIconPicker
        label="Bathrooms icon"
        value={watch("bathsIcon")}
        onChange={(value) => setValue("bathsIcon", value, { shouldDirty: true })}
        fallbackKey={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.baths}
      />
      <input type="hidden" {...register("areaIcon")} />
      <PropertySpecIconPicker
        label="Square feet icon"
        value={watch("areaIcon")}
        onChange={(value) => setValue("areaIcon", value, { shouldDirty: true })}
        fallbackKey={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.area}
      />

      <h4>Property cards</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <label>
            Property name
            <input {...register(`doctors.${index}.name` as const, { required: true })} />
          </label>
          <label>
            Location
            <input {...register(`doctors.${index}.specialty` as const, { required: true })} />
          </label>
          <label>
            Price
            <input {...register(`doctors.${index}.price` as const, { required: true })} placeholder="$4,250,000" />
          </label>
          <label>
            Badge label
            <input {...register(`doctors.${index}.badge` as const, { required: true })} placeholder="For Sale" />
          </label>
          <label>
            Badge style
            <select {...register(`doctors.${index}.badgeVariant` as const)}>
              <option value="sale">For Sale (navy)</option>
              <option value="featured">Featured (gold)</option>
              <option value="new">New Listing (navy)</option>
            </select>
          </label>
          <label>
            Bedrooms
            <input
              type="number"
              min={0}
              {...register(`doctors.${index}.beds` as const, { valueAsNumber: true, required: true })}
            />
          </label>
          <label>
            Bathrooms
            <input
              type="number"
              min={0}
              {...register(`doctors.${index}.baths` as const, { valueAsNumber: true, required: true })}
            />
          </label>
          <label>
            Square feet
            <input
              type="number"
              min={0}
              {...register(`doctors.${index}.sqft` as const, { valueAsNumber: true, required: true })}
            />
          </label>
          <input type="hidden" {...register(`doctors.${index}.image` as const)} />
          <ImageUploadField
            label="Property image"
            value={doctors?.[index]?.image ?? ""}
            onChange={(value) =>
              setValue(`doctors.${index}.image`, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
          />
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove property
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          append({
            name: "",
            specialty: "",
            image: "",
            price: "",
            badge: "For Sale",
            badgeVariant: "sale",
            beds: 0,
            baths: 0,
            sqft: 0,
          })
        }
        style={{ marginBottom: 16 }}
      >
        Add property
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
            <StaynexHomeIconPicker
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
  image: string;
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
              role: item.role ?? "Client",
              image: item.image ?? "",
            }))
          : theaHomeTestimonialsDefaults.items.map((item) => ({
              quote: item.quote,
              name: item.name,
              role: item.role ?? "Client",
              image: item.image ?? "",
            })),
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
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Centered testimonial carousel with quote, author photo, and pagination dots.
      </p>

      <label>
        Eyebrow label
        <input {...register("eyebrow", { required: true })} placeholder="TESTIMONIALS" />
      </label>
      <label>
        Section title
        <input {...register("title", { required: true })} placeholder="Client Experiences" />
      </label>

      <h4>Testimonials</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <label>
            Quote
            <textarea rows={3} {...register(`items.${index}.quote` as const, { required: true })} />
          </label>
          <label>
            Client name
            <input {...register(`items.${index}.name` as const, { required: true })} />
          </label>
          <label>
            Title / company
            <input {...register(`items.${index}.role` as const)} placeholder="CEO, Zenith Global Group" />
          </label>
          <input type="hidden" {...register(`items.${index}.image` as const)} />
          <ImageUploadField
            label="Author photo"
            value={items?.[index]?.image ?? ""}
            onChange={(value) =>
              setValue(`items.${index}.image` as const, value, { shouldDirty: true })
            }
            folder={`sections/${section.type}`}
            placeholder="Leave empty to show initials"
          />
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove testimonial
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ quote: "", name: "", role: "Client", image: "" })}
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
      statValue: (section.data.statValue as string) ?? theaHomeWhyChooseDefaults.statValue,
      statLabel: (section.data.statLabel as string) ?? theaHomeWhyChooseDefaults.statLabel,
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
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Two-column section with image, experience stat overlay, and four feature items.
      </p>
      <input type="hidden" {...register("eyebrow")} />

      <label>
        Title
        <input {...register("title", { required: true })} placeholder="Why Choose Staynex" />
      </label>
      <label>
        Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>

      <input type="hidden" {...register("image")} />
      <ImageUploadField
        label="Featured image"
        value={image}
        onChange={(value) => setValue("image", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
        placeholder="Leave empty for default photo"
      />

      <h4>Experience overlay</h4>
      <label>
        Stat value
        <input {...register("statValue", { required: true })} placeholder="15+" />
      </label>
      <label>
        Stat label
        <input
          {...register("statLabel", { required: true })}
          placeholder="Years of Luxury Real Estate Excellence"
        />
      </label>

      <h4>Features</h4>
      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        Four feature blocks with icon, title, and description shown in a 2x2 grid on the home page.
      </p>
      {fields.map((field, index) => (
        <div key={field.id} className="admin-field-group">
          <input type="hidden" {...register(`items.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <StaynexHomeIconPicker
              value={items?.[index]?.icon}
              onChange={(icon) =>
                setValue(`items.${index}.icon`, icon, { shouldDirty: true })
              }
              options={THEA_HOME_WHY_CHOOSE_ICON_OPTIONS}
              fallbackKey="expertVerification"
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
            Description
            <textarea rows={2} {...register(`items.${index}.description` as const, { required: true })} />
          </label>
          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          append({ icon: "expertVerification", title: "", description: "" })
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
