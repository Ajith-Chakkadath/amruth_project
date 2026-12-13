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
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { SectionForm, SectionFormProps, SectionHeading, SectionRow, getFieldHintFromLabel, useAutoFieldHints } from "./SectionFormsShared";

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
    formState: { errors, isSubmitting },
  } = useForm<ContactHeroFormValues>({ defaultValues });
  const backgroundImage = useWatch({ control, name: "backgroundImage" });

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
        : "Expert Guidance for Your Property Goals."),
    submitLabel: (data.submitLabel as string) ?? "Submit Request",
    fullNameLabel: (formFields.fullNameLabel as string) ?? "FULL NAME",
    fullNamePlaceholder: (formFields.fullNamePlaceholder as string) ?? "Dr. Sarah Al-Maktoum",
    workEmailLabel: (formFields.workEmailLabel as string) ?? "EMAIL",
    workEmailPlaceholder: (formFields.workEmailPlaceholder as string) ?? "sarah.a@facility.ae",
    companyLabel: (formFields.companyLabel as string) ?? "FACILITY NAME",
    companyPlaceholder: (formFields.companyPlaceholder as string) ?? "Company or Organization",
    phoneLabel: (formFields.phoneLabel as string) ?? "PHONE NUMBER",
    phonePlaceholder: (formFields.phonePlaceholder as string) ?? "+971 50 123 4567",
    interestLabel: (formFields.interestLabel as string) ?? "REQUEST TYPE",
    interestPlaceholder:
      (formFields.interestPlaceholder as string) ?? "Select a service category",
    inquiryOptionsText: inquiryOptions.join("\n"),
    messageLabel: (formFields.messageLabel as string) ?? "MESSAGE",
    messagePlaceholder:
      (formFields.messagePlaceholder as string) ??
      "Tell us how we can help with your property requirements...",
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
          { icon: "mail", label: "EMAIL CORRESPONDENCE", value: "info@staynex.com", note: "" },
          {
            icon: "clock",
            label: "OFFICE HOURS",
            value: "Mon - Fri: 08:00 - 18:00",
            note: "24/7 Support for Priority Clients",
          },
        ],
    hoursHeading: (data.hoursHeading as string) ?? "Regulatory Compliance Guaranteed",
    complianceText:
      (data.complianceText as string) ??
      (hoursRows.length > 0
        ? hoursRows.map((row) => [row.days, row.hours].filter(Boolean).join(" ")).join(" ")
        : "All property inquiries are handled with professional care and client confidentiality."),
    hoursRows:
      hoursRows.length > 0
        ? hoursRows
        : [{ days: "", hours: "" }],
    matrixLabel: (matrix.label as string) ?? "Dubai Headquarters",
    matrixTitle: (matrix.title as string) ?? "Business Bay, Prism Tower",
    matrixSubtitle: (matrix.subtitle as string) ?? "Level 24, Suite 2405, Dubai, UAE.",
    matrixMapImage:
      (matrix.mapImage as string) ?? (data.mapImage as string) ?? "/contact/uae-map.jpg",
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
        <input type="hidden" {...register("matrixMapImage", { required: true })} />
        <ImageUploadField
          label="Map image"
          value={matrixMapImage}
          onChange={(value) =>
            setValue("matrixMapImage", value, { shouldDirty: true, shouldValidate: true })
          }
          folder={`sections/${section.type}`}
          placeholder="/contact/uae-map.jpg"
        />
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
