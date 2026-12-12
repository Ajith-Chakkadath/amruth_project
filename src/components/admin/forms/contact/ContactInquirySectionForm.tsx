"use client";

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
import CapabilityIconPicker from "@/components/admin/CapabilityIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import { PROJECTS_INTEGRITY_DEFAULT_ITEMS } from "@/components/icons/ProjectsIntegrityIcon";
import ServicesLicensingIconPicker from "@/components/admin/ServicesLicensingIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "../../IconPicker";
import { SectionForm, SectionFormProps, SectionHeading, FieldHint } from "../form-shared";

type ContactHqFormValue = {
  icon: string;
  value: string;
};

type ContactHoursFormValue = {
  days: string;
  hours: string;
};

type ContactInquiryFormValues = {
  heroEyebrow: string;
  heroTitle: string;
  heroSideCopy: string;
  submitLabel: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  workEmailLabel: string;
  workEmailPlaceholder: string;
  interestLabel: string;
  interestPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  successMessage: string;
  errorMessage: string;
  hqHeading: string;
  hqContacts: ContactHqFormValue[];
  hoursHeading: string;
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

  return {
    heroEyebrow: (data.heroEyebrow as string) ?? "CONTACT CHANNELS",
    heroTitle:
      (data.heroTitle as string) ??
      (Array.isArray(data.heroTitleLines)
        ? (data.heroTitleLines as string[]).join(" ")
        : "Connect with our Partners"),
    heroSideCopy:
      (data.heroSideCopy as string) ??
      "Facilitating digital asset mobility for institutional ecosystems with architectural precision and regulatory rigor.",
    submitLabel: (data.submitLabel as string) ?? "SUBMIT INQUIRY",
    fullNameLabel: (formFields.fullNameLabel as string) ?? "NAME",
    fullNamePlaceholder: (formFields.fullNamePlaceholder as string) ?? "Johnathan Doe",
    workEmailLabel: (formFields.workEmailLabel as string) ?? "INSTITUTIONAL EMAIL",
    workEmailPlaceholder:
      (formFields.workEmailPlaceholder as string) ?? "j.doe@institution.com",
    interestLabel: (formFields.interestLabel as string) ?? "SUBJECT",
    interestPlaceholder:
      (formFields.interestPlaceholder as string) ?? "Inquiry: Asset Management Protocol",
    messageLabel: (formFields.messageLabel as string) ?? "PROJECT SUMMARY",
    messagePlaceholder:
      (formFields.messagePlaceholder as string) ??
      "Briefly describe your institutional requirements...",
    successMessage:
      (formFields.successMessage as string) ??
      "Thank you â our institutional relations team will be in touch shortly.",
    errorMessage: (formFields.errorMessage as string) ?? "Network error",
    hqHeading: (data.hqHeading as string) ?? "Global Headquarters",
    hqContacts:
      hqContacts.length > 0
        ? hqContacts
        : [
            { icon: "location", value: "" },
            { icon: "mail", value: "" },
            { icon: "phone", value: "" },
          ],
    hoursHeading: (data.hoursHeading as string) ?? "Institutional Hours",
    hoursRows:
      hoursRows.length > 0
        ? hoursRows
        : [
            { days: "MONDAY â FRIDAY", hours: "09:00 â 18:00 GST" },
            { days: "SATURDAY â SUNDAY", hours: "CLOSED" },
          ],
    matrixLabel: (matrix.label as string) ?? "LOCATION MATRIX",
    matrixTitle: (matrix.title as string) ?? "Ras Al Khaimah",
    matrixSubtitle: (matrix.subtitle as string) ?? "RAKEZ ECONOMIC ZONE HUB",
    matrixMapImage:
      (matrix.mapImage as string) ?? (data.mapImage as string) ?? "/contact/uae-map.jpg",
    matrixLinkLabel: (matrix.linkLabel as string) ?? "OPEN REGIONAL GRID â",
    matrixLinkHref:
      (matrix.linkHref as string) ?? "https://maps.google.com/?q=RAK+Economical+Zone",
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
  const { fields: hoursFields, append: appendHours, remove: removeHours } = useFieldArray({
    control,
    name: "hoursRows",
  });
  const matrixMapImage = watch("matrixMapImage");

  function handleValid(values: ContactInquiryFormValues) {
    onSave({
      heroEyebrow: values.heroEyebrow.trim(),
      heroTitle: values.heroTitle.trim(),
      heroSideCopy: values.heroSideCopy.trim(),
      submitLabel: values.submitLabel.trim(),
      formFields: {
        fullNameLabel: values.fullNameLabel.trim(),
        fullNamePlaceholder: values.fullNamePlaceholder.trim(),
        workEmailLabel: values.workEmailLabel.trim(),
        workEmailPlaceholder: values.workEmailPlaceholder.trim(),
        interestLabel: values.interestLabel.trim(),
        interestPlaceholder: values.interestPlaceholder.trim(),
        messageLabel: values.messageLabel.trim(),
        messagePlaceholder: values.messagePlaceholder.trim(),
        successMessage: values.successMessage.trim(),
        errorMessage: values.errorMessage.trim(),
      },
      hqHeading: values.hqHeading.trim(),
      hqContacts: values.hqContacts.map((item) => ({
        icon: item.icon,
        value: item.value.trim(),
      })),
      hoursHeading: values.hoursHeading.trim(),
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
        <label>
          Side copy
          <textarea rows={3} {...register("heroSideCopy", { required: true })} />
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
          Subject label
          <input {...register("interestLabel", { required: true })} />
        </label>
        <label>
          Subject placeholder
          <input {...register("interestPlaceholder", { required: true })} />
        </label>
        <label>
          Summary label
          <input {...register("messageLabel", { required: true })} />
        </label>
        <label>
          Summary placeholder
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
        <h4>Global Headquarters</h4>
        <label>
          Section heading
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
              Value
              <textarea rows={2} {...register(`hqContacts.${index}.value`, { required: true })} />
            </label>
            <button type="button" onClick={() => removeHq(index)} disabled={hqFields.length === 1}>
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendHq({ icon: "location", value: "" })}
        >
          Add contact line
        </button>
      </div>

      <div className="admin-section-group">
        <h4>Institutional Hours</h4>
        <label>
          Section heading
          <input {...register("hoursHeading", { required: true })} />
        </label>
        {hoursFields.map((field, index) => (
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
              Days
              <input {...register(`hoursRows.${index}.days`, { required: true })} />
            </label>
            <label>
              Hours
              <input {...register(`hoursRows.${index}.hours`, { required: true })} />
            </label>
            <button
              type="button"
              onClick={() => removeHours(index)}
              disabled={hoursFields.length === 1}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendHours({ days: "", hours: "" })}
        >
          Add hours row
        </button>
      </div>

      <div className="admin-section-group">
        <h4>Location Matrix</h4>
        <label>
          Label
          <input {...register("matrixLabel", { required: true })} />
        </label>
        <label>
          Title
          <input {...register("matrixTitle", { required: true })} />
        </label>
        <label>
          Subtitle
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
