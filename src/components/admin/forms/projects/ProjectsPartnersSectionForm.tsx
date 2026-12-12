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

type ProjectsPartnersFormValues = {
  formTitle: string;
  submitLabel: string;
  placeholderName: string;
  placeholderEmail: string;
  placeholderSubject: string;
  placeholderMessage: string;
  successMessage: string;
  errorMessage: string;
  mapImage: string;
  hqLabel: string;
  hqTitle: string;
  hqAddress: string;
  contactLabel: string;
  contactEmail: string;
};

function toProjectsPartnersDefaultValues(data: Record<string, unknown>): ProjectsPartnersFormValues {
  const placeholders =
    data.placeholders && typeof data.placeholders === "object"
      ? (data.placeholders as Record<string, unknown>)
      : {};
  return {
    formTitle: (data.formTitle as string) ?? "",
    submitLabel: (data.submitLabel as string) ?? "",
    placeholderName: (placeholders.name as string) ?? "",
    placeholderEmail: (placeholders.email as string) ?? "",
    placeholderSubject: (placeholders.subject as string) ?? "",
    placeholderMessage: (placeholders.message as string) ?? "",
    successMessage: (data.successMessage as string) ?? "",
    errorMessage: (data.errorMessage as string) ?? "",
    mapImage: (data.mapImage as string) ?? "",
    hqLabel: (data.hqLabel as string) ?? "",
    hqTitle: (data.hqTitle as string) ?? "",
    hqAddress: (data.hqAddress as string) ?? "",
    contactLabel: (data.contactLabel as string) ?? "",
    contactEmail: (data.contactEmail as string) ?? "",
  };
}

export function ProjectsPartnersSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toProjectsPartnersDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectsPartnersFormValues>({ defaultValues });
  const mapImage = watch("mapImage");

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: ProjectsPartnersFormValues) {
    onSave({
      formTitle: values.formTitle.trim(),
      submitLabel: values.submitLabel.trim(),
      placeholders: {
        name: values.placeholderName.trim(),
        email: values.placeholderEmail.trim(),
        subject: values.placeholderSubject.trim(),
        message: values.placeholderMessage.trim(),
      },
      successMessage: values.successMessage.trim(),
      errorMessage: values.errorMessage.trim(),
      mapImage: values.mapImage.trim(),
      hqLabel: values.hqLabel.trim(),
      hqTitle: values.hqTitle.trim(),
      hqAddress: values.hqAddress.trim(),
      contactLabel: values.contactLabel.trim(),
      contactEmail: values.contactEmail.trim(),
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
        <h4>Form block</h4>
        <label>
          Form title
          <input {...register("formTitle", { required: "Form title is required" })} />
          {errors.formTitle ? (
            <p className="admin-field-error">{errors.formTitle.message}</p>
          ) : null}
        </label>
        <label>
          Submit button label
          <input {...register("submitLabel", { required: "Submit label is required" })} />
          {errors.submitLabel ? (
            <p className="admin-field-error">{errors.submitLabel.message}</p>
          ) : null}
        </label>
        <label>
          Name field placeholder
          <input {...register("placeholderName", { required: true })} placeholder="Full Name" />
        </label>
        <label>
          Email field placeholder
          <input {...register("placeholderEmail", { required: true })} placeholder="Institutional Email" />
        </label>
        <label>
          Subject field placeholder
          <input {...register("placeholderSubject", { required: true })} placeholder="Subject of Inquiry" />
        </label>
        <label>
          Message field placeholder
          <textarea
            rows={2}
            {...register("placeholderMessage", { required: true })}
            placeholder="Brief Summary of Project/Inquiry"
          />
        </label>
        <label>
          Success message (after submit)
          <input {...register("successMessage", { required: true })} />
        </label>
        <label>
          Error message (failed submit)
          <input {...register("errorMessage", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h4>Location sidebar</h4>
        <input type="hidden" {...register("mapImage", { required: true })} />
        <ImageUploadField
          label="Map image"
          value={mapImage}
          onChange={(value) =>
            setValue("mapImage", value, { shouldDirty: true, shouldValidate: true })
          }
          folder={`sections/${section.type}`}
          placeholder="/projects/rak-map.jpg"
        />
        <label>
          HQ label
          <input {...register("hqLabel", { required: true })} placeholder="HQ LOCATION" />
        </label>
        <label>
          HQ title
          <input {...register("hqTitle", { required: true })} placeholder="RAK Economic Zone" />
        </label>
        <label>
          HQ address
          <textarea rows={3} {...register("hqAddress", { required: true })} />
        </label>
        <label>
          Contact label
          <input {...register("contactLabel", { required: true })} placeholder="DIRECT CONTACT" />
        </label>
        <label>
          Contact email
          <input
            type="email"
            {...register("contactEmail", { required: true })}
            placeholder="office@cryptonexis.com"
          />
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
