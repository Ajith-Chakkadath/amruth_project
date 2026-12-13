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


type GlobalStandardsPillarFormValue = {
  icon: string;
  title: string;
  description: string;
};

type GlobalStandardsFormValues = {
  eyebrow: string;
  title: string;
  description: string;
  pillars: GlobalStandardsPillarFormValue[];
};

function toGlobalStandardsDefaultValues(
  data: Record<string, unknown>,
): GlobalStandardsFormValues {
  const rawPillars = Array.isArray(data.pillars) ? (data.pillars as any[]) : [];
  return {
    eyebrow: (data.eyebrow as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    pillars:
      rawPillars.length > 0
        ? rawPillars.map((pillar) => ({
          icon: (pillar.icon as string) ?? "spark",
          title: (pillar.title as string) ?? "",
          description: (pillar.description as string) ?? "",
        }))
        : [
          { icon: "package", title: "Pharmaceutical Supply", description: "" },
          { icon: "stethoscope", title: "Medical Equipment", description: "" },
          { icon: "compliance", title: "Healthcare Compliance", description: "" },
        ],
  };
}

export function GlobalStandardsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toGlobalStandardsDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<GlobalStandardsFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "pillars" });

  const eyebrow = watch("eyebrow");
  const title = watch("title");

  const limits = useMemo(() => ({
    eyebrow: Math.max(servicesLimits.eyebrow, defaultValues.eyebrow.length),
    title: Math.max(servicesLimits.title, defaultValues.title.length),
  }), [defaultValues]);

  function handleValid(values: GlobalStandardsFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      pillars: values.pillars.slice(0, 3).map((pillar) => ({
        icon: pillar.icon,
        title: pillar.title,
        description: pillar.description,
      })),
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Eyebrow
          <CharacterCount current={eyebrow.length} max={servicesLimits.eyebrow} />
        </div>
        <input
          {...register("eyebrow", {
            required: "Eyebrow is required",
            maxLength: servicesLimits.eyebrow,
          })}
          maxLength={servicesLimits.eyebrow}
          placeholder="CAPABILITIES"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Title
          <CharacterCount current={title.length} max={servicesLimits.title} />
        </div>
        <input
          {...register("title", {
            required: "Title is required",
            maxLength: servicesLimits.title,
          })}
          maxLength={servicesLimits.title}
          placeholder="Strategic Issuance"
        />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", {
            required: "Description is required",
          })}
          placeholder="Describe the healthcare products and services provided to medical facilities."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Pillars</h4>
        {fields.map((field, index) => (
          <div
            key={field.id}
            style={{
              marginBottom: 16,
              padding: 16,
              border: "1px solid #e2e8f0",
              borderRadius: 12,
            }}
          >
            <label>
              Pillar icon
              <input
                {...register(`pillars.${index}.icon` as const, {
                  required: "Pillar icon is required",
                })}
                placeholder="security"
              />
            </label>

            <label>
              Pillar title
              <input
                {...register(`pillars.${index}.title` as const, {
                  required: "Pillar title is required",
                })}
                placeholder={field.title || `Pillar ${index + 1}`}
              />
            </label>

            <label>
              Pillar description
              <textarea
                rows={3}
                {...register(`pillars.${index}.description` as const, {
                  required: "Pillar description is required",
                })}
              />
            </label>
            <button type="button" onClick={() => remove(index)}>
              Remove pillar
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ icon: "spark", title: "", description: "" })}
        >
          Add pillar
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

type ContactOfficeItemFormValue = {
  title: string;
  linesText: string;
  icon: string;
};

type ContactDepartmentFormValue = {
  title: string;
  subtitle: string;
  email: string;
};

type IndustriesHeroFormValues = {
  badge: string;
  titleLines: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

function toIndustriesHeroDefaultValues(
  data: Record<string, unknown>,
): IndustriesHeroFormValues {
  const primaryAction = ((data.primaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;
  const secondaryAction = ((data.secondaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;

  return {
    badge: (data.badge as string) ?? "",
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
    primaryLabel: (primaryAction.label as string) ?? "",
    primaryHref: (primaryAction.href as string) ?? "",
    secondaryLabel: (secondaryAction.label as string) ?? "",
    secondaryHref: (secondaryAction.href as string) ?? "",
  };
}
type ServicesHeroFormValues = {
  titleLines: string;
  description: string;
};
function toServicesHeroDefaultValues(
  data: Record<string, unknown>,
): ServicesHeroFormValues {
  return {
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
  };
}
export function ServicesHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesHeroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServicesHeroFormValues>({ defaultValues });

  function handleValid(values: ServicesHeroFormValues) {
    onSave({
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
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
        Title lines (one per line)
        <textarea
          rows={4}
          {...register("titleLines", { required: "Title is required" })}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      {/* <label>
        Supporting stat
        <input {...register("stat", { required: "Stat is required" })} />
        {errors.stat ? (
          <p className="admin-field-error">{errors.stat.message}</p>
        ) : null}
      </label> */}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

export function IndustriesHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIndustriesHeroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IndustriesHeroFormValues>({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: IndustriesHeroFormValues) {
    onSave({
      badge: values.badge,
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
      primaryAction: {
        label: values.primaryLabel,
        href: values.primaryHref,
      },
      secondaryAction: {
        label: values.secondaryLabel,
        href: values.secondaryHref,
      },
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
        Badge
        <input {...register("badge", { required: "Badge is required" })} />
        {errors.badge ? (
          <p className="admin-field-error">{errors.badge.message}</p>
        ) : null}
      </label>

      <label>
        Title lines (one per line)
        <textarea
          rows={4}
          {...register("titleLines", {
            required: "At least one title line is required",
          })}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Primary action</h4>
        <label>
          Label
          <input
            {...register("primaryLabel", {
              required: "Primary label is required",
            })}
          />
          {errors.primaryLabel ? (
            <p className="admin-field-error">{errors.primaryLabel.message}</p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("primaryHref", {
              required: "Primary href is required",
            })}
          />
          {errors.primaryHref ? (
            <p className="admin-field-error">{errors.primaryHref.message}</p>
          ) : null}
        </label>
      </div>

      <div>
        <h4>Secondary action</h4>
        <label>
          Label
          <input
            {...register("secondaryLabel", {
              required: "Secondary label is required",
            })}
          />
          {errors.secondaryLabel ? (
            <p className="admin-field-error">{errors.secondaryLabel.message}</p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("secondaryHref", {
              required: "Secondary href is required",
            })}
          />
          {errors.secondaryHref ? (
            <p className="admin-field-error">{errors.secondaryHref.message}</p>
          ) : null}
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

type IndustriesGridItemFormValue = {
  icon: string;
  title: string;
  description: string;
};

type IndustriesGridFormValues = {
  title: string;
  description: string;
  items: IndustriesGridItemFormValue[];
  partnerTitle: string;
  partnerDescription: string;
  partnerHref: string;
};

function toIndustriesGridDefaultValues(
  data: Record<string, unknown>,
): IndustriesGridFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : [];
  const partnerCard = ((data.partnerCard as Record<string, unknown>) ??
    {}) as Record<string, unknown>;

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
          icon: (item.icon as string) ?? "SquareCode",
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
        }))
        : [
          {
            icon: "SquareCode",
            title: "",
            description: "",
          },
        ],
    partnerTitle: (partnerCard.title as string) ?? "",
    partnerDescription: (partnerCard.description as string) ?? "",
    partnerHref: (partnerCard.href as string) ?? "/contact",
  };
}

export function IndustriesGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIndustriesGridDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IndustriesGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: IndustriesGridFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      items: values.items.map((item) => ({
        icon: item.icon,
        title: item.title,
        description: item.description,
      })),
      partnerCard: {
        title: values.partnerTitle,
        description: values.partnerDescription,
        href: values.partnerHref,
      },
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
        Section title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Section description
        <textarea
          rows={3}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Industry cards</h4>
        {fields.map((field, index) => (
          <div
            key={field.id}
            style={{
              marginBottom: 16,
              padding: 16,
              border: "1px solid #e2e8f0",
              borderRadius: 12,
            }}
          >
            <label>
              Icon
              <Controller
                control={control}
                name={`items.${index}.icon`}
                defaultValue=""
                rules={{ required: true }}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) =>
                      field.onChange(typeof val === "string" ? val : "")
                    }
                  />
                )}
              />
            </label>
            <label>
              Title
              <input
                {...register(`items.${index}.title`, { required: true })}
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                {...register(`items.${index}.description`, { required: true })}
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove card
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({ icon: "SquareCode", title: "", description: "" })
          }
        >
          Add card
        </button>
      </div>

      <div>
        <h4>Partner card</h4>
        <label>
          Title
          <input
            {...register("partnerTitle", {
              required: "Partner title is required",
            })}
          />
          {errors.partnerTitle ? (
            <p className="admin-field-error">{errors.partnerTitle.message}</p>
          ) : null}
        </label>
        <label>
          Description
          <textarea
            rows={3}
            {...register("partnerDescription", {
              required: "Partner description is required",
            })}
          />
          {errors.partnerDescription ? (
            <p className="admin-field-error">
              {errors.partnerDescription.message}
            </p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("partnerHref", {
              required: "Partner href is required",
            })}
          />
          {errors.partnerHref ? (
            <p className="admin-field-error">{errors.partnerHref.message}</p>
          ) : null}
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

type IndustriesCtaFormValues = {
  titleLines: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

type ServicesCtaFormValues = {
  title: string;
  primaryLabel: string;
  primaryHref: string;
};

function toServicesCtaDefaultValues(
  data: Record<string, unknown>,
): ServicesCtaFormValues {
  const primaryAction = ((data.primaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;
  const secondaryAction = ((data.secondaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;

  return {
    title: (data.title as string) ?? "",
    primaryLabel: (primaryAction.label as string) ?? "",
    primaryHref: (primaryAction.href as string) ?? "",
  };
}

export function ServicesCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesCtaDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServicesCtaFormValues>({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ServicesCtaFormValues) {
    onSave({
      title: values.title,
      description: "",
      primaryAction: {
        label: values.primaryLabel,
        href: values.primaryHref,
      },
      secondaryAction: {
        label: "",
        href: "/contact",
      },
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
        Status line
        <input
          {...register("title", { required: "Status line is required" })}
          placeholder="ALL SYSTEMS OPERATIONAL // DUBAI HUB"
        />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Right action button</h4>
        <label>
          Label
          <input
            {...register("primaryLabel", {
              required: "Primary label is required",
            })}
          />
          {errors.primaryLabel ? (
            <p className="admin-field-error">{errors.primaryLabel.message}</p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("primaryHref", {
              required: "Primary href is required",
            })}
          />
          {errors.primaryHref ? (
            <p className="admin-field-error">{errors.primaryHref.message}</p>
          ) : null}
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

function toIndustriesCtaDefaultValues(
  data: Record<string, unknown>,
): IndustriesCtaFormValues {
  const primaryAction = ((data.primaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;
  const secondaryAction = ((data.secondaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;

  return {
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
    primaryLabel: (primaryAction.label as string) ?? "",
    primaryHref: (primaryAction.href as string) ?? "",
    secondaryLabel: (secondaryAction.label as string) ?? "",
    secondaryHref: (secondaryAction.href as string) ?? "",
  };
}

export function IndustriesCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIndustriesCtaDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IndustriesCtaFormValues>({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: IndustriesCtaFormValues) {
    onSave({
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
      primaryAction: {
        label: values.primaryLabel,
        href: values.primaryHref,
      },
      secondaryAction: {
        label: values.secondaryLabel,
        href: values.secondaryHref,
      },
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
        Title lines (one per line)
        <textarea
          rows={3}
          {...register("titleLines", {
            required: "At least one title line is required",
          })}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={3}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Primary action</h4>
        <label>
          Label
          <input
            {...register("primaryLabel", {
              required: "Primary label is required",
            })}
          />
          {errors.primaryLabel ? (
            <p className="admin-field-error">{errors.primaryLabel.message}</p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("primaryHref", {
              required: "Primary href is required",
            })}
          />
          {errors.primaryHref ? (
            <p className="admin-field-error">{errors.primaryHref.message}</p>
          ) : null}
        </label>
      </div>

      <div>
        <h4>Secondary action</h4>
        <label>
          Label
          <input
            {...register("secondaryLabel", {
              required: "Secondary label is required",
            })}
          />
          {errors.secondaryLabel ? (
            <p className="admin-field-error">{errors.secondaryLabel.message}</p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("secondaryHref", {
              required: "Secondary href is required",
            })}
          />
          {errors.secondaryHref ? (
            <p className="admin-field-error">{errors.secondaryHref.message}</p>
          ) : null}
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

type ContactHqFormValue = {
  icon: string;
  label: string;
  value: string;
  note: string;
};

type ContactHoursFormValue = {
  days: string;
  hours: string;
};

type ContactInquiryFormValues = {
  heroEyebrow: string;
  heroTitle: string;
  submitLabel: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  workEmailLabel: string;
  workEmailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  interestLabel: string;
  interestPlaceholder: string;
  inquiryOptionsText: string;
  messageLabel: string;
  messagePlaceholder: string;
  successMessage: string;
  errorMessage: string;
  hqHeading: string;
  hqContacts: ContactHqFormValue[];
  hoursHeading: string;
  complianceText: string;
  hoursRows: ContactHoursFormValue[];
  matrixLabel: string;
  matrixTitle: string;
  matrixSubtitle: string;
  matrixMapImage: string;
  matrixMapEmbedUrl: string;
  matrixLinkLabel: string;
  matrixLinkHref: string;
};

function toContactInquiryDefaultValues(
  data: Record<string, unknown>,
): ContactInquiryFormValues {
  const formFields = (data.formFields as Record<string, unknown>) ?? {};
  const matrix = (data.locationMatrix as Record<string, unknown>) ?? {};
  const hqContacts = Array.isArray(data.hqContacts)
    ? (data.hqContacts as ContactHqFormValue[])
    : [];
  const hoursRows = Array.isArray(data.hoursRows)
    ? (data.hoursRows as ContactHoursFormValue[])
    : [];
  const inquiryOptions = Array.isArray(data.inquiryOptions)
    ? (data.inquiryOptions as string[])
    : [];

  const hqFromDb = hqContacts.map((item) => ({
    icon: item.icon ?? "location",
    label: (item as ContactHqFormValue).label ?? "",
    value: item.value ?? "",
    note: (item as ContactHqFormValue).note ?? "",
  }));

  return {
    heroEyebrow: (data.heroEyebrow as string) ?? "REACH OUT TO OUR EXPERTS",
    heroTitle:
      (data.heroTitle as string) ??
      (Array.isArray(data.heroTitleLines)
        ? (data.heroTitleLines as string[]).join(" ")
        : "Clinical Precision at Your Service."),
    submitLabel: (data.submitLabel as string) ?? "Submit Request",
    fullNameLabel: (formFields.fullNameLabel as string) ?? "FULL NAME",
    fullNamePlaceholder: (formFields.fullNamePlaceholder as string) ?? "Dr. Sarah Al-Maktoum",
    workEmailLabel: (formFields.workEmailLabel as string) ?? "EMAIL",
    workEmailPlaceholder: (formFields.workEmailPlaceholder as string) ?? "sarah.a@facility.ae",
    companyLabel: (formFields.companyLabel as string) ?? "FACILITY NAME",
    companyPlaceholder: (formFields.companyPlaceholder as string) ?? "Dubai Medical Center",
    phoneLabel: (formFields.phoneLabel as string) ?? "DEPARTMENT",
    phonePlaceholder: (formFields.phonePlaceholder as string) ?? "Radiology / Procurement",
    interestLabel: (formFields.interestLabel as string) ?? "REQUEST TYPE",
    interestPlaceholder:
      (formFields.interestPlaceholder as string) ?? "Select a service category",
    inquiryOptionsText: inquiryOptions.join("\n"),
    messageLabel: (formFields.messageLabel as string) ?? "MESSAGE",
    messagePlaceholder:
      (formFields.messagePlaceholder as string) ??
      "Detail your clinical requirements here...",
    successMessage:
      (formFields.successMessage as string) ??
      "Thank you — our institutional relations team will be in touch shortly.",
    errorMessage: (formFields.errorMessage as string) ?? "Network error",
    hqHeading: (data.hqHeading as string) ?? "Direct Contact",
    hqContacts:
      hqFromDb.length > 0
        ? hqFromDb
        : [
          { icon: "spark", label: "EMERGENCY LINE", value: "+971 4 000 0000", note: "" },
          { icon: "mail", label: "EMAIL CORRESPONDENCE", value: "inquiry@theamedical.ae", note: "" },
          {
            icon: "clock",
            label: "CLINICAL SUPPORT HOURS",
            value: "Mon - Fri: 08:00 - 18:00",
            note: "24/7 Support for Priority Clients",
          },
        ],
    hoursHeading: (data.hoursHeading as string) ?? "Regulatory Compliance Guaranteed",
    complianceText:
      (data.complianceText as string) ??
      (hoursRows.length > 0
        ? hoursRows.map((row) => [row.days, row.hours].filter(Boolean).join(" ")).join(" ")
        : "All inquiries are processed according to strict medical data privacy standards and ISO 13485 protocols."),
    hoursRows:
      hoursRows.length > 0
        ? hoursRows
        : [{ days: "", hours: "" }],
    matrixLabel: (matrix.label as string) ?? "Dubai Headquarters",
    matrixTitle: (matrix.title as string) ?? "Business Bay, Prism Tower",
    matrixSubtitle: (matrix.subtitle as string) ?? "Level 24, Suite 2405, Dubai, UAE.",
    matrixMapImage: (matrix.mapImage as string) ?? (data.mapImage as string) ?? "",
    matrixMapEmbedUrl:
      (matrix.mapEmbedUrl as string) ??
      "https://maps.google.com/maps?q=Prism+Tower,+Business+Bay,+Dubai,+United+Arab+Emirates&hl=en&z=15&output=embed",
    matrixLinkLabel: (matrix.linkLabel as string) ?? "GET DIRECTIONS →",
    matrixLinkHref:
      (matrix.linkHref as string) ??
      "https://maps.google.com/?q=Business+Bay+Prism+Tower+Dubai",
  };
}

export function ContactInquirySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toContactInquiryDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInquiryFormValues>({ defaultValues });
  const { fields: hqFields, append: appendHq, remove: removeHq } = useFieldArray({
    control,
    name: "hqContacts",
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);
  const matrixMapImage = watch("matrixMapImage");

  function handleValid(values: ContactInquiryFormValues) {
    onSave({
      heroEyebrow: values.heroEyebrow.trim(),
      heroTitle: values.heroTitle.trim(),
      submitLabel: values.submitLabel.trim(),
      formFields: {
        fullNameLabel: values.fullNameLabel.trim(),
        fullNamePlaceholder: values.fullNamePlaceholder.trim(),
        workEmailLabel: values.workEmailLabel.trim(),
        workEmailPlaceholder: values.workEmailPlaceholder.trim(),
        companyLabel: values.companyLabel.trim(),
        companyPlaceholder: values.companyPlaceholder.trim(),
        phoneLabel: values.phoneLabel.trim(),
        phonePlaceholder: values.phonePlaceholder.trim(),
        interestLabel: values.interestLabel.trim(),
        interestPlaceholder: values.interestPlaceholder.trim(),
        messageLabel: values.messageLabel.trim(),
        messagePlaceholder: values.messagePlaceholder.trim(),
        successMessage: values.successMessage.trim(),
        errorMessage: values.errorMessage.trim(),
      },
      inquiryOptions: values.inquiryOptionsText
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      hqHeading: values.hqHeading.trim(),
      hqContacts: values.hqContacts.map((item) => ({
        icon: item.icon,
        label: item.label.trim(),
        value: item.value.trim(),
        note: item.note.trim(),
      })),
      hoursHeading: values.hoursHeading.trim(),
      complianceText: values.complianceText.trim(),
      hoursRows: values.hoursRows.map((row) => ({
        days: row.days.trim(),
        hours: row.hours.trim(),
      })),
      locationMatrix: {
        label: values.matrixLabel.trim(),
        title: values.matrixTitle.trim(),
        subtitle: values.matrixSubtitle.trim(),
        mapImage: values.matrixMapImage.trim(),
        mapEmbedUrl: values.matrixMapEmbedUrl.trim(),
        linkLabel: values.matrixLinkLabel.trim(),
        linkHref: values.matrixLinkHref.trim(),
      },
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
        <h4>Hero</h4>
        <label>
          Eyebrow
          <input {...register("heroEyebrow", { required: true })} />
        </label>
        <label>
          Title
          <input {...register("heroTitle", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h4>Form</h4>
        <label>
          Submit button label
          <input {...register("submitLabel", { required: true })} />
        </label>
        <label>
          Name label
          <input {...register("fullNameLabel", { required: true })} />
        </label>
        <label>
          Name placeholder
          <input {...register("fullNamePlaceholder", { required: true })} />
        </label>
        <label>
          Email label
          <input {...register("workEmailLabel", { required: true })} />
        </label>
        <label>
          Email placeholder
          <input {...register("workEmailPlaceholder", { required: true })} />
        </label>
        <label>
          Facility label
          <input {...register("companyLabel", { required: true })} />
        </label>
        <label>
          Facility placeholder
          <input {...register("companyPlaceholder", { required: true })} />
        </label>
        <label>
          Department label
          <input {...register("phoneLabel", { required: true })} />
        </label>
        <label>
          Department placeholder
          <input {...register("phonePlaceholder", { required: true })} />
        </label>
        <label>
          Request type label
          <input {...register("interestLabel", { required: true })} />
        </label>
        <label>
          Request type placeholder
          <input {...register("interestPlaceholder", { required: true })} />
        </label>
        <label>
          Request type options (one per line)
          <textarea rows={4} {...register("inquiryOptionsText")} />
        </label>
        <label>
          Message label
          <input {...register("messageLabel", { required: true })} />
        </label>
        <label>
          Message placeholder
          <textarea rows={2} {...register("messagePlaceholder", { required: true })} />
        </label>
        <label>
          Success message
          <input {...register("successMessage", { required: true })} />
        </label>
        <label>
          Error message
          <input {...register("errorMessage", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h4>Direct contact (left column)</h4>
        <label>
          Card heading
          <input {...register("hqHeading", { required: true })} />
        </label>
        {hqFields.map((field, index) => (
          <div
            key={field.id}
            style={{
              marginBottom: 16,
              padding: 16,
              border: "1px solid #e2e8f0",
              borderRadius: 12,
            }}
          >
            <div>
              <span className="admin-field-label">Icon</span>
              <Controller
                control={control}
                name={`hqContacts.${index}.icon`}
                rules={{ required: "Icon is required" }}
                render={({ field }) => (
                  <ContactHqIconPicker value={field.value} onChange={field.onChange} />
                )}
              />
            </div>
            <label>
              Label (e.g. EMERGENCY LINE)
              <input {...register(`hqContacts.${index}.label`)} />
            </label>
            <label>
              Value
              <textarea rows={2} {...register(`hqContacts.${index}.value`, { required: true })} />
            </label>
            <label>
              Note (optional, e.g. 24/7 support line)
              <input {...register(`hqContacts.${index}.note`)} />
            </label>
            <button type="button" onClick={() => removeHq(index)} disabled={hqFields.length === 1}>
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendHq({ icon: "phone", label: "", value: "", note: "" })}
        >
          Add contact line
        </button>
      </div>

      <div className="admin-section-group">
        <h4>Regulatory compliance card</h4>
        <label>
          Card heading
          <input {...register("hoursHeading", { required: true })} />
        </label>
        <label>
          Body text
          <textarea rows={4} {...register("complianceText", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h4>Map &amp; headquarters</h4>
        <label>
          Card title (e.g. Dubai Headquarters)
          <input {...register("matrixLabel", { required: true })} />
        </label>
        <label>
          Address line 1
          <input {...register("matrixTitle", { required: true })} />
        </label>
        <label>
          Address line 2
          <input {...register("matrixSubtitle", { required: true })} />
        </label>
        <input type="hidden" {...register("matrixMapImage")} />
        <ImageUploadField
          label="Map image (optional — used only when embed URL is empty)"
          value={matrixMapImage}
          onChange={(value) =>
            setValue("matrixMapImage", value, { shouldDirty: true, shouldValidate: true })
          }
          folder={`sections/${section.type}`}
          placeholder="Leave empty to use Google Maps embed"
        />
        <label>
          Map embed URL
          <input
            {...register("matrixMapEmbedUrl", { required: true })}
            placeholder="https://maps.google.com/maps?q=..."
          />
        </label>
        <label>
          Link label
          <input {...register("matrixLinkLabel", { required: true })} />
        </label>
        <label>
          Link URL
          <input {...register("matrixLinkHref", { required: true })} />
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

