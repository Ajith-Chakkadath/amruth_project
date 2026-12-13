"use client";

import { useMemo } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { adamClinicContactInquiryDefaults } from "@/data/adam-clinic-contact-sections";

export type SectionFormProps = {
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

export type FormValues = {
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

export function toFormValues(data: Record<string, unknown>): FormValues {
  const d = { ...adamClinicContactInquiryDefaults, ...data };
  const formFields = {
    ...adamClinicContactInquiryDefaults.formFields,
    ...((data.formFields as Record<string, unknown>) ?? {}),
  };
  const matrix = {
    ...adamClinicContactInquiryDefaults.locationMatrix,
    ...((data.locationMatrix as Record<string, unknown>) ?? {}),
  };
  const emergency = {
    ...adamClinicContactInquiryDefaults.emergency,
    ...((data.emergency as Record<string, unknown>) ?? {}),
  };
  const hqContacts = (
    (data.hqContacts as Array<Record<string, unknown>>) ?? adamClinicContactInquiryDefaults.hqContacts
  ).map((item) => ({
    icon: (item.icon as string) ?? "location",
    label: (item.label as string) ?? "",
    value: (item.value as string) ?? "",
    note: (item.note as string) ?? "",
    linesText: Array.isArray(item.lines) ? (item.lines as string[]).join("\n") : "",
  }));

  return {
    heroTitle: (d.heroTitle as string) ?? adamClinicContactInquiryDefaults.heroTitle,
    heroDescription:
      (d.heroDescription as string) ?? adamClinicContactInquiryDefaults.heroDescription,
    hqHeading: (d.hqHeading as string) ?? adamClinicContactInquiryDefaults.hqHeading,
    hqContacts,
    emergencyBadge: (emergency.badge as string) ?? "",
    emergencyTitle: (emergency.title as string) ?? "",
    emergencyText: (emergency.text as string) ?? "",
    emergencyButtonLabel: (emergency.buttonLabel as string) ?? "",
    emergencyButtonHref: (emergency.buttonHref as string) ?? "",
    formTitle: (d.formTitle as string) ?? adamClinicContactInquiryDefaults.formTitle,
    submitLabel: (d.submitLabel as string) ?? adamClinicContactInquiryDefaults.submitLabel,
    firstNameLabel: (formFields.firstNameLabel as string) ?? "First Name",
    firstNamePlaceholder: (formFields.firstNamePlaceholder as string) ?? "",
    lastNameLabel: (formFields.lastNameLabel as string) ?? "Last Name",
    lastNamePlaceholder: (formFields.lastNamePlaceholder as string) ?? "",
    workEmailLabel: (formFields.workEmailLabel as string) ?? "Email Address",
    workEmailPlaceholder: (formFields.workEmailPlaceholder as string) ?? "",
    interestLabel: (formFields.interestLabel as string) ?? "Subject",
    interestPlaceholder: (formFields.interestPlaceholder as string) ?? "",
    inquiryOptionsText: (
      (data.inquiryOptions as string[]) ?? adamClinicContactInquiryDefaults.inquiryOptions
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

