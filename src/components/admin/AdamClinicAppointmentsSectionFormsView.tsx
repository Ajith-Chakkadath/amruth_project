"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import {
  AppointmentFormLabelsFields,
  AppointmentPageHeaderFields,
  AppointmentServicesFields,
  AppointmentStepLabelsFields,
  AppointmentTimeSlotsFields,
  type AppointmentFormValues,
} from "@/components/admin/AppointmentBookingFieldGroups";
import { adamClinicAppointmentBookingDefaults } from "@/data/adam-clinic-appointments-sections";
type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

export function AppointmentBookingSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      breadcrumbSteps:
        ((section.data.breadcrumbSteps as string[]) ?? []).length > 0
          ? (section.data.breadcrumbSteps as string[])
          : adamClinicAppointmentBookingDefaults.breadcrumbSteps,
      title: (section.data.title as string) ?? adamClinicAppointmentBookingDefaults.title,
      description:
        (section.data.description as string) ?? adamClinicAppointmentBookingDefaults.description,
      step1Title: (section.data.step1Title as string) ?? adamClinicAppointmentBookingDefaults.step1Title,
      step2Title: (section.data.step2Title as string) ?? adamClinicAppointmentBookingDefaults.step2Title,
      step3Title: (section.data.step3Title as string) ?? adamClinicAppointmentBookingDefaults.step3Title,
      timezoneNote:
        (section.data.timezoneNote as string) ?? adamClinicAppointmentBookingDefaults.timezoneNote,
      availableSlotsLabel:
        (section.data.availableSlotsLabel as string) ??
        adamClinicAppointmentBookingDefaults.availableSlotsLabel,
      firstNameLabel:
        (section.data.firstNameLabel as string) ?? adamClinicAppointmentBookingDefaults.firstNameLabel,
      lastNameLabel:
        (section.data.lastNameLabel as string) ?? adamClinicAppointmentBookingDefaults.lastNameLabel,
      emailLabel: (section.data.emailLabel as string) ?? adamClinicAppointmentBookingDefaults.emailLabel,
      phoneLabel: (section.data.phoneLabel as string) ?? adamClinicAppointmentBookingDefaults.phoneLabel,
      phonePlaceholder:
        (section.data.phonePlaceholder as string) ??
        adamClinicAppointmentBookingDefaults.phonePlaceholder,
      reasonLabel:
        (section.data.reasonLabel as string) ?? adamClinicAppointmentBookingDefaults.reasonLabel,
      confirmButtonLabel:
        (section.data.confirmButtonLabel as string) ??
        adamClinicAppointmentBookingDefaults.confirmButtonLabel,
      successMessage:
        (section.data.successMessage as string) ?? adamClinicAppointmentBookingDefaults.successMessage,
      errorMessage:
        (section.data.errorMessage as string) ?? adamClinicAppointmentBookingDefaults.errorMessage,
      services:
        ((section.data.services as typeof adamClinicAppointmentBookingDefaults.services) ?? []).length > 0
          ? (section.data.services as typeof adamClinicAppointmentBookingDefaults.services)
          : adamClinicAppointmentBookingDefaults.services,
      timeSlots:
        ((section.data.timeSlots as string[]) ?? []).length > 0
          ? (section.data.timeSlots as string[])
          : adamClinicAppointmentBookingDefaults.timeSlots,
    }),
    [section.data],
  );

  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AppointmentFormValues>({ defaultValues });
  const { fields: serviceFields, append: appendService, remove: removeService } = useFieldArray({
    control,
    name: "services",
  });
  const breadcrumbSteps = watch("breadcrumbSteps");
  const timeSlots = watch("timeSlots");
  const services = watch("services");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <div className="admin-section-group">
        <h2>Book appointment page</h2>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Three-step booking flow on <code>/appointments</code>: service selection, calendar &amp;
          time slots, personal details, and confirm button.
        </p>
        <p className="admin-muted">
          Section id: {section.id} · order {section.order}
        </p>
      </div>

      <AppointmentPageHeaderFields register={register} breadcrumbSteps={breadcrumbSteps ?? []} setValue={setValue} />
      <AppointmentStepLabelsFields register={register} />
      <AppointmentServicesFields register={register} serviceFields={serviceFields} appendService={appendService} removeService={removeService} services={services ?? []} setValue={setValue} />
      <AppointmentTimeSlotsFields register={register} timeSlots={timeSlots ?? []} setValue={setValue} />
      <AppointmentFormLabelsFields register={register} />

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}
