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


type AboutCtaFormValues = {
  titleLines: string;
  description: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
};

function toAboutCtaDefaultValues(
  data: Record<string, unknown>,
): AboutCtaFormValues {
  const primaryAction = ((data.primaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;
  const secondaryAction = ((data.secondaryAction as Record<string, unknown>) ??
    {}) as Record<string, unknown>;

  return {
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
    primaryActionLabel: (primaryAction.label as string) ?? "",
    primaryActionHref: (primaryAction.href as string) ?? "",
    secondaryActionLabel: (secondaryAction.label as string) ?? "",
    secondaryActionHref: (secondaryAction.href as string) ?? "",
  };
}

export function AboutCtaSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutCtaDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutCtaFormValues>({ defaultValues });

  function handleValid(values: AboutCtaFormValues) {
    onSave({
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
      primaryAction: {
        label: values.primaryActionLabel,
        href: values.primaryActionHref,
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

      <label>
        Title lines (one per line)
        <textarea
          rows={3}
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

      <div>
        <h4>Primary action</h4>
        <label>
          Label
          <input
            {...register("primaryActionLabel", {
              required: "Primary action label is required",
            })}
          />
          {errors.primaryActionLabel ? (
            <p className="admin-field-error">
              {errors.primaryActionLabel.message}
            </p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("primaryActionHref", {
              required: "Primary action href is required",
            })}
          />
          {errors.primaryActionHref ? (
            <p className="admin-field-error">
              {errors.primaryActionHref.message}
            </p>
          ) : null}
        </label>
      </div>

      <div>
        <h4>Secondary action</h4>
        <label>
          Label
          <input
            {...register("secondaryActionLabel", {
              required: "Secondary action label is required",
            })}
          />
          {errors.secondaryActionLabel ? (
            <p className="admin-field-error">
              {errors.secondaryActionLabel.message}
            </p>
          ) : null}
        </label>
        <label>
          Href
          <input
            {...register("secondaryActionHref", {
              required: "Secondary action href is required",
            })}
          />
          {errors.secondaryActionHref ? (
            <p className="admin-field-error">
              {errors.secondaryActionHref.message}
            </p>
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

type ContactFormValues = {
  headline: string;
  subtext: string;
};

function toContactDefaultValues(
  data: Record<string, unknown>,
): ContactFormValues {
  return {
    headline: (data.headline as string) ?? "",
    subtext: (data.subtext as string) ?? "",
  };
}

export function ContactSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toContactDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ defaultValues });

  function handleValid(values: ContactFormValues) {
    onSave({
      headline: values.headline,
      subtext: values.subtext,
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
        Headline
        <input
          {...register("headline", { required: "Headline is required" })}
        />
        {errors.headline ? (
          <p className="admin-field-error">{errors.headline.message}</p>
        ) : null}
      </label>

      <label>
        Subtext
        <textarea
          rows={4}
          {...register("subtext", { required: "Subtext is required" })}
        />
        {errors.subtext ? (
          <p className="admin-field-error">{errors.subtext.message}</p>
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

type ContactHeroFormValues = {
  titleLines: string;
  description: string;
  stat: string;
  backgroundImage: string;
};

function toContactHeroDefaultValues(
  data: Record<string, unknown>,
): ContactHeroFormValues {
  return {
    titleLines: Array.isArray(data.title)
      ? (data.title as string[]).join("\n")
      : "",
    description: (data.description as string) ?? "",
    stat: (data.stat as string) ?? "",
    backgroundImage: (data.backgroundImage as string) ?? "",
  };
}

export function ContactHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toContactHeroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactHeroFormValues>({ defaultValues });
  const backgroundImage = useWatch({ control, name: "backgroundImage" });

  const titleLines = watch("titleLines") ?? "";
  const description = watch("description") ?? "";

  const limits = useMemo(() => ({
    titleLines: Math.max(introLimits.titleLines, defaultValues.titleLines.length),
    description: Math.max(introLimits.description, defaultValues.description.length),
  }), [defaultValues]);

  function handleValid(values: ContactHeroFormValues) {
    onSave({
      title: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description,
      stat: values.stat,
      backgroundImage: values.backgroundImage,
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
          placeholder={"SYSTEM\nARCHITECTURE"}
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
          placeholder="Enterprise-grade technological dominance through modular infrastructure..."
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

      <input
        type="hidden"
        {...register("backgroundImage", {
          required: "Background image is required",
        })}
      />
      <ImageUploadField
        label="Background image URL"
        value={backgroundImage}
        onChange={(value) =>
          setValue("backgroundImage", value, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
        folder={`sections/${section.type}`}
      />
      {errors.backgroundImage ? (
        <p className="admin-field-error">{errors.backgroundImage.message}</p>
      ) : null}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

type IncubationStepFormValue = {
  number: number;
  title: string;
  description: string;
};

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

type IncubationRoadmapItemFormValue = {
  title: string;
  description: string;
  pointsLines: string;
  image: string;
};

type IncubationPortfolioMetricFormValue = {
  value: string;
  label: string;
};

type IncubationPortfolioCardFormValue = {
  category: string;
  title: string;
  description: string;
  image: string;
  metrics: IncubationPortfolioMetricFormValue[];
};

type IncubationApplicationFieldFormValue = {
  label: string;
  placeholder: string;
};

type IncubationFormValues = {
  badge: string;
  heroTitleLines: string;
  heroDescription: string;
  primaryActionLabel: string;
  primaryActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
  roadmapTitle: string;
  roadmapSubtitle: string;
  roadmapItems: IncubationRoadmapItemFormValue[];
  portfolioTitle: string;
  portfolioDescription: string;
  portfolioActionLabel: string;
  portfolioActionHref: string;
  portfolioCards: IncubationPortfolioCardFormValue[];
  applicationTitle: string;
  applicationDescription: string;
  applicationFields: IncubationApplicationFieldFormValue[];
  applicationSubmitLabel: string;
  applicationNote: string;
  title: string;
  description: string;
  steps: IncubationStepFormValue[];
  image: string;
  statValue: string;
  statLabel: string;
};

function toIncubationDefaultValues(
  data: Record<string, unknown>,
): IncubationFormValues {
  const rawSteps = Array.isArray(data.steps) ? (data.steps as any[]) : [];
  const rawRoadmapItems = Array.isArray(data.roadmapItems)
    ? (data.roadmapItems as Record<string, unknown>[])
    : [];
  const rawPortfolioCards = Array.isArray(data.portfolioCards)
    ? (data.portfolioCards as Record<string, unknown>[])
    : [];
  const rawApplicationFields = Array.isArray(data.applicationFields)
    ? (data.applicationFields as Record<string, unknown>[])
    : [];
  const primaryAction = (data.primaryAction as Record<string, unknown>) ?? {};
  const secondaryAction = (data.secondaryAction as Record<string, unknown>) ?? {};
  const portfolioAction = (data.portfolioAction as Record<string, unknown>) ?? {};

  const defaultRoadmapItems =
    rawRoadmapItems.length > 0
      ? rawRoadmapItems
      : rawSteps.map((step) => ({
        title: (step.title as string) ?? "",
        description: (step.description as string) ?? "",
        points: [],
        image: (data.image as string) ?? "",
      }));

  return {
    badge: (data.badge as string) ?? "",
    heroTitleLines: Array.isArray(data.heroTitleLines)
      ? (data.heroTitleLines as string[]).join("\n")
      : (data.title as string) ?? "",
    heroDescription: (data.heroDescription as string) ?? (data.description as string) ?? "",
    primaryActionLabel: (primaryAction.label as string) ?? "",
    primaryActionHref: (primaryAction.href as string) ?? "",
    secondaryActionLabel: (secondaryAction.label as string) ?? "",
    secondaryActionHref: (secondaryAction.href as string) ?? "",
    roadmapTitle: (data.roadmapTitle as string) ?? "The Incubation Roadmap",
    roadmapSubtitle:
      (data.roadmapSubtitle as string) ?? "A structured transition from idea to global scale.",
    roadmapItems:
      defaultRoadmapItems.length > 0
        ? defaultRoadmapItems.map((item) => ({
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
          pointsLines: Array.isArray(item.points) ? (item.points as string[]).join("\n") : "",
          image: (item.image as string) ?? "",
        }))
        : [
          { title: "", description: "", pointsLines: "", image: "" },
          { title: "", description: "", pointsLines: "", image: "" },
          { title: "", description: "", pointsLines: "", image: "" },
        ],
    portfolioTitle: (data.portfolioTitle as string) ?? "Portfolio Highlights",
    portfolioDescription:
      (data.portfolioDescription as string) ??
      "See how we've helped disruptive startups navigate the complexities of international business growth.",
    portfolioActionLabel: (portfolioAction.label as string) ?? "View all stories ->",
    portfolioActionHref: (portfolioAction.href as string) ?? "/about",
    portfolioCards:
      rawPortfolioCards.length > 0
        ? rawPortfolioCards.map((card) => ({
          category: (card.category as string) ?? "",
          title: (card.title as string) ?? "",
          description: (card.description as string) ?? "",
          image: (card.image as string) ?? "",
          metrics: Array.isArray(card.metrics)
            ? (card.metrics as Record<string, unknown>[]).map((metric) => ({
              value: (metric.value as string) ?? "",
              label: (metric.label as string) ?? "",
            }))
            : [
              { value: "", label: "" },
              { value: "", label: "" },
            ],
        }))
        : [
          {
            category: "",
            title: "",
            description: "",
            image: "",
            metrics: [
              { value: "", label: "" },
              { value: "", label: "" },
            ],
          },
          {
            category: "",
            title: "",
            description: "",
            image: "",
            metrics: [
              { value: "", label: "" },
              { value: "", label: "" },
            ],
          },
        ],
    applicationTitle: (data.applicationTitle as string) ?? "Ready to Build Your Legacy?",
    applicationDescription:
      (data.applicationDescription as string) ??
      "We are looking for bold founders solving hard problems. Our next cohort application window is now open. Apply today and get access to the ecosystem you need to win.",
    applicationFields:
      rawApplicationFields.length > 0
        ? rawApplicationFields.map((field) => ({
          label: (field.label as string) ?? "",
          placeholder: (field.placeholder as string) ?? "",
        }))
        : [
          { label: "Full Name", placeholder: "Jane Doe" },
          { label: "Startup Name", placeholder: "Acme Inc." },
          { label: "Email Address", placeholder: "jane@startup.com" },
          {
            label: "Pitch Deck URL",
            placeholder: "https://dropbox.com/your-pitch-deck",
          },
        ],
    applicationSubmitLabel: (data.applicationSubmitLabel as string) ?? "Submit Application",
    applicationNote:
      (data.applicationNote as string) ??
      "Our team typically responds within 5-7 business days for initial screening.",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    steps:
      rawSteps.length > 0
        ? rawSteps.map((step, index) => ({
          number: typeof step.number === "number" ? step.number : index + 1,
          title: (step.title as string) ?? "",
          description: (step.description as string) ?? "",
        }))
        : [
          { number: 1, title: "", description: "" },
          { number: 2, title: "", description: "" },
          { number: 3, title: "", description: "" },
        ],
    image: (data.image as string) ?? "",
    statValue: ((data.stat as Record<string, unknown>)?.value as string) ?? "",
    statLabel: ((data.stat as Record<string, unknown>)?.label as string) ?? "",
  };
}

export function IncubationSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toIncubationDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IncubationFormValues>({ defaultValues });
  const image = useWatch({ control, name: "image" });
  const roadmapItems = useWatch({ control, name: "roadmapItems" });
  const portfolioCards = useWatch({ control, name: "portfolioCards" });

  function handleValid(values: IncubationFormValues) {
    const heroTitleLines = values.heroTitleLines
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    onSave({
      badge: values.badge,
      heroTitleLines,
      heroDescription: values.heroDescription,
      primaryAction: {
        label: values.primaryActionLabel,
        href: values.primaryActionHref,
      },
      secondaryAction: {
        label: values.secondaryActionLabel,
        href: values.secondaryActionHref,
      },
      roadmapTitle: values.roadmapTitle,
      roadmapSubtitle: values.roadmapSubtitle,
      roadmapItems: values.roadmapItems.map((item) => ({
        title: item.title,
        description: item.description,
        points: item.pointsLines
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        image: item.image,
      })),
      portfolioTitle: values.portfolioTitle,
      portfolioDescription: values.portfolioDescription,
      portfolioAction: {
        label: values.portfolioActionLabel,
        href: values.portfolioActionHref,
      },
      portfolioCards: values.portfolioCards.map((card) => ({
        category: card.category,
        title: card.title,
        description: card.description,
        image: card.image,
        metrics: card.metrics.map((metric) => ({
          value: metric.value,
          label: metric.label,
        })),
      })),
      applicationTitle: values.applicationTitle,
      applicationDescription: values.applicationDescription,
      applicationFields: (values.applicationFields ?? [])
        .filter(
          (field) =>
            Boolean(field) &&
            typeof field.label === "string" &&
            typeof field.placeholder === "string" &&
            field.label.trim().length > 0 &&
            field.placeholder.trim().length > 0,
        )
        .map((field) => ({
          label: field.label.trim(),
          placeholder: field.placeholder.trim(),
        })),
      applicationSubmitLabel: values.applicationSubmitLabel,
      applicationNote: values.applicationNote,
      title: values.title,
      description: values.description,
      steps: values.steps.map((step, index) => ({
        number: step.number ?? index + 1,
        title: step.title,
        description: step.description,
      })),
      image: values.image,
      stat: {
        value: values.statValue,
        label: values.statLabel,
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
        Hero Badge
        <input {...register("badge")} placeholder="ONE WORLD BUSINESS SCHOOL & INCUBATION CENTRE FZE" />
      </label>

      <label>
        Hero title lines (one per line)
        <textarea rows={3} {...register("heroTitleLines", { required: "Hero title is required" })} />
      </label>

      <label>
        Hero description
        <textarea rows={3} {...register("heroDescription", { required: "Hero description is required" })} />
      </label>

      <div className="admin-section-group">
        <h4>Hero actions</h4>
        <label>
          Primary action label
          <input {...register("primaryActionLabel", { required: "Primary action label is required" })} />
        </label>
        <label>
          Primary action href
          <input {...register("primaryActionHref", { required: "Primary action href is required" })} />
        </label>
        <label>
          Secondary action label
          <input {...register("secondaryActionLabel", { required: "Secondary action label is required" })} />
        </label>
        <label>
          Secondary action href
          <input {...register("secondaryActionHref", { required: "Secondary action href is required" })} />
        </label>
      </div>

      <label>
        Roadmap heading
        <input {...register("roadmapTitle", { required: "Roadmap heading is required" })} />
      </label>

      <label>
        Roadmap subheading
        <input {...register("roadmapSubtitle", { required: "Roadmap subheading is required" })} />
      </label>

      <div className="admin-section-group">
        <h4>Roadmap items</h4>
        {roadmapItems?.map((_, index) => (
          <div key={index} className="admin-section-card">
            <label>
              Item title
              <input {...register(`roadmapItems.${index}.title` as const, { required: true })} />
            </label>
            <label>
              Item description
              <textarea rows={3} {...register(`roadmapItems.${index}.description` as const, { required: true })} />
            </label>
            <label>
              Bullet points (one per line)
              <textarea rows={3} {...register(`roadmapItems.${index}.pointsLines` as const)} />
            </label>
            <input type="hidden" {...register(`roadmapItems.${index}.image` as const, { required: true })} />
            <ImageUploadField
              label="Roadmap image URL"
              value={roadmapItems?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`roadmapItems.${index}.image` as const, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/roadmap`}
            />
          </div>
        ))}
      </div>

      <label>
        Portfolio section title
        <input {...register("portfolioTitle", { required: "Portfolio title is required" })} />
      </label>

      <label>
        Portfolio section description
        <textarea rows={3} {...register("portfolioDescription", { required: "Portfolio description is required" })} />
      </label>

      <label>
        Portfolio action label
        <input {...register("portfolioActionLabel", { required: "Portfolio action label is required" })} />
      </label>

      <label>
        Portfolio action href
        <input {...register("portfolioActionHref", { required: "Portfolio action href is required" })} />
      </label>

      <div className="admin-section-group">
        <h4>Portfolio cards</h4>
        {portfolioCards?.map((_, cardIndex) => (
          <div key={cardIndex} className="admin-section-card">
            <label>
              Card category
              <input {...register(`portfolioCards.${cardIndex}.category` as const, { required: true })} />
            </label>
            <label>
              Card title
              <input {...register(`portfolioCards.${cardIndex}.title` as const, { required: true })} />
            </label>
            <label>
              Card description
              <textarea rows={3} {...register(`portfolioCards.${cardIndex}.description` as const, { required: true })} />
            </label>
            <input type="hidden" {...register(`portfolioCards.${cardIndex}.image` as const)} />
            <ImageUploadField
              label="Card background image URL"
              value={portfolioCards?.[cardIndex]?.image ?? ""}
              onChange={(value) =>
                setValue(`portfolioCards.${cardIndex}.image` as const, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/portfolio`}
            />
            <label>
              Metric 1 value
              <input {...register(`portfolioCards.${cardIndex}.metrics.0.value` as const, { required: true })} />
            </label>
            <label>
              Metric 1 label
              <input {...register(`portfolioCards.${cardIndex}.metrics.0.label` as const, { required: true })} />
            </label>
            <label>
              Metric 2 value
              <input {...register(`portfolioCards.${cardIndex}.metrics.1.value` as const, { required: true })} />
            </label>
            <label>
              Metric 2 label
              <input {...register(`portfolioCards.${cardIndex}.metrics.1.label` as const, { required: true })} />
            </label>
          </div>
        ))}
      </div>

      <div className="admin-section-group">
        <h4>Application block</h4>
        <label>
          Block title
          <input {...register("applicationTitle", { required: "Application title is required" })} />
        </label>
        <label>
          Block description
          <textarea
            rows={3}
            {...register("applicationDescription", {
              required: "Application description is required",
            })}
          />
        </label>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="admin-section-card">
            <label>
              Field {index + 1} label
              <input
                {...register(`applicationFields.${index}.label` as const, {
                  required: "Field label is required",
                })}
              />
            </label>
            <label>
              Field {index + 1} placeholder
              <input
                {...register(`applicationFields.${index}.placeholder` as const, {
                  required: "Field placeholder is required",
                })}
              />
            </label>
          </div>
        ))}
        <label>
          Submit button label
          <input
            {...register("applicationSubmitLabel", {
              required: "Submit button label is required",
            })}
          />
        </label>
        <label>
          Bottom note
          <input {...register("applicationNote", { required: "Bottom note is required" })} />
        </label>
      </div>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
          placeholder="From Idea to Global Scale"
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
          placeholder="Our Incubation Centre provides more than just desk space..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <input
        type="hidden"
        {...register("image", { required: "Image is required" })}
      />
      <ImageUploadField
        label="Image URL"
        value={image}
        onChange={(value) =>
          setValue("image", value, { shouldDirty: true, shouldValidate: true })
        }
        folder={`sections/${section.type}`}
      />
      {errors.image ? (
        <p className="admin-field-error">{errors.image.message}</p>
      ) : null}

      <label>
        Stat value
        <input
          {...register("statValue", { required: "Stat value is required" })}
          placeholder="50+"
        />
        {errors.statValue ? (
          <p className="admin-field-error">{errors.statValue.message}</p>
        ) : null}
      </label>

      <label>
        Stat label
        <input
          {...register("statLabel", { required: "Stat label is required" })}
          placeholder="Startups Accelerated"
        />
        {errors.statLabel ? (
          <p className="admin-field-error">{errors.statLabel.message}</p>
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

