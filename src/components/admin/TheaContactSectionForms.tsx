"use client";

import { useMemo } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { theaContactInquiryDefaults } from "@/data/thea-contact-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

type HqContactFormValue = {
  icon: string;
  label: string;
  value: string;
  note: string;
  linesText: string;
};

type FormValues = {
  heroTitle: string;
  heroDescription: string;
  hqHeading: string;
  hqContacts: HqContactFormValue[];
  emergencyBadge: string;
  emergencyTitle: string;
  emergencyText: string;
  emergencyButtonLabel: string;
  emergencyButtonHref: string;
  formTitle: string;
  submitLabel: string;
  firstNameLabel: string;
  firstNamePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  workEmailLabel: string;
  workEmailPlaceholder: string;
  interestLabel: string;
  interestPlaceholder: string;
  inquiryOptionsText: string;
  messageLabel: string;
  messagePlaceholder: string;
  successMessage: string;
  errorMessage: string;
  matrixLabel: string;
  matrixTitle: string;
  matrixSubtitle: string;
  matrixMapImage: string;
  matrixMapEmbedUrl: string;
  matrixLinkLabel: string;
  matrixLinkHref: string;
};

function toFormValues(data: Record<string, unknown>): FormValues {
  const d = { ...theaContactInquiryDefaults, ...data };
  const formFields = {
    ...theaContactInquiryDefaults.formFields,
    ...((data.formFields as Record<string, unknown>) ?? {}),
  };
  const matrix = {
    ...theaContactInquiryDefaults.locationMatrix,
    ...((data.locationMatrix as Record<string, unknown>) ?? {}),
  };
  const emergency = {
    ...theaContactInquiryDefaults.emergency,
    ...((data.emergency as Record<string, unknown>) ?? {}),
  };
  const hqContacts = (
    (data.hqContacts as Array<Record<string, unknown>>) ?? theaContactInquiryDefaults.hqContacts
  ).map((item) => ({
    icon: (item.icon as string) ?? "location",
    label: (item.label as string) ?? "",
    value: (item.value as string) ?? "",
    note: (item.note as string) ?? "",
    linesText: Array.isArray(item.lines) ? (item.lines as string[]).join("\n") : "",
  }));

  return {
    heroTitle: (d.heroTitle as string) ?? theaContactInquiryDefaults.heroTitle,
    heroDescription:
      (d.heroDescription as string) ?? theaContactInquiryDefaults.heroDescription,
    hqHeading: (d.hqHeading as string) ?? theaContactInquiryDefaults.hqHeading,
    hqContacts,
    emergencyBadge: (emergency.badge as string) ?? "",
    emergencyTitle: (emergency.title as string) ?? "",
    emergencyText: (emergency.text as string) ?? "",
    emergencyButtonLabel: (emergency.buttonLabel as string) ?? "",
    emergencyButtonHref: (emergency.buttonHref as string) ?? "",
    formTitle: (d.formTitle as string) ?? theaContactInquiryDefaults.formTitle,
    submitLabel: (d.submitLabel as string) ?? theaContactInquiryDefaults.submitLabel,
    firstNameLabel: (formFields.firstNameLabel as string) ?? "First Name",
    firstNamePlaceholder: (formFields.firstNamePlaceholder as string) ?? "",
    lastNameLabel: (formFields.lastNameLabel as string) ?? "Last Name",
    lastNamePlaceholder: (formFields.lastNamePlaceholder as string) ?? "",
    workEmailLabel: (formFields.workEmailLabel as string) ?? "Email Address",
    workEmailPlaceholder: (formFields.workEmailPlaceholder as string) ?? "",
    interestLabel: (formFields.interestLabel as string) ?? "Subject",
    interestPlaceholder: (formFields.interestPlaceholder as string) ?? "",
    inquiryOptionsText: (
      (data.inquiryOptions as string[]) ?? theaContactInquiryDefaults.inquiryOptions
    ).join("\n"),
    messageLabel: (formFields.messageLabel as string) ?? "Message",
    messagePlaceholder: (formFields.messagePlaceholder as string) ?? "",
    successMessage: (formFields.successMessage as string) ?? "",
    errorMessage: (formFields.errorMessage as string) ?? "",
    matrixLabel: (matrix.label as string) ?? "",
    matrixTitle: (matrix.title as string) ?? "",
    matrixSubtitle: (matrix.subtitle as string) ?? "",
    matrixMapImage: (matrix.mapImage as string) ?? "",
    matrixMapEmbedUrl: (matrix.mapEmbedUrl as string) ?? "",
    matrixLinkLabel: (matrix.linkLabel as string) ?? "",
    matrixLinkHref: (matrix.linkHref as string) ?? "",
  };
}

export function ContactInquirySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(() => toFormValues(section.data), [section.data]);
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm<FormValues>({ defaultValues });
  const { fields: hqFields, append: appendHq, remove: removeHq } = useFieldArray({
    control,
    name: "hqContacts",
  });
  const matrixMapImage = watch("matrixMapImage");

  function handleValid(values: FormValues) {
    onSave({
      heroTitle: values.heroTitle.trim(),
      heroDescription: values.heroDescription.trim(),
      hqHeading: values.hqHeading.trim(),
      hqContacts: values.hqContacts.map((item) => {
        const lines = item.linesText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);
        return {
          icon: item.icon,
          label: item.label.trim(),
          value: item.value.trim(),
          note: item.note.trim(),
          ...(lines.length > 0 ? { lines } : {}),
        };
      }),
      emergency: {
        badge: values.emergencyBadge.trim(),
        title: values.emergencyTitle.trim(),
        text: values.emergencyText.trim(),
        buttonLabel: values.emergencyButtonLabel.trim(),
        buttonHref: values.emergencyButtonHref.trim(),
      },
      formTitle: values.formTitle.trim(),
      submitLabel: values.submitLabel.trim(),
      formFields: {
        firstNameLabel: values.firstNameLabel.trim(),
        firstNamePlaceholder: values.firstNamePlaceholder.trim(),
        lastNameLabel: values.lastNameLabel.trim(),
        lastNamePlaceholder: values.lastNamePlaceholder.trim(),
        workEmailLabel: values.workEmailLabel.trim(),
        workEmailPlaceholder: values.workEmailPlaceholder.trim(),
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
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <div className="admin-section-group">
        <h2>Contact page</h2>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Adam Clinic contact layout on <code>/contact</code>: header, get-in-touch column, message
          form, emergency box, and map.
        </p>
      </div>

      <div className="admin-section-group">
        <h3>Page header</h3>
        <label>
          Title
          <input {...register("heroTitle", { required: true })} />
        </label>
        <label>
          Description
          <textarea rows={3} {...register("heroDescription", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h3>Get in Touch</h3>
        <label>
          Section heading
          <input {...register("hqHeading", { required: true })} />
        </label>
        {hqFields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <Controller
              control={control}
              name={`hqContacts.${index}.icon`}
              render={({ field: iconField }) => (
                <ContactHqIconPicker value={iconField.value} onChange={iconField.onChange} />
              )}
            />
            <label>
              Label (e.g. Office Address, Phone Number)
              <input {...register(`hqContacts.${index}.label` as const, { required: true })} />
            </label>
            <label>
              Primary value (address line, phone, etc.)
              <input {...register(`hqContacts.${index}.value` as const)} />
            </label>
            <label>
              Secondary line / note
              <input {...register(`hqContacts.${index}.note` as const)} />
            </label>
            <label>
              Extra lines (one per line — e.g. multiple emails)
              <textarea rows={2} {...register(`hqContacts.${index}.linesText` as const)} />
            </label>
            {hqFields.length > 1 ? (
              <button type="button" className="admin-button-secondary" onClick={() => removeHq(index)}>
                Remove contact block
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            appendHq({ icon: "location", label: "", value: "", note: "", linesText: "" })
          }
        >
          Add contact block
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Emergency callout</h3>
        <label>
          Badge text
          <input {...register("emergencyBadge", { required: true })} />
        </label>
        <label>
          Title
          <input {...register("emergencyTitle", { required: true })} />
        </label>
        <label>
          Description
          <textarea rows={3} {...register("emergencyText", { required: true })} />
        </label>
        <label>
          Button label
          <input {...register("emergencyButtonLabel", { required: true })} />
        </label>
        <label>
          Button link (tel: or URL)
          <input {...register("emergencyButtonHref", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h3>Send a Message form</h3>
        <label>
          Form heading
          <input {...register("formTitle", { required: true })} />
        </label>
        <label>
          Submit button label
          <input {...register("submitLabel", { required: true })} />
        </label>
        <label>
          First name label
          <input {...register("firstNameLabel", { required: true })} />
        </label>
        <label>
          First name placeholder
          <input {...register("firstNamePlaceholder", { required: true })} placeholder="Jane" />
        </label>
        <label>
          Last name label
          <input {...register("lastNameLabel", { required: true })} />
        </label>
        <label>
          Last name placeholder
          <input {...register("lastNamePlaceholder", { required: true })} placeholder="Doe" />
        </label>
        <label>
          Email label
          <input {...register("workEmailLabel", { required: true })} />
        </label>
        <label>
          Email placeholder
          <input
            {...register("workEmailPlaceholder", { required: true })}
            placeholder="jane.doe@example.com"
          />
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
          Subject options (one per line)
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
        <h3>Map</h3>
        <label>
          Map pin title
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
        <label>
          Google Maps embed URL
          <input {...register("matrixMapEmbedUrl")} placeholder="https://www.google.com/maps/embed?..." />
        </label>
        <ImageUploadField
          label="Map image (optional fallback if no embed URL)"
          value={matrixMapImage ?? ""}
          onChange={(value) => setValue("matrixMapImage", value, { shouldDirty: true })}
          folder={`sections/${section.type}`}
        />
        <label>
          Directions link label
          <input {...register("matrixLinkLabel", { required: true })} />
        </label>
        <label>
          Directions link URL
          <input {...register("matrixLinkHref", { required: true })} />
        </label>
      </div>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}
