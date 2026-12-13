"use client";

import { useMemo } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ContactSocialIconPicker from "@/components/admin/ContactSocialIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { theaContactInquiryDefaults } from "@/data/staynex-contact-sections";
import { normalizeStaynexContactIcon } from "@/data/staynex-contact-icon-options";
import { normalizeStaynexSocialIcon } from "@/data/staynex-social-icon-options";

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

type SocialLinkFormValue = {
  platform: string;
  href: string;
};

type FormValues = {
  heroTitle: string;
  heroDescription: string;
  heroBackgroundImage: string;
  hqHeading: string;
  officeDescription: string;
  hqContacts: HqContactFormValue[];
  followUsHeading: string;
  socialLinks: SocialLinkFormValue[];
  formTitle: string;
  formDescription: string;
  submitLabel: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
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
  matrixAddress: string;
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
  const hqContacts = (
    (data.hqContacts as Array<Record<string, unknown>>) ?? theaContactInquiryDefaults.hqContacts
  ).map((item) => ({
    icon: normalizeStaynexContactIcon((item.icon as string) ?? "location"),
    label: (item.label as string) ?? "",
    value: (item.value as string) ?? "",
    note: (item.note as string) ?? "",
    linesText: Array.isArray(item.lines) ? (item.lines as string[]).join("\n") : "",
  }));
  const socialLinks = (
    (data.socialLinks as Array<Record<string, unknown>>) ?? theaContactInquiryDefaults.socialLinks
  ).map((item) => ({
    platform: normalizeStaynexSocialIcon((item.platform as string) ?? "facebook"),
    href: (item.href as string) ?? "",
  }));

  return {
    heroTitle: (d.heroTitle as string) ?? theaContactInquiryDefaults.heroTitle,
    heroDescription:
      (d.heroDescription as string) ?? theaContactInquiryDefaults.heroDescription,
    heroBackgroundImage:
      (d.heroBackgroundImage as string) ?? theaContactInquiryDefaults.heroBackgroundImage,
    hqHeading: (d.hqHeading as string) ?? theaContactInquiryDefaults.hqHeading,
    officeDescription:
      (d.officeDescription as string) ?? theaContactInquiryDefaults.officeDescription,
    hqContacts,
    followUsHeading:
      (d.followUsHeading as string) ?? theaContactInquiryDefaults.followUsHeading,
    socialLinks,
    formTitle: (d.formTitle as string) ?? theaContactInquiryDefaults.formTitle,
    formDescription:
      (d.formDescription as string) ?? theaContactInquiryDefaults.formDescription,
    submitLabel: (d.submitLabel as string) ?? theaContactInquiryDefaults.submitLabel,
    fullNameLabel: (formFields.fullNameLabel as string) ?? "Full Name",
    fullNamePlaceholder: (formFields.fullNamePlaceholder as string) ?? "",
    phoneLabel: (formFields.phoneLabel as string) ?? "Phone Number",
    phonePlaceholder: (formFields.phonePlaceholder as string) ?? "",
    workEmailLabel: (formFields.workEmailLabel as string) ?? "Email Address",
    workEmailPlaceholder: (formFields.workEmailPlaceholder as string) ?? "",
    interestLabel: (formFields.interestLabel as string) ?? "Requirement Type",
    interestPlaceholder: (formFields.interestPlaceholder as string) ?? "",
    inquiryOptionsText: (
      (data.inquiryOptions as string[]) ?? theaContactInquiryDefaults.inquiryOptions
    ).join("\n"),
    messageLabel: (formFields.messageLabel as string) ?? "Details",
    messagePlaceholder: (formFields.messagePlaceholder as string) ?? "",
    successMessage: (formFields.successMessage as string) ?? "",
    errorMessage: (formFields.errorMessage as string) ?? "",
    matrixLabel: (matrix.label as string) ?? "",
    matrixAddress: [matrix.title, matrix.subtitle]
      .map((line) => String(line ?? "").trim())
      .filter(Boolean)
      .join("\n"),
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
  const {
    fields: socialFields,
    append: appendSocial,
    remove: removeSocial,
  } = useFieldArray({
    control,
    name: "socialLinks",
  });
  const matrixMapImage = watch("matrixMapImage");
  const heroBackgroundImage = watch("heroBackgroundImage");
  const socialLinks = watch("socialLinks");

  function handleValid(values: FormValues) {
    onSave({
      heroTitle: values.heroTitle.trim(),
      heroDescription: values.heroDescription.trim(),
      heroBackgroundImage: values.heroBackgroundImage.trim(),
      hqHeading: values.hqHeading.trim(),
      officeDescription: values.officeDescription.trim(),
      hqContacts: values.hqContacts.map((item) => {
        const lines = item.linesText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);
        return {
          icon: normalizeStaynexContactIcon(item.icon),
          label: item.label.trim(),
          value: item.value.trim(),
          note: item.note.trim(),
          ...(lines.length > 0 ? { lines } : {}),
        };
      }),
      followUsHeading: values.followUsHeading.trim(),
      socialLinks: values.socialLinks.map((item) => ({
        platform: normalizeStaynexSocialIcon(item.platform),
        href: item.href.trim(),
      })),
      formTitle: values.formTitle.trim(),
      formDescription: values.formDescription.trim(),
      submitLabel: values.submitLabel.trim(),
      formFields: {
        fullNameLabel: values.fullNameLabel.trim(),
        fullNamePlaceholder: values.fullNamePlaceholder.trim(),
        phoneLabel: values.phoneLabel.trim(),
        phonePlaceholder: values.phonePlaceholder.trim(),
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
        title: values.matrixAddress
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)[0] ?? "",
        subtitle: values.matrixAddress
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .slice(1)
          .join("\n"),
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
          Staynex contact layout on <code>/contact</code>: hero banner, office details, inquiry
          form, social links, and map.
        </p>
      </div>

      <div className="admin-section-group">
        <h3>Hero banner</h3>
        <label>
          Title
          <input {...register("heroTitle", { required: true })} />
        </label>
        <label>
          Description
          <textarea rows={3} {...register("heroDescription", { required: true })} />
        </label>
        <ImageUploadField
          label="Hero background image"
          value={heroBackgroundImage ?? ""}
          onChange={(value) => setValue("heroBackgroundImage", value, { shouldDirty: true })}
          folder={`sections/${section.type}`}
        />
        <input type="hidden" {...register("heroBackgroundImage")} />
      </div>

      <div className="admin-section-group">
        <h3>Our Office</h3>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Choose location, phone, email, or business-hours icons — the same set used on the live
          contact page and site footer.
        </p>
        <label>
          Section heading
          <input {...register("hqHeading", { required: true })} />
        </label>
        <label>
          Office description
          <textarea rows={3} {...register("officeDescription", { required: true })} />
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
              Label (e.g. Location, Phone, Email)
              <input {...register(`hqContacts.${index}.label` as const, { required: true })} />
            </label>
            <label>
              Primary value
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
        <h3>Follow Us</h3>
        <label>
          Section label
          <input {...register("followUsHeading", { required: true })} />
        </label>
        {socialFields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <input type="hidden" {...register(`socialLinks.${index}.platform` as const)} />
            <ContactSocialIconPicker
              value={socialLinks?.[index]?.platform}
              onChange={(value) =>
                setValue(`socialLinks.${index}.platform`, value, { shouldDirty: true })
              }
              fallbackKey="facebook"
            />
            <label>
              Profile URL
              <input {...register(`socialLinks.${index}.href` as const, { required: true })} />
            </label>
            {socialFields.length > 1 ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => removeSocial(index)}
              >
                Remove social link
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendSocial({ platform: "facebook", href: "" })}
        >
          Add social link
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Inquiry form</h3>
        <label>
          Form heading
          <input {...register("formTitle", { required: true })} />
        </label>
        <label>
          Form description
          <textarea rows={2} {...register("formDescription", { required: true })} />
        </label>
        <label>
          Submit button label
          <input {...register("submitLabel", { required: true })} />
        </label>
        <label>
          Full name label
          <input {...register("fullNameLabel", { required: true })} />
        </label>
        <label>
          Full name placeholder
          <input {...register("fullNamePlaceholder", { required: true })} placeholder="John Doe" />
        </label>
        <label>
          Phone label
          <input {...register("phoneLabel", { required: true })} />
        </label>
        <label>
          Phone placeholder
          <input {...register("phonePlaceholder", { required: true })} placeholder="+1 (555) 000-0000" />
        </label>
        <label>
          Email label
          <input {...register("workEmailLabel", { required: true })} />
        </label>
        <label>
          Email placeholder
          <input
            {...register("workEmailPlaceholder", { required: true })}
            placeholder="john@example.com"
          />
        </label>
        <label>
          Requirement type label
          <input {...register("interestLabel", { required: true })} />
        </label>
        <label>
          Requirement type placeholder
          <input {...register("interestPlaceholder", { required: true })} />
        </label>
        <label>
          Requirement options (one per line)
          <textarea rows={4} {...register("inquiryOptionsText")} />
        </label>
        <label>
          Details label
          <input {...register("messageLabel", { required: true })} />
        </label>
        <label>
          Details placeholder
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
          <input {...register("matrixLabel", { required: true })} placeholder="Staynex Headquarters" />
        </label>
        <label>
          Address
          <textarea
            rows={2}
            {...register("matrixAddress", { required: true })}
            placeholder="123 Luxury Way, Beverly Hills, CA 90210"
          />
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
