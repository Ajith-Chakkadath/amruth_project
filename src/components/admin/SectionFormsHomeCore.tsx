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


type IntroFormValues = {
  titleLines: string;
  description: string;
  more: string;
  statsLines: string;
  cardLabel: string;
  cardDescription: string;
  cardLinkLabel: string;
  cardHref: string;
};

function toIntroDefaultValues(data: Record<string, unknown>): IntroFormValues {
  const stats = Array.isArray(data.stats)
    ? (data.stats as Array<{ value?: string; label?: string }>)
      .map((s) => `${s.value ?? ""} | ${s.label ?? ""}`)
      .join("\n")
    : "UAE | JURISDICTION\nRAK | ECONOMIC ZONE";

  return {
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
    more: (data.more as string) ?? "",
    statsLines: stats,
    cardLabel: (data.cardLabel as string) ?? "",
    cardDescription: (data.cardDescription as string) ?? "",
    cardLinkLabel: (data.cardLinkLabel as string) ?? "",
    cardHref: (data.cardHref as string) ?? "/about",
  };
}

export function IntroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIntroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<IntroFormValues>({ defaultValues });

  const titleLines = watch("titleLines");
  const description = watch("description");
  const more = watch("more");
  const cardLabel = watch("cardLabel");
  const cardDescription = watch("cardDescription");
  const cardLinkLabel = watch("cardLinkLabel");

  const limits = useMemo(() => ({
    titleLines: Math.max(introLimits.titleLines, defaultValues.titleLines.length),
    description: Math.max(introLimits.description, defaultValues.description.length),
    more: Math.max(introLimits.more, defaultValues.more.length),
    cardLabel: Math.max(introLimits.cardLabel, defaultValues.cardLabel.length),
    cardDescription: Math.max(introLimits.cardDescription, defaultValues.cardDescription.length),
    cardLinkLabel: Math.max(introLimits.cardLinkLabel, defaultValues.cardLinkLabel.length),
  }), [defaultValues]);

  function handleValid(values: IntroFormValues) {
    const stats = values.statsLines
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [value, label] = line.split("|").map((part) => part.trim());
        return { value: value ?? "", label: label ?? "" };
      })
      .filter((s) => s.value && s.label);

    onSave({
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
      more: values.more,
      stats,
      cardLabel: values.cardLabel,
      cardDescription: values.cardDescription,
      cardLinkLabel: values.cardLinkLabel,
      cardHref: values.cardHref,
      highlights: [],
      image: "",
      href: values.cardHref,
      expcount: 0,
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
          Title lines (one per line)
          <CharacterCount current={titleLines.length} max={limits.titleLines} />
        </div>
        <textarea
          rows={2}
          {...register("titleLines", {
            required: "Title is required",
            maxLength: limits.titleLines,
          })}
          maxLength={limits.titleLines}
          placeholder={"The Foundation of\nClinical Supply"}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Description (paragraph 1)
          <CharacterCount current={description.length} max={limits.description} />
        </div>
        <textarea
          rows={4}
          {...register("description", {
            required: "Description is required",
            maxLength: limits.description,
          })}
          maxLength={limits.description}
          placeholder="Describe how THEA Medical Store supports healthcare providers..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Description (paragraph 2)
          <CharacterCount current={more.length} max={limits.more} />
        </div>
        <textarea
          rows={4}
          {...register("more", { maxLength: limits.more })}
          maxLength={limits.more}
          placeholder="Our approach is built on three core pillars..."
        />
      </label>

      <label>
        Stats (one per line: VALUE | LABEL)
        <textarea
          rows={2}
          {...register("statsLines")}
          placeholder={"UAE | JURISDICTION\nRAK | ECONOMIC ZONE"}
        />
      </label>

      <h4>Licensing card</h4>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Card label
          <CharacterCount current={cardLabel.length} max={limits.cardLabel} />
        </div>
        <input
          {...register("cardLabel", { maxLength: limits.cardLabel })}
          maxLength={limits.cardLabel}
          placeholder="LICENSING AUTHORITY"
        />
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Card description
          <CharacterCount current={cardDescription.length} max={limits.cardDescription} />
        </div>
        <textarea
          rows={3}
          {...register("cardDescription", { maxLength: limits.cardDescription })}
          maxLength={limits.cardDescription}
          placeholder="Describe THEA Medical Store's healthcare supply standards..."
        />
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Card link label
          <CharacterCount current={cardLinkLabel.length} max={limits.cardLinkLabel} />
        </div>
        <input
          {...register("cardLinkLabel", { maxLength: limits.cardLinkLabel })}
          maxLength={limits.cardLinkLabel}
          placeholder="REVIEW CERTIFICATION"
        />
      </label>

      <label>
        Card link URL
        <input {...register("cardHref")} placeholder="/about" />
      </label>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

type ServiceCardFormValue = {
  icon: string;
  title: string;
  description: string;
  category: string;
  iconImage: string;
};

type ServicesFormValues = {
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage: string;
  cards: ServiceCardFormValue[];
};

function toServicesDefaultValues(
  data: Record<string, unknown>,
): ServicesFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
    eyebrow: (data.eyebrow as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    backgroundImage: (data.backgroundImage as string) ?? "",
    cards:
      rawCards.length > 0
        ? rawCards.map((card) => ({
          icon: (card.icon as string) ?? "spark",
          title: (card.title as string) ?? "",
          description: (card.description as string) ?? "",
          category: (card.category as string) ?? "",
          iconImage: (card.iconImage as string) ?? "",
        }))
        : [{ icon: "spark", title: "", description: "", category: "", iconImage: "" }],
  };
}

export function ServicesSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ServicesFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });

  const eyebrow = watch("eyebrow") ?? "";
  const title = watch("title") ?? "";
  const description = watch("description") ?? "";
  const cards = watch("cards");

  const limits = useMemo(() => ({
    eyebrow: Math.max(servicesLimits.eyebrow, defaultValues.eyebrow.length),
    title: Math.max(servicesLimits.title, defaultValues.title.length),
    description: Math.max(servicesLimits.description, defaultValues.description.length),
    cardTitle: Math.max(servicesLimits.cardTitle, defaultValues.cards.reduce((max, c) => Math.max(max, c.title.length), 0)),
    cardDescription: Math.max(servicesLimits.cardDescription, defaultValues.cards.reduce((max, c) => Math.max(max, c.description.length), 0)),
  }), [defaultValues]);

  const iconOptionLabels: Record<string, string> = {
    shield: "Compliance (shield)",
    nodes: "Equipment (network)",
    terminal: "Pharmaceuticals (terminal)",
    sync: "Consulting & Training (sync)",
    security: "Security",
    online: "Cloud / online",
    innovation: "Innovation",
    corporate: "Corporate",
  };

  function handleValid(values: ServicesFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      backgroundImage: values.backgroundImage,
      cards: values.cards.map((card) => ({
        icon: card.icon,
        title: card.title,
        description: card.description,
        category: card.category,
        iconImage: card.iconImage,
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
          <CharacterCount current={eyebrow.length} max={limits.eyebrow} />
        </div>
        <input
          {...register("eyebrow", {
            required: "Eyebrow is required",
            maxLength: limits.eyebrow,
          })}
          maxLength={limits.eyebrow}
          placeholder="OUR CAPABILITIES"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Title
          <CharacterCount current={title.length} max={limits.title} />
        </div>
        <input
          {...register("title", {
            required: "Title is required",
            maxLength: limits.title,
          })}
          maxLength={limits.title}
          placeholder="CORE PILLARS"
        />
        <FieldHint>Main heading for this services block.</FieldHint>
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Description
          <CharacterCount current={description.length} max={limits.description} />
        </div>
        <textarea
          rows={4}
          {...register("description", {
            required: "Description is required",
            maxLength: limits.description,
          })}
          maxLength={limits.description}
          placeholder="Briefly describe your service offering and value."
        />
        <FieldHint>Use a short summary that supports the heading.</FieldHint>
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div className="admin-section-group">
        <h4>Service cards</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                Card title
                <CharacterCount current={(cards?.[index]?.title ?? "").length} max={limits.cardTitle} />
              </div>
              <input
                {...register(`cards.${index}.title`, {
                  required: "Card title is required",
                  maxLength: limits.cardTitle,
                })}
                maxLength={limits.cardTitle}
                placeholder="Business Setup"
              />
              <FieldHint>Short name of this service card.</FieldHint>
            </label>
            <label>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                Card description
                <CharacterCount current={(cards?.[index]?.description ?? "").length} max={limits.cardDescription} />
              </div>
              <textarea
                rows={3}
                {...register(`cards.${index}.description`, {
                  required: "Card description is required",
                  maxLength: limits.cardDescription,
                })}
                maxLength={limits.cardDescription}
                placeholder="Describe what this service includes."
              />
              <FieldHint>1-2 lines explaining this service.</FieldHint>
            </label>
            <label>
              Icon
              <Controller
                control={control}
                name={`cards.${index}.icon`}
                rules={{ required: "Icon is required" }}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) => field.onChange(val)}
                    options={HOME_SERVICE_CARD_ICON_OPTIONS}
                  />
                )}
              />
              <FieldHint>
                {`Choose an icon: ${HOME_SERVICE_CARD_ICON_OPTIONS.map(
                  (key) => iconOptionLabels[key] ?? key,
                ).join(", ")}.`}
              </FieldHint>
              {errors.cards?.[index]?.icon ? (
                <p className="admin-field-error">
                  {errors.cards[index]?.icon?.message}
                </p>
              ) : null}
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
            append({
              icon: "security",
              title: "",
              description: "",
              category: "",
              iconImage: "",
            })
          }
        >
          Add card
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

type ServicesAccordionCardFormValue = {
  title: string;
  description: string;
  category: string;
  icon: string;
  iconImage: string;
  pointsLines: string;
};

type ServicesAccordionFormValues = {
  cards: ServicesAccordionCardFormValue[];
};

function toServicesAccordionDefaultValues(
  data: Record<string, unknown>,
): ServicesAccordionFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
    cards:
      rawCards.length > 0
        ? rawCards.map((card) => ({
          title: (card.title as string) ?? "",
          description: (card.description as string) ?? "",
          category: (card.category as string) ?? "",
          icon: (card.icon as string) ?? "",
          iconImage: (card.iconImage as string) ?? "",
          pointsLines: Array.isArray(card.points)
            ? (card.points as string[]).join("\n")
            : "",
        }))
        : [{ title: "", description: "", category: "", icon: "", iconImage: "", pointsLines: "" }],
  };
}

export function ServicesAccordionSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesAccordionDefaultValues(section.data),
    [section.data],
  );
  const {
    control,
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServicesAccordionFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const cards = watch("cards");

  const limits = useMemo(() => ({
    cardTitle: Math.max(servicesGridLimits.cardTitle, defaultValues.cards.reduce((max, c) => Math.max(max, c.title.length), 0)),
    cardDescription: Math.max(servicesGridLimits.cardDescription, defaultValues.cards.reduce((max, c) => Math.max(max, c.description.length), 0)),
    cardCategory: Math.max(servicesGridLimits.cardCategory, defaultValues.cards.reduce((max, c) => Math.max(max, c.category.length), 0)),
  }), [defaultValues]);

  function handleValid(values: ServicesAccordionFormValues) {
    onSave({
      cards: values.cards.map((card) => ({
        title: card.title,
        description: card.description,
        category: card.category,
        icon: card.icon || undefined,
        iconImage: card.iconImage,
        points: card.pointsLines
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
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

      <div className="admin-section-group">
        <h4>Accordion items</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                Item title
                <CharacterCount current={(watch(`cards.${index}.title`) ?? "").length} max={limits.cardTitle} />
              </div>
              <input
                {...register(`cards.${index}.title` as const, {
                  required: "Item title is required",
                  maxLength: limits.cardTitle,
                })}
                maxLength={limits.cardTitle}
              />
            </label>
            <label>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                Item description
                <CharacterCount current={(watch(`cards.${index}.description`) ?? "").length} max={limits.cardDescription} />
              </div>
              <textarea
                rows={4}
                {...register(`cards.${index}.description` as const, {
                  required: "Item description is required",
                  maxLength: limits.cardDescription,
                })}
                maxLength={limits.cardDescription}
              />
            </label>
            <label>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                Category
                <CharacterCount current={(watch(`cards.${index}.category`) ?? "").length} max={limits.cardCategory} />
              </div>
              <input
                {...register(`cards.${index}.category` as const, {
                  maxLength: limits.cardCategory,
                })}
                maxLength={limits.cardCategory}
              />
            </label>
            <label>
              Icon
              <Controller
                control={control}
                name={`cards.${index}.icon`}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) => field.onChange(typeof val === "string" ? val : "")}
                  />
                )}
              />
            </label>
            <label>
              Bullet points (one per line)
              <textarea rows={4} {...register(`cards.${index}.pointsLines`)} />
            </label>
            <label>
              Item image
              <input type="hidden" {...register(`cards.${index}.iconImage`)} />
              <ImageUploadField
                label="Item image URL"
                value={cards?.[index]?.iconImage ?? ""}
                onChange={(value) =>
                  setValue(`cards.${index}.iconImage`, value, {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
                folder={`sections/${section.type}/cards`}
                placeholder="/home/hero-bg.jpg"
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove item
            </button>
            {errors.cards?.[index]?.title ? (
              <p className="admin-field-error">{errors.cards[index]?.title?.message}</p>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              title: "",
              description: "",
              category: "",
              icon: "",
              iconImage: "",
              pointsLines: "",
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

type ServicesGridCardFormValue = {
  category: string;
  title: string;
  description: string;
  featuresLines: string;
  icon: string;
};

type ServicesGridFormValues = {
  title: string;
  description: string;
  cards: ServicesGridCardFormValue[];
};

function toServicesGridDefaultValues(
  data: Record<string, unknown>,
): ServicesGridFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    cards:
      rawCards.length > 0
        ? rawCards.map((card) => ({
          category: (card.category as string) ?? "",
          title: (card.title as string) ?? "",
          description: (card.description as string) ?? "",
          featuresLines: Array.isArray(card.features)
            ? (card.features as string[]).join("\n")
            : "",
          icon: (card.icon as string) ?? "security",
        }))
        : [
          {
            category: "",
            title: "",
            description: "",
            featuresLines: "",
            icon: "security",
          },
        ],
  };
}

export function ServicesGridSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toServicesGridDefaultValues(section.data),
    [section.data],
  );

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ServicesGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });

  const title = watch("title");
  const description = watch("description");

  const limits = useMemo(() => ({
    title: Math.max(servicesLimits.title, defaultValues.title.length),
    description: Math.max(servicesLimits.description, defaultValues.description.length),
    cardCategory: Math.max(20, defaultValues.cards.reduce((max, c) => Math.max(max, c.category.length), 0)),
    cardTitle: Math.max(30, defaultValues.cards.reduce((max, c) => Math.max(max, c.title.length), 0)),
    cardDescription: Math.max(200, defaultValues.cards.reduce((max, c) => Math.max(max, c.description.length), 0)),
  }), [defaultValues]);

  function handleValid(values: ServicesGridFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      filters: ["ALL"],
      cards: values.cards.map((card) => ({
        category: card.category,
        title: card.title,
        description: card.description,
        features: card.featuresLines
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        cta: "",
        icon: card.icon,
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
          Section title
          <CharacterCount current={(watch("title") ?? "").length} max={limits.title} />
        </div>
        <input
          {...register("title", {
            required: "Title is required",
            maxLength: limits.title,
          })}
          maxLength={limits.title}
          placeholder="SERVICES"
        />
      </label>
      <label>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          Section description
          <CharacterCount current={(watch("description") ?? "").length} max={limits.description} />
        </div>
        <textarea
          rows={3}
          {...register("description", {
            required: "Description is required",
            maxLength: limits.description,
          })}
          maxLength={limits.description}
          placeholder="Briefly describe your services."
        />
      </label>

      <div className="admin-section-group">
        <h4>Service cards</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Category tag
              <input
                {...register(`cards.${index}.category`, {
                  required: "Category is required",
                })}
                placeholder="MOHAP Compliance"
              />
            </label>
            <label>
              Title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Title is required",
                })}
                placeholder="MEDICAL SUPPLY"
              />
            </label>
            <label>
              Description
              <textarea
                rows={4}
                {...register(`cards.${index}.description`, {
                  required: "Description is required",
                })}
                placeholder="Short capability description."
              />
            </label>
            <label>
              Features (one per line)
              <textarea
                rows={4}
                {...register(`cards.${index}.featuresLines`)}
                placeholder={"Zero Trust\nEdge Monitoring\nSOC Ops"}
              />
            </label>
            <label>
              Icon token
              <input
                {...register(`cards.${index}.icon`, {
                  required: "Icon token is required",
                })}
                placeholder="security"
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
            append({
              category: "",
              title: "",
              description: "",
              featuresLines: "",
              icon: "security",
            })
          }
        >
          Add card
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

type WhyChooseItemFormValue = {
  title: string;
  icon: string;
  description: string;
  tags: string;
};

type WhyChooseFormValues = {
  title: string;
  subheading: string;
  items: WhyChooseItemFormValue[];
};

function toWhyChooseDefaultValues(
  data: Record<string, unknown>,
): WhyChooseFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : [];

  return {
    title: (data.title as string) ?? "",
    subheading: (data.subheading as string) ?? "",
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
          icon: typeof item.icon === "string" ? item.icon : "",
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
          tags: Array.isArray(item.tags)
            ? (item.tags as string[]).filter(Boolean).join(", ")
            : "",
        }))
        : [{ icon: "", title: "", description: "", tags: "" }],
  };
}

export function WhyChooseSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toWhyChooseDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm<WhyChooseFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  const limits = useMemo(() => ({
    title: Math.max(whyChooseLimits.title, defaultValues.title.length),
    subheading: Math.max(whyChooseLimits.subheading, defaultValues.subheading.length),
    itemTitle: Math.max(whyChooseLimits.itemTitle, defaultValues.items.reduce((max, i) => Math.max(max, i.title.length), 0)),
    itemDescription: Math.max(whyChooseLimits.itemDescription, defaultValues.items.reduce((max, i) => Math.max(max, i.description.length), 0)),
  }), [defaultValues]);

  function handleValid(values: WhyChooseFormValues) {
    onSave({
      title: values.title,
      subheading: values.subheading,
      items: values.items.map((item) => ({
        icon: item.icon,
        title: item.title,
        description: item.description,
        tags: item.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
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
        Title
        <input {...register("title")} placeholder="(Optional) Leave blank to hide header" />
      </label>
      <label>
        Subheading
        <input {...register("subheading")} placeholder="(Optional) Leave blank to hide subheading" />
      </label>

      <div>
        <h4>Items</h4>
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
                placeholder="END-TO-END SECURITY"
              />
            </label>
            <label>
              Description
              <textarea rows={3} {...register(`items.${index}.description`)} placeholder="Healthcare supply description text" />
            </label>
            <label>
              Tags (comma-separated)
              <input
                {...register(`items.${index}.tags`)}
                placeholder="QUALITY, EQUIPMENT, UAE SUPPORT"
              />
            </label>
            <button
              type="button"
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
          onClick={() => append({ icon: "", title: "", description: "", tags: "" })}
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

type InvestmentItemFormValue = {
  icon: string;
  title: string;
  description: string;
};

type InvestmentFormValues = {
  id: string;
  headingLines: string;
  items: InvestmentItemFormValue[];
  quoteText: string;
  quoteAuthor: string;
  quoteRole: string;
};

function toInvestmentDefaultValues(
  data: Record<string, unknown>,
): InvestmentFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : [];
  const legacyStats = Array.isArray(data.stats)
    ? (data.stats as Record<string, unknown>[])
    : [];
  const legacyDescription = (data.description as string) ?? "";

  const items =
    rawItems.length > 0
      ? rawItems.map((item) => ({
        icon: (item.icon as string) ?? "",
        title: (item.title as string) ?? "",
        description: (item.description as string) ?? "",
      }))
      : legacyStats.length > 0
        ? legacyStats.map((stat) => ({
          icon: "✓",
          title: (stat.label as string) ?? "",
          description: legacyDescription,
        }))
        : [
          { icon: "✓", title: "Global Expertise", description: "" },
          { icon: "✓", title: "Strategic Advisory", description: "" },
          { icon: "✓", title: "Risk Management", description: "" },
        ];

  const headingLines = Array.isArray(data.heading)
    ? (data.heading as string[])
    : typeof data.title === "string"
      ? [data.title]
      : [];

  return {
    id: (data.id as string) ?? "",
    headingLines: headingLines.join("\n"),
    items,
    quoteText: (data.quoteText as string) ?? "",
    quoteAuthor: (data.quoteAuthor as string) ?? "",
    quoteRole: (data.quoteRole as string) ?? "",
  };
}

export function InvestmentSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toInvestmentDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InvestmentFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  const limits = useMemo(() => ({
    headingLines: Math.max(200, defaultValues.headingLines.length),
    itemTitle: Math.max(40, defaultValues.items.reduce((max, i) => Math.max(max, i.title.length), 0)),
    itemDescription: Math.max(200, defaultValues.items.reduce((max, i) => Math.max(max, i.description.length), 0)),
    quoteText: Math.max(500, defaultValues.quoteText.length),
    quoteAuthor: Math.max(50, defaultValues.quoteAuthor.length),
    quoteRole: Math.max(50, defaultValues.quoteRole.length),
  }), [defaultValues]);

  function handleValid(values: InvestmentFormValues) {
    const heading = values.headingLines
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    onSave({
      id: values.id || undefined,
      heading,
      items: values.items.map((item) => ({
        icon: item.icon,
        title: item.title,
        description: item.description,
      })),
      quoteText: values.quoteText,
      quoteAuthor: values.quoteAuthor,
      quoteRole: values.quoteRole,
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
        Section anchor id
        <input {...register("id")} placeholder="investment" />
      </label>

      <label>
        Heading lines (one per line)
        <textarea
          rows={3}
          {...register("headingLines", { required: "Heading is required" })}
        />
        {errors.headingLines ? (
          <p className="admin-field-error">{errors.headingLines.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Feature items</h4>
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
                placeholder="Global Expertise"
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                {...register(`items.${index}.description`, { required: true })}
                placeholder="Navigating international markets with deep-rooted regulatory and cultural knowledge."
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove stat
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => append({ icon: "✓", title: "", description: "" })}
        >
          Add item
        </button>
      </div>

      <div>
        <h4>Quote card</h4>
        <label>
          Quote text
          <textarea
            rows={4}
            {...register("quoteText", { required: "Quote text is required" })}
          />
          {errors.quoteText ? (
            <p className="admin-field-error">{errors.quoteText.message}</p>
          ) : null}
        </label>
        <label>
          Quote author
          <input
            {...register("quoteAuthor", {
              required: "Quote author is required",
            })}
          />
          {errors.quoteAuthor ? (
            <p className="admin-field-error">{errors.quoteAuthor.message}</p>
          ) : null}
        </label>
        <label>
          Quote role
          <input
            {...register("quoteRole", { required: "Quote role is required" })}
          />
          {errors.quoteRole ? (
            <p className="admin-field-error">{errors.quoteRole.message}</p>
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

type ClientLogosFormValues = {
  eyebrow: string;
  logos: Array<{ src: string; alt: string }>;
};

function toClientLogosDefaultValues(
  data: Record<string, unknown>,
): ClientLogosFormValues {
  const logos = Array.isArray(data.logos) ? data.logos : [];

  return {
    eyebrow: (data.eyebrow as string) ?? "TRUSTED BY INSTITUTIONAL LEADERS",
    logos: logos.map((l: any) => {
      if (typeof l === "string") return { src: "", alt: l };
      return {
        src: (l.src as string) ?? "",
        alt: (l.alt as string) ?? "",
      };
    }),
  };
}

export function ClientLogosSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toClientLogosDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ClientLogosFormValues>({ defaultValues });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "logos",
  });

  const logos = watch("logos");
  const eyebrow = watch("eyebrow");

  const limits = useMemo(() => ({
    eyebrow: Math.max(trustedByLimits.eyebrow, defaultValues.eyebrow.length),
  }), [defaultValues]);

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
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
          <CharacterCount current={eyebrow.length} max={limits.eyebrow} />
        </div>
        <input
          {...register("eyebrow", { required: "Eyebrow is required" })}
          placeholder="TRUSTED BY INSTITUTIONAL LEADERS"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <h4>Logos</h4>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-field-group" style={{ position: "relative", padding: "16px", background: "#f8fafc", borderRadius: "8px" }}>
            <button
              type="button"
              onClick={() => remove(index)}
              style={{ position: "absolute", right: "8px", top: "8px", color: "#ef4444", padding: "4px" }}
              title="Remove logo"
            >
              <Trash2 size={16} />
            </button>

            <ImageUploadField
              label={`Logo ${index + 1}`}
              value={logos?.[index]?.src ?? ""}
              onChange={(val) => setValue(`logos.${index}.src`, val, { shouldDirty: true })}
              folder={`sections/${section.type}`}
              aspectRatio={1}
            />

            <label style={{ marginTop: "12px" }}>
              Alt Text / Label
              <input
                {...register(`logos.${index}.alt` as const)}
                placeholder="e.g. Hospital Name"
              />
            </label>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => append({ src: "", alt: "" })}
        className="admin-button-secondary"
        style={{ marginTop: "16px" }}
      >
        <Plus size={16} style={{ marginRight: "8px" }} />
        Add Logo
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

type CtaFormValues = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
};

function toCtaDefaultValues(data: Record<string, unknown>): CtaFormValues {
  const action = ((data.action as Record<string, unknown>) ?? {}) as Record<
    string,
    unknown
  >;

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    actionLabel: (action.label as string) ?? "",
    actionHref: (action.href as string) ?? "",
  };
}

export function CtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toCtaDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CtaFormValues>({ defaultValues });

  const title = watch("title") ?? "";
  const description = watch("description") ?? "";
  const actionLabel = watch("actionLabel") ?? "";

  const limits = useMemo(() => ({
    title: Math.max(ctaSectionLimits.title, defaultValues.title.length),
    description: Math.max(ctaSectionLimits.description, defaultValues.description.length),
    actionLabel: Math.max(ctaSectionLimits.actionLabel, defaultValues.actionLabel.length),
  }), [defaultValues]);

  function handleValid(values: CtaFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      action: {
        label: values.actionLabel,
        href: values.actionHref,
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

      <div>
        <h4>CTA Content</h4>
        <label>
          Title
          <input
            {...register("title", { required: "Title is required" })}
            placeholder="HEALTHCARE SUPPORT STARTS HERE"
          />
          {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
        </label>
        <label>
          Description
          <textarea
            rows={3}
            {...register("description", { required: "Description is required" })}
            placeholder="Short CTA description"
          />
          {errors.description ? (
            <p className="admin-field-error">{errors.description.message}</p>
          ) : null}
        </label>
        <label>
          Button label
          <input
            {...register("actionLabel", { required: "Button label is required" })}
            placeholder="BOOK CONSULTATION"
          />
          {errors.actionLabel ? (
            <p className="admin-field-error">{errors.actionLabel.message}</p>
          ) : null}
        </label>
        <label>
          Button link (href)
          <input
            {...register("actionHref", { required: "Action href is required" })}
            placeholder="/contact"
          />
          {errors.actionHref ? (
            <p className="admin-field-error">{errors.actionHref.message}</p>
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

