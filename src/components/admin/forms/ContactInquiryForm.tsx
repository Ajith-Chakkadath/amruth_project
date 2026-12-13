"use client";

/* Shared import surface preserves the existing form behavior and markup while
   keeping each section independently maintainable. */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useMemo, useRef, type FormHTMLAttributes, type RefObject } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "../IconPicker";
import { adamClinicAboutCtaDefaults } from "@/data/adam-clinic-about-sections";
import { SectionForm, SectionFormProps, SectionHeading, FieldHint } from "./shared";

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
            { icon: "mail", label: "EMAIL CORRESPONDENCE", value: "care@adamclinic.com", note: "" },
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





