"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type FormHTMLAttributes,
  type RefObject,
} from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import CharacterCount from "@/components/admin/CharacterCount";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "./IconPicker";
import {
  introLimits,
  servicesLimits,
  servicesGridLimits,
  capabilityCardsLimits,
  homeAboutLimits,
  trustedByLimits,
  whyChooseLimits,
  productCategoriesLimits,
  qualityGridLimits,
  ctaSectionLimits,
} from "@/lib/seeded-lengths";

type ProjectsHeroFormValues = { eyebrow: string; titleLines: string; description: string };

type SectionRow = {
  id: string;
  type: string;
  order: number;
  data: Record<string, unknown>;
};

type SectionFormProps = {
  section: SectionRow;
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

function SectionHeading({ section }: { section: SectionRow }) {
  return (
    <h3>
      {section.type}{" "}
      <span className="admin-muted" style={{ fontWeight: 400 }}>
        (order {section.order}, id {section.id})
      </span>
    </h3>
  );
}

function FieldHint({ children }: { children: string }) {
  return <p className="admin-field-hint">{children}</p>;
}

function getFieldHintFromLabel(labelText: string) {
  const key = labelText.toLowerCase().replace(/\s+/g, " ").trim();
  if (!key) return null;

  if (key.includes("eyebrow"))
    return "Short intro text shown above the main heading.";
  if (key.includes("badge")) return "A compact tag line shown above the title.";
  if (key.includes("title lines") || key.includes("heading lines")) {
    return "Add one line per row. Each line renders as a separate heading line.";
  }
  if (key.includes("title")) return "Main title text shown for this block.";
  if (key.includes("description lines"))
    return "Use one line per row for multiple description points.";
  if (key.includes("description"))
    return "Write a concise supporting paragraph for this section.";
  if (
    key.includes("subheading") ||
    key.includes("subtitle") ||
    key.includes("subtext")
  ) {
    return "Supporting text shown under the main heading.";
  }
  if (
    key.includes("highlights") ||
    key.includes("points") ||
    key.includes("features")
  ) {
    return "Add one item per line for a clean bullet-style layout.";
  }
  if (key.includes("filter"))
    return "Add one filter label per line (include an All option if needed).";
  if (key.includes("category"))
    return "Use a category that matches one of your filter labels.";
  if (key.includes("stat"))
    return "Short metric text, like 120+ clients or 15 years.";
  if (key.includes("icon"))
    return "Choose an icon that best matches this content item.";
  if (key.includes("caption"))
    return "Small text shown near or under the image.";
  if (
    key.includes("action label") ||
    key.includes("cta label") ||
    key === "label"
  ) {
    return "Button text users will see and click.";
  }
  if (key.includes("href") || key.includes("url")) {
    return "Use a valid route like /contact or a full URL like https://example.com.";
  }
  if (key.includes("image"))
    return "Upload or paste a clear image URL for this section.";
  if (key.includes("form title"))
    return "Heading shown above the contact form.";
  if (key.includes("form description"))
    return "Short helper text shown before form fields.";
  if (key.includes("submit label")) return "Text shown on the submit button.";
  if (key.includes("office"))
    return "Office details shown in the contact information block.";
  if (key.includes("map"))
    return "Map image or label shown near the location details.";
  if (key.includes("quote")) return "Quote content shown as testimonial text.";

  return "Enter a clear value that matches this field's purpose.";
}

function useAutoFieldHints(formRef: RefObject<HTMLFormElement | null>) {
  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl) return;

    const applyHints = () => {
      const labels = formEl.querySelectorAll("label");
      labels.forEach((label) => {
        if (label.querySelector(".admin-field-hint")) return;
        if (!label.querySelector("input, textarea, select, .admin-icon-picker"))
          return;

        const ownText = Array.from(label.childNodes)
          .filter((node) => node.nodeType === Node.TEXT_NODE)
          .map((node) => node.textContent ?? "")
          .join(" ")
          .trim();
        const normalizedLabel = (ownText || label.textContent || "")
          .replace(/\s+/g, " ")
          .trim();
        const hintText = getFieldHintFromLabel(normalizedLabel);
        if (!hintText) return;

        const hint = document.createElement("p");
        hint.className = "admin-field-hint";
        hint.dataset.autoHint = "true";
        hint.textContent = hintText;

        const error = label.querySelector(".admin-field-error");
        if (error) {
          label.insertBefore(hint, error);
          return;
        }
        label.appendChild(hint);
      });
    };

    applyHints();
    const observer = new MutationObserver(() => applyHints());
    observer.observe(formEl, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [formRef]);
}

function SectionForm(props: FormHTMLAttributes<HTMLFormElement>) {
  const formRef = useRef<HTMLFormElement>(null);
  useAutoFieldHints(formRef);
  return <form ref={formRef} {...props} />;
}


export function ProjectsHeroSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? "",
      titleLines: Array.isArray(section.data.titleLines) ? (section.data.titleLines as string[]).join("\n") : "",
      description: (section.data.description as string) ?? "",
    }),
    [section.data],
  );
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<ProjectsHeroFormValues>({ defaultValues });
  return (
    <SectionForm className="admin-form admin-section-form" onSubmit={handleSubmit((v) => onSave({
      eyebrow: v.eyebrow.trim(),
      titleLines: v.titleLines.split("\n").map((x) => x.trim()).filter(Boolean),
      description: v.description.trim(),
    }))}>
      <SectionHeading section={section} />
      <label>Eyebrow<input {...register("eyebrow")} /></label>
      <label>Title lines (one per line)<textarea rows={3} {...register("titleLines")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

type ProjectsGridItemFormValue = {
  category: string;
  title: string;
  image: string;
};

type ProjectsGridFormValues = {
  items: ProjectsGridItemFormValue[];
};

function toProjectsGridDefaultValues(data: Record<string, unknown>): ProjectsGridFormValues {
  const items = Array.isArray(data.items) ? (data.items as Record<string, unknown>[]) : [];
  return {
    items:
      items.length > 0
        ? items.map((item) => ({
          category: (item.category as string) ?? "",
          title: (item.title as string) ?? "",
          image: (item.image as string) ?? "",
        }))
        : [{ category: "", title: "", image: "" }],
  };
}

export function ProjectsGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toProjectsGridDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectsGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const watchedItems = useWatch({ control, name: "items" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ProjectsGridFormValues) {
    onSave({
      items: values.items
        .map((item) => ({
          category: item.category.trim(),
          title: item.title.trim(),
          image: item.image.trim(),
        }))
        .filter((item) => item.category || item.title || item.image),
    });
  }

  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{
        marginBottom: 24,
        paddingBottom: 24,
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <SectionHeading section={section} />

      <div className="admin-section-group">
        <h4>Portfolio grid items</h4>
        <FieldHint>
          Each card appears in the 3×2 portfolio grid on the Projects page. Upload an image for
          every project.
        </FieldHint>

        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <h5 style={{ margin: "0 0 12px" }}>Project {index + 1}</h5>

            <label>
              Category
              <input
                {...register(`items.${index}.category`, {
                  required: "Category is required",
                })}
                placeholder="Real Estate"
              />
              {errors.items?.[index]?.category ? (
                <p className="admin-field-error">{errors.items[index]?.category?.message}</p>
              ) : null}
            </label>

            <label>
              Project title
              <input
                {...register(`items.${index}.title`, {
                  required: "Title is required",
                })}
                placeholder="RAK Waterfront Series"
              />
              {errors.items?.[index]?.title ? (
                <p className="admin-field-error">{errors.items[index]?.title?.message}</p>
              ) : null}
            </label>

            <input type="hidden" {...register(`items.${index}.image`, { required: true })} />
            <ImageUploadField
              label="Project image"
              value={watchedItems?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`items.${index}.image`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/items`}
              placeholder="/Clients/Modern hospital hallway with clean lines.png"
            />
            {errors.items?.[index]?.image ? (
              <p className="admin-field-error">{errors.items[index]?.image?.message}</p>
            ) : null}

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove project
            </button>
          </div>
        ))}

        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              category: "",
              title: "",
              image: "",
            })
          }
        >
          Add project
        </button>
      </div>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

type ProjectsIntegrityItemFormValue = {
  icon: string;
  title: string;
  description: string;
};

type ProjectsIntegrityFormValues = {
  heading: string;
  description: string;
  items: ProjectsIntegrityItemFormValue[];
};

function toProjectsIntegrityDefaultValues(data: Record<string, unknown>): ProjectsIntegrityFormValues {
  const items = Array.isArray(data.items) ? (data.items as Record<string, unknown>[]) : [];
  return {
    heading: (data.heading as string) ?? "",
    description: (data.description as string) ?? "",
    items:
      items.length > 0
        ? items.map((item) => ({
          icon: (item.icon as string) ?? "verified",
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
        }))
        : [
          {
            icon: "verified",
            title: "",
            description: "",
          },
        ],
  };
}

export function ProjectsIntegritySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toProjectsIntegrityDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectsIntegrityFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ProjectsIntegrityFormValues) {
    onSave({
      heading: values.heading.trim(),
      description: values.description.trim(),
      items: values.items
        .map((item) => ({
          icon: item.icon.trim() || "verified",
          title: item.title.trim(),
          description: item.description.trim(),
        }))
        .filter((item) => item.title || item.description),
    });
  }

  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{
        marginBottom: 24,
        paddingBottom: 24,
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <SectionHeading section={section} />

      <label>
        Section heading
        <input {...register("heading", { required: "Heading is required" })} />
        {errors.heading ? (
          <p className="admin-field-error">{errors.heading.message}</p>
        ) : null}
      </label>

      <label>
        Section description
        <textarea rows={3} {...register("description", { required: "Description is required" })} />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div className="admin-section-group">
        <h4>Integrity items</h4>
        <FieldHint>Open the icon dropdown to pick the logo shown on the Projects page.</FieldHint>

        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <h5 style={{ margin: "0 0 12px" }}>Item {index + 1}</h5>

            <div>
              <span className="admin-field-label">Icon</span>
              <Controller
                control={control}
                name={`items.${index}.icon`}
                rules={{ required: "Icon is required" }}
                render={({ field: iconField }) => (
                  <ProjectsIntegrityIconPicker
                    value={iconField.value}
                    onChange={iconField.onChange}
                  />
                )}
              />
            </div>

            <label>
              Title
              <input
                {...register(`items.${index}.title`, { required: "Title is required" })}
                placeholder="Licensed and compliant"
              />
              {errors.items?.[index]?.title ? (
                <p className="admin-field-error">{errors.items[index]?.title?.message}</p>
              ) : null}
            </label>

            <label>
              Description
              <textarea
                rows={3}
                {...register(`items.${index}.description`, { required: "Description is required" })}
              />
              {errors.items?.[index]?.description ? (
                <p className="admin-field-error">{errors.items[index]?.description?.message}</p>
              ) : null}
            </label>

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove item
            </button>
          </div>
        ))}

        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              icon: "verified",
              title: "",
              description: "",
            })
          }
        >
          Add item
        </button>
      </div>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

type ProjectsPartnersFormValues = {
  formTitle: string;
  submitLabel: string;
  placeholderName: string;
  placeholderEmail: string;
  placeholderSubject: string;
  placeholderMessage: string;
  successMessage: string;
  errorMessage: string;
  mapImage: string;
  hqLabel: string;
  hqTitle: string;
  hqAddress: string;
  contactLabel: string;
  contactEmail: string;
};

function toProjectsPartnersDefaultValues(data: Record<string, unknown>): ProjectsPartnersFormValues {
  const placeholders =
    data.placeholders && typeof data.placeholders === "object"
      ? (data.placeholders as Record<string, unknown>)
      : {};
  return {
    formTitle: (data.formTitle as string) ?? "",
    submitLabel: (data.submitLabel as string) ?? "",
    placeholderName: (placeholders.name as string) ?? "",
    placeholderEmail: (placeholders.email as string) ?? "",
    placeholderSubject: (placeholders.subject as string) ?? "",
    placeholderMessage: (placeholders.message as string) ?? "",
    successMessage: (data.successMessage as string) ?? "",
    errorMessage: (data.errorMessage as string) ?? "",
    mapImage: (data.mapImage as string) ?? "",
    hqLabel: (data.hqLabel as string) ?? "",
    hqTitle: (data.hqTitle as string) ?? "",
    hqAddress: (data.hqAddress as string) ?? "",
    contactLabel: (data.contactLabel as string) ?? "",
    contactEmail: (data.contactEmail as string) ?? "",
  };
}

export function ProjectsPartnersSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toProjectsPartnersDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectsPartnersFormValues>({ defaultValues });
  const mapImage = watch("mapImage");

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ProjectsPartnersFormValues) {
    onSave({
      formTitle: values.formTitle.trim(),
      submitLabel: values.submitLabel.trim(),
      placeholders: {
        name: values.placeholderName.trim(),
        email: values.placeholderEmail.trim(),
        subject: values.placeholderSubject.trim(),
        message: values.placeholderMessage.trim(),
      },
      successMessage: values.successMessage.trim(),
      errorMessage: values.errorMessage.trim(),
      mapImage: values.mapImage.trim(),
      hqLabel: values.hqLabel.trim(),
      hqTitle: values.hqTitle.trim(),
      hqAddress: values.hqAddress.trim(),
      contactLabel: values.contactLabel.trim(),
      contactEmail: values.contactEmail.trim(),
    });
  }

  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{
        marginBottom: 24,
        paddingBottom: 24,
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <SectionHeading section={section} />

      <div className="admin-section-group">
        <h4>Form block</h4>
        <label>
          Form title
          <input {...register("formTitle", { required: "Form title is required" })} />
          {errors.formTitle ? (
            <p className="admin-field-error">{errors.formTitle.message}</p>
          ) : null}
        </label>
        <label>
          Submit button label
          <input {...register("submitLabel", { required: "Submit label is required" })} />
          {errors.submitLabel ? (
            <p className="admin-field-error">{errors.submitLabel.message}</p>
          ) : null}
        </label>
        <label>
          Name field placeholder
          <input {...register("placeholderName", { required: true })} placeholder="Full Name" />
        </label>
        <label>
          Email field placeholder
          <input {...register("placeholderEmail", { required: true })} placeholder="Institutional Email" />
        </label>
        <label>
          Subject field placeholder
          <input {...register("placeholderSubject", { required: true })} placeholder="Subject of Inquiry" />
        </label>
        <label>
          Message field placeholder
          <textarea
            rows={2}
            {...register("placeholderMessage", { required: true })}
            placeholder="Brief Summary of Project/Inquiry"
          />
        </label>
        <label>
          Success message (after submit)
          <input {...register("successMessage", { required: true })} />
        </label>
        <label>
          Error message (failed submit)
          <input {...register("errorMessage", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h4>Location sidebar</h4>
        <input type="hidden" {...register("mapImage", { required: true })} />
        <ImageUploadField
          label="Map image"
          value={mapImage}
          onChange={(value) =>
            setValue("mapImage", value, { shouldDirty: true, shouldValidate: true })
          }
          folder={`sections/${section.type}`}
          placeholder="/projects/rak-map.jpg"
        />
        <label>
          HQ label
          <input {...register("hqLabel", { required: true })} placeholder="HQ LOCATION" />
        </label>
        <label>
          HQ title
          <input {...register("hqTitle", { required: true })} placeholder="RAK Economic Zone" />
        </label>
        <label>
          HQ address
          <textarea rows={3} {...register("hqAddress", { required: true })} />
        </label>
        <label>
          Contact label
          <input {...register("contactLabel", { required: true })} placeholder="DIRECT CONTACT" />
        </label>
        <label>
          Contact email
          <input
            type="email"
            {...register("contactEmail", { required: true })}
            placeholder="info@theamedical.ae"
          />
        </label>
      </div>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}
