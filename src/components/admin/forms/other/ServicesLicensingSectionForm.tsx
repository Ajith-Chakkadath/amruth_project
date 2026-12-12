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
    card1Icon: (card1.icon as string) ?? "blocks",
    card2Title: (card2.title as string) ?? "",
    card2Description: (card2.description as string) ?? "",
    card2LinkLabel: (card2.linkLabel as string) ?? "",
    card2LinkHref: (card2.linkHref as string) ?? "",
    card2Icon: (card2.icon as string) ?? "shield-check",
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
  const { register, handleSubmit, control, formState: { isSubmitting } } = useForm<ServicesLicensingFormValues>({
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
        <label>
          Icon
          <Controller
            control={control}
            name="card1Icon"
            render={({ field }) => (
              <ServicesLicensingIconPicker value={field.value} onChange={field.onChange} />
            )}
          />
        </label>
        <FieldHint>Choose the icon shown on the service card (matches the live Services page).</FieldHint>
      </div>
      <div className="admin-section-group">
        <h4>Card 2</h4>
        <label>Title<input {...register("card2Title")} /></label>
        <label>Description<textarea rows={3} {...register("card2Description")} /></label>
        <label>Link label<input {...register("card2LinkLabel")} /></label>
        <label>Link href<input {...register("card2LinkHref")} /></label>
        <label>
          Icon
          <Controller
            control={control}
            name="card2Icon"
            render={({ field }) => (
              <ServicesLicensingIconPicker value={field.value} onChange={field.onChange} />
            )}
          />
        </label>
        <FieldHint>Choose the icon shown on the service card (matches the live Services page).</FieldHint>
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

