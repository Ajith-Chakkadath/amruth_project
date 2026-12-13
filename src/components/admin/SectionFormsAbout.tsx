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
import {
  staynexAboutAdvantageDefaults,
  staynexAboutOverviewDefaults,
  theaAboutCtaDefaults,
} from "@/data/staynex-about-sections";
import { SectionForm, SectionFormProps, SectionHeading, SectionRow, getFieldHintFromLabel, useAutoFieldHints } from "./SectionFormsShared";

function FieldHint({ children }: { children: string }) {
  return <p className="admin-field-hint">{children}</p>;
}

type AboutCtaFormValues = {
  title: string;
  description: string;
  emailPlaceholder: string;
  subscribeLabel: string;
  successMessage: string;
};

function toAboutCtaDefaultValues(data: Record<string, unknown>): AboutCtaFormValues {
  const title = Array.isArray(data.title)
    ? (data.title as string[]).join(" ")
    : typeof data.title === "string"
      ? data.title
      : theaAboutCtaDefaults.title;

  return {
    title,
    description: (data.description as string) || theaAboutCtaDefaults.description,
    emailPlaceholder:
      (data.emailPlaceholder as string) || theaAboutCtaDefaults.emailPlaceholder || "",
    subscribeLabel:
      (data.subscribeLabel as string) || theaAboutCtaDefaults.subscribeLabel || "Subscribe",
    successMessage:
      (data.successMessage as string) || theaAboutCtaDefaults.successMessage || "",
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
      title: values.title.trim(),
      description: values.description,
      emailPlaceholder: values.emailPlaceholder.trim(),
      subscribeLabel: values.subscribeLabel.trim(),
      successMessage: values.successMessage.trim(),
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
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Dark navy newsletter CTA at the bottom of the About page. Submissions are saved to the
        newsletter subscribers list in the admin panel.
      </p>

      <div className="admin-section-card" style={{ marginBottom: 16 }}>
        <h4 style={{ margin: "0 0 12px" }}>Section content</h4>
        <label>
          Main heading
          <input
            {...register("title", { required: "Title is required" })}
            placeholder="Ready to find your masterpiece?"
          />
          {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
        </label>

        <label>
          Subheading
          <textarea
            rows={3}
            {...register("description", { required: "Description is required" })}
            placeholder="Join our exclusive mailing list for early access to premium listings and market reports."
          />
          {errors.description ? (
            <p className="admin-field-error">{errors.description.message}</p>
          ) : null}
        </label>
      </div>

      <div className="admin-section-card">
        <h4 style={{ margin: "0 0 12px" }}>Subscribe form</h4>
        <label>
          Email input placeholder
          <input
            {...register("emailPlaceholder", { required: "Placeholder is required" })}
            placeholder="Your professional email"
          />
          {errors.emailPlaceholder ? (
            <p className="admin-field-error">{errors.emailPlaceholder.message}</p>
          ) : null}
        </label>

        <label>
          Subscribe button label
          <input
            {...register("subscribeLabel", { required: "Subscribe label is required" })}
            placeholder="Subscribe"
          />
          {errors.subscribeLabel ? (
            <p className="admin-field-error">{errors.subscribeLabel.message}</p>
          ) : null}
        </label>

        <label>
          Success message
          <textarea
            rows={2}
            {...register("successMessage", { required: "Success message is required" })}
            placeholder="Thank you for subscribing. You will receive our latest updates soon."
          />
          {errors.successMessage ? (
            <p className="admin-field-error">{errors.successMessage.message}</p>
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

type AboutHeroFormValues = {
  eyebrow: string;
  titleLines: string;
  description: string;
  sideCopy: string;
  image: string;
};

function toAboutHeroDefaultValues(data: Record<string, unknown>): AboutHeroFormValues {
  const titleLines = Array.isArray(data.titleLines)
    ? (data.titleLines as string[])
    : data.titleMain
      ? [(data.titleAccent as string) ?? "", data.titleMain as string].filter(Boolean)
      : ["Institutional", "Integrity", "By Design"];

  return {
    eyebrow: (data.eyebrow as string) ?? "ESTABLISHED 2024",
    titleLines: titleLines.join("\n"),
    description: (data.description as string) ?? "",
    sideCopy: (data.sideCopy as string) ?? "",
    image: ((data.image as string) ?? (data.backgroundImage as string) ?? ""),
  };
}

export function AboutHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutHeroDefaultValues(section.data),
    [section.data],
  );

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutHeroFormValues>({ defaultValues });

  const image = useWatch({ control, name: "image" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: AboutHeroFormValues) {
    onSave({
      eyebrow: values.eyebrow.trim(),
      titleLines: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description.trim(),
      sideCopy: values.sideCopy.trim(),
      image: values.image.trim(),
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
        Establishment label
        <input
          {...register("eyebrow", { required: "Establishment label is required" })}
          placeholder="ESTABLISHED 2024"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Main title (one line per row)
        <textarea
          rows={3}
          {...register("titleLines", { required: "Main title is required" })}
          placeholder={"Institutional\nIntegrity\nBy Design"}
        />
        <FieldHint>Each line becomes a row in the large heading, as on the About page.</FieldHint>
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Primary description
        <textarea
          rows={4}
          {...register("description", { required: "Primary description is required" })}
          placeholder="Staynex Real Estate LLC is a trusted property advisory company..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <label>
        Secondary text (right column)
        <textarea
          rows={3}
          {...register("sideCopy", { required: "Secondary text is required" })}
          placeholder="A digital environment where quiet authority meets architectural precision..."
        />
        {errors.sideCopy ? (
          <p className="admin-field-error">{errors.sideCopy.message}</p>
        ) : null}
      </label>

      <input type="hidden" {...register("image", { required: "Hero image is required" })} />

      <ImageUploadField
        label="Hero image"
        value={image}
        onChange={(value) =>
          setValue("image", value, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
        folder={`sections/${section.type}`}
        placeholder="/about/about-hero.jpg"
      />

      {errors.image ? <p className="admin-field-error">{errors.image.message}</p> : null}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

type AboutIntroFormValues = {
  eyebrow: string;
  title: string;
  description: string;
  subDescription: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  image1: string;
  image2: string;
};

function toAboutIntroDefaultValues(
  data: Record<string, unknown>,
): AboutIntroFormValues {
  const stats = Array.isArray(data.stats)
    ? (data.stats as Record<string, unknown>[])
    : staynexAboutOverviewDefaults.stats;
  const images = Array.isArray(data.images)
    ? (data.images as string[])
    : staynexAboutOverviewDefaults.images;

  return {
    eyebrow: (data.eyebrow as string) ?? staynexAboutOverviewDefaults.eyebrow,
    title: (data.title as string) ?? staynexAboutOverviewDefaults.title,
    description: (data.description as string) ?? staynexAboutOverviewDefaults.description,
    subDescription: (data.subDescription as string) ?? staynexAboutOverviewDefaults.subDescription,
    stat1Value: (stats[0]?.value as string) ?? staynexAboutOverviewDefaults.stats[0].value,
    stat1Label: (stats[0]?.label as string) ?? staynexAboutOverviewDefaults.stats[0].label,
    stat2Value: (stats[1]?.value as string) ?? staynexAboutOverviewDefaults.stats[1].value,
    stat2Label: (stats[1]?.label as string) ?? staynexAboutOverviewDefaults.stats[1].label,
    image1: (images[0] as string) ?? staynexAboutOverviewDefaults.images[0],
    image2: (images[1] as string) ?? "",
  };
}

export function AboutIntroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutIntroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutIntroFormValues>({ defaultValues });
  const image1 = useWatch({ control, name: "image1" });
  const image2 = useWatch({ control, name: "image2" });

  function handleValid(values: AboutIntroFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      subDescription: values.subDescription,
      stats: [
        { value: values.stat1Value, label: values.stat1Label },
        { value: values.stat2Value, label: values.stat2Label },
      ],
      images: [values.image1, values.image2],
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
        <input {...register("eyebrow", { required: "Eyebrow is required" })} />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
        />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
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

      <label>
        Additional paragraph (optional)
        <textarea rows={3} {...register("subDescription")} />
      </label>

      <label>
        Stat 1 Value
        <input {...register("stat1Value", { required: "Stat 1 value is required" })} />
        {errors.stat1Value ? (
          <p className="admin-field-error">{errors.stat1Value.message}</p>
        ) : null}
      </label>

      <label>
        Stat 1 Label
        <input {...register("stat1Label", { required: "Stat 1 label is required" })} />
        {errors.stat1Label ? (
          <p className="admin-field-error">{errors.stat1Label.message}</p>
        ) : null}
      </label>

      <label>
        Stat 2 Value
        <input {...register("stat2Value", { required: "Stat 2 value is required" })} />
        {errors.stat2Value ? (
          <p className="admin-field-error">{errors.stat2Value.message}</p>
        ) : null}
      </label>

      <label>
        Stat 2 Label
        <input {...register("stat2Label", { required: "Stat 2 label is required" })} />
        {errors.stat2Label ? (
          <p className="admin-field-error">{errors.stat2Label.message}</p>
        ) : null}
      </label>

      <input type="hidden" {...register("image1", { required: "Primary image is required" })} />
      <ImageUploadField
        label="Primary image URL"
        value={image1}
        onChange={(value) =>
          setValue("image1", value, { shouldDirty: true, shouldValidate: true })
        }
        folder={`sections/${section.type}`}
      />
      {errors.image1 ? (
        <p className="admin-field-error">{errors.image1.message}</p>
      ) : null}

      <input type="hidden" {...register("image2", { required: "Secondary image is required" })} />
      <ImageUploadField
        label="Secondary image URL"
        value={image2}
        onChange={(value) =>
          setValue("image2", value, { shouldDirty: true, shouldValidate: true })
        }
        folder={`sections/${section.type}`}
      />
      {errors.image2 ? (
        <p className="admin-field-error">{errors.image2.message}</p>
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

type AboutVisionMissionCardFormValue = {
  title: string;
  description: string;
  icon: string;
  iconImage: string;
  accentColor: string;
};

type AboutVisionMissionFormValues = {
  items: AboutVisionMissionCardFormValue[];
  visionTitle: string;
  visionQuote: string;
  visionBadge: string;
  visionActionLabel: string;
  visionActionHref: string;
};

function toAboutVisionMissionDefaultValues(
  data: Record<string, unknown>,
): AboutVisionMissionFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : Array.isArray(data.cards)
      ? (data.cards as Record<string, unknown>[])
      : [];

  return {
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
          icon: (item.icon as string) ?? "",
          iconImage: (item.iconImage as string) ?? "",
          accentColor: (item.accentColor as string) ?? "#0b3d91",
        }))
        : [
          {
            title: "Our Mission",
            description: "",
            icon: "Zap",
            iconImage: "",
            accentColor: "#0b3d91",
          },
          {
            title: "Our Vision",
            description: "",
            icon: "Eye",
            iconImage: "",
            accentColor: "#c8a96a",
          },
        ],
    visionTitle:
      ((data.vision as Record<string, unknown> | undefined)?.title as string) ??
      "VISION 2030",
    visionQuote:
      ((data.vision as Record<string, unknown> | undefined)?.quote as string) ??
      "",
    visionBadge:
      ((data.vision as Record<string, unknown> | undefined)?.badge as string) ??
      "PROTOCOL ACTIVE",
    visionActionLabel:
      (((data.vision as Record<string, unknown> | undefined)?.action as Record<string, unknown> | undefined)?.label as string) ??
      "",
    visionActionHref:
      (((data.vision as Record<string, unknown> | undefined)?.action as Record<string, unknown> | undefined)?.href as string) ??
      "",
  };
}

export function AboutVisionMissionSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutVisionMissionDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AboutVisionMissionFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });

  function handleValid(values: AboutVisionMissionFormValues) {
    onSave({
      items: values.items.map((item) => ({
        title: item.title,
        description: item.description,
        icon: item.icon || undefined,
        iconImage: item.iconImage || undefined,
        accentColor: item.accentColor,
      })),
      vision: {
        title: values.visionTitle,
        quote: values.visionQuote,
        badge: values.visionBadge,
        action:
          values.visionActionLabel.trim() && values.visionActionHref.trim()
            ? {
              label: values.visionActionLabel.trim(),
              href: values.visionActionHref.trim(),
            }
            : undefined,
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
        <h4>Mission and Vision Cards</h4>

        <div className="admin-section-group">
          <h4>Vision 2030 block</h4>
          <label>
            Vision title
            <input
              {...register("visionTitle", {
                required: "Vision title is required",
              })}
            />
          </label>
          <label>
            Vision quote
            <textarea
              rows={4}
              {...register("visionQuote", {
                required: "Vision quote is required",
              })}
            />
          </label>
          <label>
            Vision badge text
            <input
              {...register("visionBadge", {
                required: "Vision badge is required",
              })}
            />
          </label>
          <label>
            Vision button label (optional)
            <input
              {...register("visionActionLabel")}
              placeholder="DOWNLOAD REPORT"
            />
          </label>
          <label>
            Vision button link (optional)
            <input
              {...register("visionActionHref")}
              placeholder="/files/report.pdf"
            />
          </label>
        </div>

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
              Card Title
              <input
                {...register(`items.${index}.title`, { required: true })}
              />
            </label>
            <label>
              Description
              <textarea
                rows={4}
                {...register(`items.${index}.description`, { required: true })}
              />
            </label>
            <label>
              Choose Icon
              <Controller
                control={control}
                name={`items.${index}.icon`}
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
            {/* <input type="hidden" {...register(`cards.${index}.iconImage`)} />
            <ImageUploadField
              label="Custom icon image URL"
              value={cards?.[index]?.iconImage ?? ""}
              onChange={(value) =>
                setValue(`cards.${index}.iconImage`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/icons`}
            /> */}
            <label>
              Accent color
              <input
                {...register(`items.${index}.accentColor`, { required: true })}
                placeholder="#0b3d91"
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length <= 2}
            >
              Remove card
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          disabled={fields.length >= 2}
          onClick={() =>
            append({
              title: "",
              description: "",
              icon: "",
              iconImage: "",
              accentColor: "#0b3d91",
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

type AboutFrameworkPillarFormValue = {
  letter: string;
  title: string;
  description: string;
};

type AboutFrameworkFormValues = {
  title: string;
  description: string;
  pillars: AboutFrameworkPillarFormValue[];
};

function toAboutFrameworkDefaultValues(
  data: Record<string, unknown>,
): AboutFrameworkFormValues {
  const rawPillars = Array.isArray(data.pillars)
    ? (data.pillars as Record<string, unknown>[])
    : [];

  const fallbackPillars: AboutFrameworkPillarFormValue[] = [
    { letter: "O", title: "Operational Excellence", description: "" },
    { letter: "N", title: "Next-Gen Learning", description: "" },
    { letter: "E", title: "Entrepreneurial Growth", description: "" },
  ];

  return {
    title: (data.title as string) ?? "The O.N.E Framework",
    description: (data.description as string) ?? "",
    pillars:
      rawPillars.length > 0
        ? rawPillars.map((item) => ({
          letter: (item.letter as string) ?? "",
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
        }))
        : fallbackPillars,
  };
}

export function AboutFrameworkSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutFrameworkDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AboutFrameworkFormValues>({ defaultValues });
  const { fields } = useFieldArray({ control, name: "pillars" });

  function handleValid(values: AboutFrameworkFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      pillars: values.pillars.map((pillar) => ({
        letter: pillar.letter.trim(),
        title: pillar.title.trim(),
        description: pillar.description.trim(),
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
        Framework Title
        <input {...register("title", { required: true })} />
      </label>

      <label>
        Framework Description
        <textarea rows={3} {...register("description", { required: true })} />
      </label>

      <div>
        <h4>Framework Pillars (O, N, E)</h4>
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
              Letter
              <input {...register(`pillars.${index}.letter`, { required: true })} />
            </label>
            <label>
              Title
              <input {...register(`pillars.${index}.title`, { required: true })} />
            </label>
            <label>
              Description
              <textarea
                rows={4}
                {...register(`pillars.${index}.description`, { required: true })}
              />
            </label>
          </div>
        ))}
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

type AdvantagePoint = { title: string; description: string };

type AboutAdvantageFormValues = {
  title: string;
  points: AdvantagePoint[];
  image: string;
  secondaryImage: string;
};

function toAboutAdvantageDefaultValues(
  data: Record<string, unknown>,
): AboutAdvantageFormValues {
  const rawPoints = Array.isArray(data.points) ? data.points : staynexAboutAdvantageDefaults.points;
  const points = rawPoints.map((point) => {
    if (typeof point === "string") {
      return { title: point, description: "" };
    }
    const item = point as { title?: string; description?: string };
    return {
      title: item.title ?? "",
      description: item.description ?? "",
    };
  });

  const title =
    typeof data.title === "string"
      ? data.title
      : Array.isArray(data.title)
        ? (data.title as string[]).join(" ")
        : staynexAboutAdvantageDefaults.title;

  return {
    title,
    points: points.length > 0 ? points : staynexAboutAdvantageDefaults.points,
    image: (data.image as string) ?? staynexAboutAdvantageDefaults.image,
    secondaryImage:
      (data.secondaryImage as string) ?? staynexAboutAdvantageDefaults.secondaryImage,
  };
}

export function AboutAdvantageSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutAdvantageDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutAdvantageFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "points" });
  const image = useWatch({ control, name: "image" });
  const secondaryImage = useWatch({ control, name: "secondaryImage" });

  function handleValid(values: AboutAdvantageFormValues) {
    onSave({
      title: values.title.trim(),
      points: values.points
        .map((point) => ({
          title: point.title.trim(),
          description: point.description.trim(),
        }))
        .filter((point) => point.title),
      image: values.image,
      secondaryImage: values.secondaryImage,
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
      <p className="admin-muted" style={{ marginBottom: 16 }}>
        Market expertise section with two staggered images and feature list with checkmarks.
      </p>

      <label>
        Section title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
      </label>

      <h4>Feature items</h4>
      {fields.map((field, index) => (
        <div key={field.id} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
          <label>
            Feature title
            <input {...register(`points.${index}.title`, { required: true })} />
          </label>
          <label>
            Feature description
            <textarea rows={2} {...register(`points.${index}.description`, { required: true })} />
          </label>
          {fields.length > 1 ? (
            <button type="button" onClick={() => remove(index)}>
              Remove feature
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ title: "", description: "" })}
        style={{ marginBottom: 16 }}
      >
        Add feature
      </button>

      <input type="hidden" {...register("image", { required: "Primary image is required" })} />
      <ImageUploadField
        label="Primary image (tall)"
        value={image}
        onChange={(value) =>
          setValue("image", value, { shouldDirty: true, shouldValidate: true })
        }
        folder={`sections/${section.type}`}
      />
      {errors.image ? <p className="admin-field-error">{errors.image.message}</p> : null}

      <input type="hidden" {...register("secondaryImage")} />
      <ImageUploadField
        label="Secondary image (square, optional)"
        value={secondaryImage}
        onChange={(value) => setValue("secondaryImage", value, { shouldDirty: true })}
        folder={`sections/${section.type}`}
      />

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}

type AboutValueItemFormValue = {
  title: string;
  description: string;
  icon: string;
  iconImage: string;
};

type AboutValuesFormValues = {
  title: string;
  description: string;
  region: string;
  reachTitle: string;
  reachImage: string;
  reachMetric1Value: string;
  reachMetric1Label: string;
  reachMetric2Value: string;
  reachMetric2Label: string;
  reachMetric3Value: string;
  reachMetric3Label: string;
  reachMetric4Value: string;
  reachMetric4Label: string;
  items: AboutValueItemFormValue[];
};

function toAboutValuesDefaultValues(
  data: Record<string, unknown>,
): AboutValuesFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : [];

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    region: (data.region as string) ?? "DUBAI, UNITED ARAB EMIRATES",
    reachTitle:
      ((data.reach as Record<string, unknown> | undefined)?.title as string) ??
      "GLOBAL REACH",
    reachImage:
      ((data.reach as Record<string, unknown> | undefined)?.image as string) ??
      "/home/headquarters.png",
    reachMetric1Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[0]
            ?.value
          : "0.4MS") ?? "",
      ),
    reachMetric1Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[0]
            ?.label
          : "LOCAL LATENCY") ?? "",
      ),
    reachMetric2Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[1]
            ?.value
          : "500PB") ?? "",
      ),
    reachMetric2Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[1]
            ?.label
          : "DATA MANAGED") ?? "",
      ),
    reachMetric3Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[2]
            ?.value
          : "128-BIT") ?? "",
      ),
    reachMetric3Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[2]
            ?.label
          : "ENCRYPTION STANDARD") ?? "",
      ),
    reachMetric4Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[3]
            ?.value
          : "24/7") ?? "",
      ),
    reachMetric4Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[3]
            ?.label
          : "THREAT MONITORING") ?? "",
      ),
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
          title: (item.title as string) ?? "",
          description: (item.description as string) ?? "",
          icon: (item.icon as string) ?? "",
          iconImage: (item.iconImage as string) ?? "",
        }))
        : [{ title: "", description: "", icon: "", iconImage: "" }],
  };
}

export function AboutValuesSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutValuesDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutValuesFormValues>({ defaultValues });
  const reachImage = useWatch({ control, name: "reachImage" });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });

  function handleValid(values: AboutValuesFormValues) {
    onSave({
      title: values.title,
      description: values.description || undefined,
      region: values.region,
      items: values.items.map((item) => ({
        title: item.title,
        description: item.description,
        icon: item.icon || undefined,
        iconImage: item.iconImage || undefined,
      })),
      reach: {
        title: values.reachTitle,
        image: values.reachImage,
        metrics: [
          { value: values.reachMetric1Value, label: values.reachMetric1Label },
          { value: values.reachMetric2Value, label: values.reachMetric2Label },
          { value: values.reachMetric3Value, label: values.reachMetric3Label },
          { value: values.reachMetric4Value, label: values.reachMetric4Label },
        ],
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
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Subtitle / description
        <textarea rows={3} {...register("description")} />
      </label>

      <label>
        Region label
        <input {...register("region", { required: "Region is required" })} />
      </label>

      <div>
        <h4>Global reach block</h4>
        <label>
          Title
          <input {...register("reachTitle", { required: true })} />
        </label>
        <input type="hidden" {...register("reachImage")} />
        <ImageUploadField
          label="Image URL"
          value={reachImage}
          onChange={(value) =>
            setValue("reachImage", value, { shouldDirty: true, shouldValidate: true })
          }
          folder={`sections/${section.type}/reach`}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label>
            Metric 1 value
            <input {...register("reachMetric1Value", { required: true })} />
          </label>
          <label>
            Metric 1 label
            <input {...register("reachMetric1Label", { required: true })} />
          </label>
          <label>
            Metric 2 value
            <input {...register("reachMetric2Value", { required: true })} />
          </label>
          <label>
            Metric 2 label
            <input {...register("reachMetric2Label", { required: true })} />
          </label>
          <label>
            Metric 3 value
            <input {...register("reachMetric3Value", { required: true })} />
          </label>
          <label>
            Metric 3 label
            <input {...register("reachMetric3Label", { required: true })} />
          </label>
          <label>
            Metric 4 value
            <input {...register("reachMetric4Value", { required: true })} />
          </label>
          <label>
            Metric 4 label
            <input {...register("reachMetric4Label", { required: true })} />
          </label>
        </div>
      </div>

      <div>
        <h4>Value cards</h4>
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
            <label>
              Icon
              <Controller
                name={`items.${index}.icon`}
                control={control}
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
            {/* <input type="hidden" {...register(`items.${index}.iconImage`)} />
            <ImageUploadField
              label="Custom icon image URL"
              value={items?.[index]?.iconImage ?? ""}
              onChange={(value) =>
                setValue(`items.${index}.iconImage`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/icons`}
            /> */}
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove value
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({ title: "", description: "", icon: "", iconImage: "" })
          }
        >
          Add value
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

type AboutMissionFormValues = {
  label: string;
  headlineLead: string;
  headlineBold: string;
  description: string;
  pillar1Title: string;
  pillar1Description: string;
  pillar2Title: string;
  pillar2Description: string;
};

function toAboutMissionDefaults(data: Record<string, unknown>): AboutMissionFormValues {
  const pillars = Array.isArray(data.pillars) ? (data.pillars as Record<string, unknown>[]) : [];
  const p1 = pillars[0] ?? {};
  const p2 = pillars[1] ?? {};
  return {
    label: (data.label as string) ?? "",
    headlineLead: (data.headlineLead as string) ?? "",
    headlineBold: (data.headlineBold as string) ?? "",
    description: (data.description as string) ?? "",
    pillar1Title: (p1.title as string) ?? "",
    pillar1Description: (p1.description as string) ?? "",
    pillar2Title: (p2.title as string) ?? "",
    pillar2Description: (p2.description as string) ?? "",
  };
}

export function AboutMissionSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AboutMissionFormValues>({
    defaultValues: useMemo(() => toAboutMissionDefaults(section.data), [section.data]),
  });
  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((v) =>
        onSave({
          label: v.label.trim(),
          headlineLead: v.headlineLead.trim(),
          headlineBold: v.headlineBold.trim(),
          description: v.description.trim(),
          pillars: [
            { title: v.pillar1Title.trim(), description: v.pillar1Description.trim() },
            { title: v.pillar2Title.trim(), description: v.pillar2Description.trim() },
          ],
        }))}
    >
      <SectionHeading section={section} />
      <label>Label<input {...register("label")} /></label>
      <label>Headline lead<textarea rows={2} {...register("headlineLead")} /></label>
      <label>Headline bold<textarea rows={2} {...register("headlineBold")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Pillar 1 title<input {...register("pillar1Title")} /></label>
      <label>Pillar 1 description<textarea rows={2} {...register("pillar1Description")} /></label>
      <label>Pillar 2 title<input {...register("pillar2Title")} /></label>
      <label>Pillar 2 description<textarea rows={2} {...register("pillar2Description")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

type AboutLeadershipMemberFormValue = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

type AboutLeadershipFormValues = {
  title: string;
  asideLabel: string;
  members: AboutLeadershipMemberFormValue[];
};

function toAboutLeadershipDefaults(data: Record<string, unknown>): AboutLeadershipFormValues {
  const members = Array.isArray(data.members) ? (data.members as Record<string, unknown>[]) : [];
  return {
    title: (data.title as string) ?? "",
    asideLabel: (data.asideLabel as string) ?? "",
    members:
      members.length > 0
        ? members.map((member) => ({
          name: (member.name as string) ?? "",
          role: (member.role as string) ?? "",
          bio: (member.bio as string) ?? "",
          image: (member.image as string) ?? "",
        }))
        : [{ name: "", role: "", bio: "", image: "" }],
  };
}

export function AboutLeadershipSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutLeadershipDefaults(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutLeadershipFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "members" });
  const watchedMembers = useWatch({ control, name: "members" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: AboutLeadershipFormValues) {
    onSave({
      title: values.title.trim(),
      asideLabel: values.asideLabel.trim(),
      members: values.members
        .map((member) => ({
          name: member.name.trim(),
          role: member.role.trim(),
          bio: member.bio.trim(),
          image: member.image.trim(),
        }))
        .filter((member) => member.name || member.role || member.bio || member.image),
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
        {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
      </label>

      <label>
        Aside label
        <input {...register("asideLabel", { required: "Aside label is required" })} />
        {errors.asideLabel ? (
          <p className="admin-field-error">{errors.asideLabel.message}</p>
        ) : null}
      </label>

      <div className="admin-section-group">
        <h4>Leadership cards</h4>
        <FieldHint>Each card appears in the leadership grid on the About page.</FieldHint>

        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <h5 style={{ margin: "0 0 12px" }}>Leader {index + 1}</h5>

            <label>
              Name
              <input
                {...register(`members.${index}.name`, { required: "Name is required" })}
                placeholder="MARCUS THORNE"
              />
              {errors.members?.[index]?.name ? (
                <p className="admin-field-error">{errors.members[index]?.name?.message}</p>
              ) : null}
            </label>

            <label>
              Role
              <input
                {...register(`members.${index}.role`, { required: "Role is required" })}
                placeholder="CHIEF EXECUTIVE OFFICER"
              />
              {errors.members?.[index]?.role ? (
                <p className="admin-field-error">{errors.members[index]?.role?.message}</p>
              ) : null}
            </label>

            <label>
              Bio
              <textarea
                rows={3}
                {...register(`members.${index}.bio`, { required: "Bio is required" })}
              />
              {errors.members?.[index]?.bio ? (
                <p className="admin-field-error">{errors.members[index]?.bio?.message}</p>
              ) : null}
            </label>

            <input type="hidden" {...register(`members.${index}.image`, { required: true })} />
            <ImageUploadField
              label="Portrait image"
              value={watchedMembers?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`members.${index}.image`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/members`}
              placeholder="/about/leader-1.jpg"
            />
            {errors.members?.[index]?.image ? (
              <p className="admin-field-error">{errors.members[index]?.image?.message}</p>
            ) : null}

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove leader
            </button>
          </div>
        ))}

        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              name: "",
              role: "",
              bio: "",
              image: "",
            })
          }
        >
          Add leader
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

type AboutRegulatoryFormValues = {
  badge: string;
  title: string;
  description: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  cardTitle: string;
  cardItems: string;
};

function toAboutRegulatoryDefaults(data: Record<string, unknown>): AboutRegulatoryFormValues {
  const stats = Array.isArray(data.stats) ? (data.stats as Record<string, unknown>[]) : [];
  const s1 = stats[0] ?? {};
  const s2 = stats[1] ?? {};
  return {
    badge: (data.badge as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    stat1Value: (s1.value as string) ?? "",
    stat1Label: (s1.label as string) ?? "",
    stat2Value: (s2.value as string) ?? "",
    stat2Label: (s2.label as string) ?? "",
    cardTitle: (data.cardTitle as string) ?? "",
    cardItems: Array.isArray(data.cardItems) ? (data.cardItems as string[]).join("\n") : "",
  };
}

export function AboutRegulatorySectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AboutRegulatoryFormValues>({
    defaultValues: useMemo(() => toAboutRegulatoryDefaults(section.data), [section.data]),
  });
  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((v) =>
        onSave({
          badge: v.badge.trim(),
          title: v.title.trim(),
          description: v.description.trim(),
          stats: [
            { value: v.stat1Value.trim(), label: v.stat1Label.trim() },
            { value: v.stat2Value.trim(), label: v.stat2Label.trim() },
          ],
          cardTitle: v.cardTitle.trim(),
          cardItems: v.cardItems.split("\n").map((x) => x.trim()).filter(Boolean),
        }))}
    >
      <SectionHeading section={section} />
      <label>Badge<input {...register("badge")} /></label>
      <label>Title<input {...register("title")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Stat 1 value<input {...register("stat1Value")} /></label>
      <label>Stat 1 label<input {...register("stat1Label")} /></label>
      <label>Stat 2 value<input {...register("stat2Value")} /></label>
      <label>Stat 2 label<input {...register("stat2Label")} /></label>
      <label>Card title<input {...register("cardTitle")} /></label>
      <label>Card items (one per line)<textarea rows={4} {...register("cardItems")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}
