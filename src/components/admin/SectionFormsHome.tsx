"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type FormHTMLAttributes,
  type RefObject,
} from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "./IconPicker";
import { staynexHomeCtaDefaults } from "@/data/staynex-home-sections";
import { SectionForm, SectionFormProps, SectionHeading, SectionRow, getFieldHintFromLabel, useAutoFieldHints } from "./SectionFormsShared";

function FieldHint({ children }: { children: string }) {
  return <p className="admin-field-hint">{children}</p>;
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
    formState: { errors, isSubmitting },
  } = useForm<IntroFormValues>({ defaultValues });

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
        Title lines (one per line)
        <textarea
          rows={2}
          {...register("titleLines", { required: "Title is required" })}
          placeholder={"The Foundation of\nDigital Trust"}
        />
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Description (paragraph 1)
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
          placeholder="Staynex Real Estate provides trusted property advisory across the UAE..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <label>
        Description (paragraph 2)
        <textarea
          rows={4}
          {...register("more")}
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
        Card label
        <input {...register("cardLabel")} placeholder="LICENSING AUTHORITY" />
      </label>

      <label>
        Card description
        <textarea
          rows={3}
          {...register("cardDescription")}
          placeholder="Staynex Real Estate helps clients navigate premium property decisions..."
        />
      </label>

      <label>
        Card link label
        <input {...register("cardLinkLabel")} placeholder="REVIEW CERTIFICATION" />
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
    formState: { errors, isSubmitting },
  } = useForm<ServicesFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });
  const iconOptionLabels: Record<string, string> = {
    shield: "Cybersecurity (shield)",
    nodes: "Data & Cloud (network)",
    terminal: "Software & Development (terminal)",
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
        Eyebrow
        <input
          {...register("eyebrow", { required: "Eyebrow is required" })}
          placeholder="OUR CAPABILITIES"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
          placeholder="CORE PILLARS"
        />
        <FieldHint>Main heading for this services block.</FieldHint>
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", { required: "Description is required" })}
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
              Card title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Card title is required",
                })}
                placeholder="Business Setup"
              />
              <FieldHint>Short name of this service card.</FieldHint>
            </label>
            <label>
              Card description
              <textarea
                rows={3}
                {...register(`cards.${index}.description`, {
                  required: "Card description is required",
                })}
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
              Item title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Item title is required",
                })}
              />
            </label>
            <label>
              Item description
              <textarea
                rows={4}
                {...register(`cards.${index}.description`, {
                  required: "Item description is required",
                })}
              />
            </label>
            <label>
              Category
              <input {...register(`cards.${index}.category`)} />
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
  cards: ServicesGridCardFormValue[];
};

function toServicesGridDefaultValues(
  data: Record<string, unknown>,
): ServicesGridFormValues {
  const rawCards = Array.isArray(data.cards)
    ? (data.cards as Record<string, unknown>[])
    : [];

  return {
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
    formState: { errors, isSubmitting },
  } = useForm<ServicesGridFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "cards" });

  function handleValid(values: ServicesGridFormValues) {
    onSave({
      title: "",
      description: "",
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

      <p className="admin-field-hint">
        This section is fixed to the reference layout (2x2 capability cards).
      </p>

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
                placeholder="Threat Intel"
              />
            </label>
            <label>
              Title
              <input
                {...register(`cards.${index}.title`, {
                  required: "Title is required",
                })}
                placeholder="CYBERSECURITY"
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
    formState: { isSubmitting },
  } = useForm<WhyChooseFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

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
              <textarea rows={3} {...register(`items.${index}.description`)} placeholder="Security-first description text" />
            </label>
            <label>
              Tags (comma-separated)
              <input
                {...register(`items.${index}.tags`)}
                placeholder="ENCRYPTION, ZERO TRUST, QUANTUM CONTROL"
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

type ClientLogosFormValues = {
  eyebrow: string;
  logosLines: string;
};

function toClientLogosDefaultValues(
  data: Record<string, unknown>,
): ClientLogosFormValues {
  return {
    eyebrow:
      (data.eyebrow as string) ?? "TRUSTED BY INSTITUTIONAL LEADERS",
    logosLines: Array.isArray(data.logos)
      ? (data.logos as string[]).join("\n")
      : "GLOBAL BANK\nTECH LOGISTICS\nDUBAI URBAN\nGOV SECTOR\nCORE ENERGY",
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
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ClientLogosFormValues>({ defaultValues });

  function handleValid(values: ClientLogosFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      logos: values.logosLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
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
        Eyebrow
        <input
          {...register("eyebrow", { required: "Eyebrow is required" })}
          placeholder="TRUSTED BY INSTITUTIONAL LEADERS"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Logos (one per line)
        <textarea
          rows={6}
          {...register("logosLines", { required: "At least one logo text is required" })}
          placeholder={"GLOBAL BANK\nTECH LOGISTICS\nDUBAI URBAN\nGOV SECTOR\nCORE ENERGY"}
        />
        {errors.logosLines ? (
          <p className="admin-field-error">{errors.logosLines.message}</p>
        ) : null}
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

type CtaFormValues = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
};

function toCtaDefaultValues(data: Record<string, unknown>): CtaFormValues {
  const action = {
    ...staynexHomeCtaDefaults.action,
    ...((data.action as Record<string, unknown>) ?? {}),
  };
  const secondaryAction = {
    ...staynexHomeCtaDefaults.secondaryAction,
    ...((data.secondaryAction as Record<string, unknown>) ?? {}),
  };

  return {
    title: (data.title as string) || staynexHomeCtaDefaults.title,
    description: (data.description as string) || staynexHomeCtaDefaults.description,
    actionLabel: (action.label as string) || staynexHomeCtaDefaults.action.label,
    actionHref: (action.href as string) || staynexHomeCtaDefaults.action.href,
    secondaryActionLabel:
      (secondaryAction.label as string) || staynexHomeCtaDefaults.secondaryAction?.label || "",
    secondaryActionHref:
      (secondaryAction.href as string) || staynexHomeCtaDefaults.secondaryAction?.href || "",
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
    formState: { errors, isSubmitting },
  } = useForm<CtaFormValues>({ defaultValues });

  function handleValid(values: CtaFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      action: {
        label: values.actionLabel,
        href: values.actionHref,
      },
      secondaryAction: {
        label: values.secondaryActionLabel,
        href: values.secondaryActionHref,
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
        <h4>CTA content</h4>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Gold card on a navy background with primary and secondary action buttons.
        </p>
        <label>
          Title
          <input
            {...register("title", { required: "Title is required" })}
            placeholder="Ready to Secure Your Piece of Paradise?"
          />
          {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
        </label>
        <label>
          Description
          <textarea
            rows={3}
            {...register("description", { required: "Description is required" })}
            placeholder="Whether you're looking to acquire, divest, or invest..."
          />
          {errors.description ? (
            <p className="admin-field-error">{errors.description.message}</p>
          ) : null}
        </label>
        <label>
          Primary button label
          <input
            {...register("actionLabel", { required: "Button label is required" })}
            placeholder="Schedule a Consultation"
          />
          {errors.actionLabel ? (
            <p className="admin-field-error">{errors.actionLabel.message}</p>
          ) : null}
        </label>
        <label>
          Primary button link (href)
          <input
            {...register("actionHref", { required: "Action href is required" })}
            placeholder="/contact"
          />
          {errors.actionHref ? (
            <p className="admin-field-error">{errors.actionHref.message}</p>
          ) : null}
        </label>
        <label>
          Secondary button label
          <input
            {...register("secondaryActionLabel", { required: "Secondary button label is required" })}
            placeholder="Browse Properties"
          />
          {errors.secondaryActionLabel ? (
            <p className="admin-field-error">{errors.secondaryActionLabel.message}</p>
          ) : null}
        </label>
        <label>
          Secondary button link (href)
          <input
            {...register("secondaryActionHref", { required: "Secondary action href is required" })}
            placeholder="/#featured-properties"
          />
          {errors.secondaryActionHref ? (
            <p className="admin-field-error">{errors.secondaryActionHref.message}</p>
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

type HomeIncubationHighlightFormValues = {
  title: string;
  description: string;
  step1Title: string;
  step1Description: string;
  step2Title: string;
  step2Description: string;
  step3Title: string;
  step3Description: string;
  image: string;
  statValue: string;
  statLabel: string;
};

function toHomeIncubationHighlightDefaultValues(
  data: Record<string, unknown>,
): HomeIncubationHighlightFormValues {
  const steps = Array.isArray(data.steps) ? (data.steps as Record<string, unknown>[]) : [];
  const step1 = steps[0] ?? {};
  const step2 = steps[1] ?? {};
  const step3 = steps[2] ?? {};
  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    step1Title: (step1.title as string) ?? "",
    step1Description: (step1.description as string) ?? "",
    step2Title: (step2.title as string) ?? "",
    step2Description: (step2.description as string) ?? "",
    step3Title: (step3.title as string) ?? "",
    step3Description: (step3.description as string) ?? "",
    image: (data.image as string) ?? "",
    statValue: ((data.stat as Record<string, unknown>)?.value as string) ?? "",
    statLabel: ((data.stat as Record<string, unknown>)?.label as string) ?? "",
  };
}

export function HomeIncubationHighlightSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toHomeIncubationHighlightDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HomeIncubationHighlightFormValues>({ defaultValues });
  const image = useWatch({ control, name: "image" });

  function handleValid(values: HomeIncubationHighlightFormValues) {
    onSave({
      title: values.title.trim(),
      description: values.description.trim(),
      steps: [
        {
          number: 1,
          title: values.step1Title.trim(),
          description: values.step1Description.trim(),
        },
        {
          number: 2,
          title: values.step2Title.trim(),
          description: values.step2Description.trim(),
        },
        {
          number: 3,
          title: values.step3Title.trim(),
          description: values.step3Description.trim(),
        },
      ],
      image: values.image,
      stat: {
        value: values.statValue.trim(),
        label: values.statLabel.trim(),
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
        Title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
      </label>
      <label>
        Description
        <textarea rows={4} {...register("description", { required: "Description is required" })} />
        {errors.description ? <p className="admin-field-error">{errors.description.message}</p> : null}
      </label>

      <div className="admin-section-group">
        <h4>Step 1</h4>
        <label>
          Title
          <input {...register("step1Title", { required: "Step 1 title is required" })} />
        </label>
        <label>
          Description
          <input {...register("step1Description", { required: "Step 1 description is required" })} />
        </label>
      </div>
      <div className="admin-section-group">
        <h4>Step 2</h4>
        <label>
          Title
          <input {...register("step2Title", { required: "Step 2 title is required" })} />
        </label>
        <label>
          Description
          <input {...register("step2Description", { required: "Step 2 description is required" })} />
        </label>
      </div>
      <div className="admin-section-group">
        <h4>Step 3</h4>
        <label>
          Title
          <input {...register("step3Title", { required: "Step 3 title is required" })} />
        </label>
        <label>
          Description
          <input {...register("step3Description", { required: "Step 3 description is required" })} />
        </label>
      </div>

      <input type="hidden" {...register("image", { required: "Image is required" })} />
      <ImageUploadField
        label="Image URL"
        value={image}
        onChange={(value) => setValue("image", value, { shouldDirty: true, shouldValidate: true })}
        folder={`sections/${section.type}`}
      />
      {errors.image ? <p className="admin-field-error">{errors.image.message}</p> : null}

      <label>
        Stat value
        <input {...register("statValue", { required: "Stat value is required" })} />
        {errors.statValue ? <p className="admin-field-error">{errors.statValue.message}</p> : null}
      </label>
      <label>
        Stat label
        <input {...register("statLabel", { required: "Stat label is required" })} />
        {errors.statLabel ? <p className="admin-field-error">{errors.statLabel.message}</p> : null}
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
