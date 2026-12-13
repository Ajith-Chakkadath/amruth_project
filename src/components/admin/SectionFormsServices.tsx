"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type FormHTMLAttributes,
  type RefObject,
} from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "./IconPicker";
import { SectionForm, SectionFormProps, SectionHeading, SectionRow, getFieldHintFromLabel, useAutoFieldHints } from "./SectionFormsShared";

function FieldHint({ children }: { children: string }) {
  return <p className="admin-field-hint">{children}</p>;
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
          { icon: "tokenize", title: "Asset Tokenization", description: "" },
          { icon: "architecture", title: "Contract Architecture", description: "" },
          { icon: "compliance", title: "Regulatory Advisory", description: "" },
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
    formState: { errors, isSubmitting },
  } = useForm<GlobalStandardsFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "pillars" });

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
        Eyebrow
        <input
          {...register("eyebrow", { required: "Eyebrow is required" })}
          placeholder="CAPABILITIES"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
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
          placeholder="Leveraging advanced smart contract engineering to deliver robust digital asset solutions for the global market."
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

type ServicesLicensingFormValues = {
  eyebrow: string;
  titleLines: string;
  description: string;
  reliabilityTitle: string;
  reliabilityDescription: string;
  card1Title: string;
  card1Description: string;
  card1LinkLabel: string;
  card1LinkHref: string;
  card1Icon: string;
  card2Title: string;
  card2Description: string;
  card2LinkLabel: string;
  card2LinkHref: string;
  card2Icon: string;
  licenseRows: string;
  complianceNotice: string;
};

function toServicesLicensingDefaultValues(data: Record<string, unknown>): ServicesLicensingFormValues {
  const title = Array.isArray(data.title) ? (data.title as string[]).join("\n") : "";
  const cards = Array.isArray(data.cards) ? (data.cards as Record<string, unknown>[]) : [];
  const card1 = cards[0] ?? {};
  const card2 = cards[1] ?? {};
  const licenses = Array.isArray(data.licenses) ? (data.licenses as Record<string, unknown>[]) : [];
  return {
    eyebrow: (data.eyebrow as string) ?? "",
    titleLines: title,
    description: (data.description as string) ?? "",
    reliabilityTitle: (data.reliabilityTitle as string) ?? "",
    reliabilityDescription: (data.reliabilityDescription as string) ?? "",
    card1Title: (card1.title as string) ?? "",
    card1Description: (card1.description as string) ?? "",
    card1LinkLabel: (card1.linkLabel as string) ?? "",
    card1LinkHref: (card1.linkHref as string) ?? "",
    card1Icon: (card1.icon as string) ?? "",
    card2Title: (card2.title as string) ?? "",
    card2Description: (card2.description as string) ?? "",
    card2LinkLabel: (card2.linkLabel as string) ?? "",
    card2LinkHref: (card2.linkHref as string) ?? "",
    card2Icon: (card2.icon as string) ?? "",
    licenseRows: licenses
      .map((row) =>
        [
          row.licenseNumber ?? "",
          row.authority ?? "",
          row.legalType ?? "",
          row.location ?? "",
          row.status ?? "LICENSED",
        ].join(" | "),
      )
      .join("\n"),
    complianceNotice: (data.complianceNotice as string) ?? "",
  };
}

export function ServicesLicensingSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<ServicesLicensingFormValues>({
    defaultValues: useMemo(() => toServicesLicensingDefaultValues(section.data), [section.data]),
  });

  function handleValid(values: ServicesLicensingFormValues) {
    const licenses = values.licenseRows
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [licenseNumber = "", authority = "", legalType = "", location = "", status = "LICENSED"] = line
          .split("|")
          .map((part) => part.trim());
        return { licenseNumber, authority, legalType, location, status };
      });

    onSave({
      eyebrow: values.eyebrow.trim(),
      title: values.titleLines.split("\n").map((x) => x.trim()).filter(Boolean),
      description: values.description.trim(),
      reliabilityTitle: values.reliabilityTitle.trim(),
      reliabilityDescription: values.reliabilityDescription.trim(),
      cards: [
        {
          title: values.card1Title.trim(),
          description: values.card1Description.trim(),
          linkLabel: values.card1LinkLabel.trim(),
          linkHref: values.card1LinkHref.trim(),
          icon: values.card1Icon.trim(),
        },
        {
          title: values.card2Title.trim(),
          description: values.card2Description.trim(),
          linkLabel: values.card2LinkLabel.trim(),
          linkHref: values.card2LinkHref.trim(),
          icon: values.card2Icon.trim(),
        },
      ],
      licenses,
      complianceNotice: values.complianceNotice.trim(),
    });
  }

  return (
    <SectionForm className="admin-form admin-section-form" onSubmit={handleSubmit(handleValid)}>
      <SectionHeading section={section} />
      <label>Eyebrow<input {...register("eyebrow")} /></label>
      <label>Title lines (one per line)<textarea rows={3} {...register("titleLines")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Reliability title<input {...register("reliabilityTitle")} /></label>
      <label>Reliability description<textarea rows={3} {...register("reliabilityDescription")} /></label>
      <div className="admin-section-group">
        <h4>Card 1</h4>
        <label>Title<input {...register("card1Title")} /></label>
        <label>Description<textarea rows={3} {...register("card1Description")} /></label>
        <label>Link label<input {...register("card1LinkLabel")} /></label>
        <label>Link href<input {...register("card1LinkHref")} /></label>
        <label>Icon<input {...register("card1Icon")} /></label>
      </div>
      <div className="admin-section-group">
        <h4>Card 2</h4>
        <label>Title<input {...register("card2Title")} /></label>
        <label>Description<textarea rows={3} {...register("card2Description")} /></label>
        <label>Link label<input {...register("card2LinkLabel")} /></label>
        <label>Link href<input {...register("card2LinkHref")} /></label>
        <label>Icon<input {...register("card2Icon")} /></label>
      </div>
      <label>
        License rows (one per line)
        <textarea rows={5} {...register("licenseRows")} />
      </label>
      <FieldHint>Format: license number | authority | legal type | location | status</FieldHint>
      <label>Compliance notice<textarea rows={4} {...register("complianceNotice")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}
