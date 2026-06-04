"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import TheaHomeIconPicker from "@/components/admin/TheaHomeIconPicker";
import AppointmentServiceIcon from "@/components/sections/appointments/AppointmentServiceIcon";
import { theaAppointmentBookingDefaults } from "@/data/thea-appointments-sections";
import { THEA_APPOINTMENT_SERVICE_ICON_OPTIONS } from "@/data/thea-appointment-service-icon-options";

type FormValues = {
  breadcrumbSteps: string[];
  title: string;
  description: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  timezoneNote: string;
  availableSlotsLabel: string;
  firstNameLabel: string;
  lastNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  phonePlaceholder: string;
  reasonLabel: string;
  confirmButtonLabel: string;
  successMessage: string;
  errorMessage: string;
  services: typeof theaAppointmentBookingDefaults.services;
  timeSlots: string[];
};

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
          : theaAppointmentBookingDefaults.breadcrumbSteps,
      title: (section.data.title as string) ?? theaAppointmentBookingDefaults.title,
      description:
        (section.data.description as string) ?? theaAppointmentBookingDefaults.description,
      step1Title: (section.data.step1Title as string) ?? theaAppointmentBookingDefaults.step1Title,
      step2Title: (section.data.step2Title as string) ?? theaAppointmentBookingDefaults.step2Title,
      step3Title: (section.data.step3Title as string) ?? theaAppointmentBookingDefaults.step3Title,
      timezoneNote:
        (section.data.timezoneNote as string) ?? theaAppointmentBookingDefaults.timezoneNote,
      availableSlotsLabel:
        (section.data.availableSlotsLabel as string) ??
        theaAppointmentBookingDefaults.availableSlotsLabel,
      firstNameLabel:
        (section.data.firstNameLabel as string) ?? theaAppointmentBookingDefaults.firstNameLabel,
      lastNameLabel:
        (section.data.lastNameLabel as string) ?? theaAppointmentBookingDefaults.lastNameLabel,
      emailLabel: (section.data.emailLabel as string) ?? theaAppointmentBookingDefaults.emailLabel,
      phoneLabel: (section.data.phoneLabel as string) ?? theaAppointmentBookingDefaults.phoneLabel,
      phonePlaceholder:
        (section.data.phonePlaceholder as string) ??
        theaAppointmentBookingDefaults.phonePlaceholder,
      reasonLabel:
        (section.data.reasonLabel as string) ?? theaAppointmentBookingDefaults.reasonLabel,
      confirmButtonLabel:
        (section.data.confirmButtonLabel as string) ??
        theaAppointmentBookingDefaults.confirmButtonLabel,
      successMessage:
        (section.data.successMessage as string) ?? theaAppointmentBookingDefaults.successMessage,
      errorMessage:
        (section.data.errorMessage as string) ?? theaAppointmentBookingDefaults.errorMessage,
      services:
        ((section.data.services as typeof theaAppointmentBookingDefaults.services) ?? []).length > 0
          ? (section.data.services as typeof theaAppointmentBookingDefaults.services)
          : theaAppointmentBookingDefaults.services,
      timeSlots:
        ((section.data.timeSlots as string[]) ?? []).length > 0
          ? (section.data.timeSlots as string[])
          : theaAppointmentBookingDefaults.timeSlots,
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
  } = useForm<FormValues>({ defaultValues });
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

      <div className="admin-section-group">
        <h3>Page header</h3>
        <label>
          Title
          <input {...register("title", { required: true })} />
        </label>
        <label>
          Description
          <textarea rows={3} {...register("description", { required: true })} />
        </label>
        <h4>Breadcrumb steps</h4>
        {(breadcrumbSteps ?? []).map((step, index) => (
          <div key={`breadcrumb-${index}`} className="admin-section-card">
            <label>
              Step {index + 1} label
              <input {...register(`breadcrumbSteps.${index}` as const, { required: true })} />
            </label>
            {(breadcrumbSteps ?? []).length > 1 ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() =>
                  setValue(
                    "breadcrumbSteps",
                    (breadcrumbSteps ?? []).filter((_, i) => i !== index),
                    { shouldDirty: true },
                  )
                }
              >
                Remove step
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            setValue("breadcrumbSteps", [...(breadcrumbSteps ?? []), ""], { shouldDirty: true })
          }
        >
          Add breadcrumb step
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Step labels</h3>
        <label>
          Step 1 title
          <input {...register("step1Title", { required: true })} />
        </label>
        <label>
          Step 2 title
          <input {...register("step2Title", { required: true })} />
        </label>
        <label>
          Step 3 title
          <input {...register("step3Title", { required: true })} />
        </label>
        <label>
          Available slots heading
          <input {...register("availableSlotsLabel", { required: true })} />
        </label>
        <label>
          Timezone note
          <input {...register("timezoneNote", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h3>Services</h3>
        <p className="admin-muted" style={{ margin: "0 0 12px" }}>
          Default icons: stethoscope, tooth, dumbbell, syringe &amp; vial. Search the picker for
          100+ medical icons — previews match the live appointments page.
        </p>
        {serviceFields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Service ID
              <input {...register(`services.${index}.id` as const, { required: true })} />
            </label>
            <label>
              Title
              <input {...register(`services.${index}.title` as const, { required: true })} />
            </label>
            <label>
              Duration
              <input {...register(`services.${index}.duration` as const, { required: true })} />
            </label>
            <label>
              Price
              <input {...register(`services.${index}.price` as const, { required: true })} />
            </label>
            <input type="hidden" {...register(`services.${index}.icon` as const)} />
            <label>
              <span className="admin-field-label">Icon</span>
              <TheaHomeIconPicker
                value={services?.[index]?.icon}
                onChange={(icon) =>
                  setValue(`services.${index}.icon`, icon, { shouldDirty: true })
                }
                options={THEA_APPOINTMENT_SERVICE_ICON_OPTIONS}
                fallbackKey="consultation"
                renderIcon={(name, className) => (
                  <AppointmentServiceIcon name={name} className={className} />
                )}
              />
            </label>
            {serviceFields.length > 1 ? (
              <button type="button" className="admin-button-secondary" onClick={() => removeService(index)}>
                Remove service
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            appendService({
              id: "",
              title: "",
              duration: "",
              price: "",
              icon: "consultation",
            })
          }
        >
          Add service
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Time slots</h3>
        {(timeSlots ?? []).map((slot, index) => (
          <div key={`slot-${index}`} className="admin-section-card">
            <label>
              Slot {index + 1}
              <input
                {...register(`timeSlots.${index}` as const, { required: true })}
                placeholder="09:00 AM"
              />
            </label>
            {(timeSlots ?? []).length > 1 ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() =>
                  setValue(
                    "timeSlots",
                    (timeSlots ?? []).filter((_, i) => i !== index),
                    { shouldDirty: true },
                  )
                }
              >
                Remove slot
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => setValue("timeSlots", [...(timeSlots ?? []), ""], { shouldDirty: true })}
        >
          Add time slot
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Form labels &amp; submit</h3>
        <label>
          First name label
          <input {...register("firstNameLabel", { required: true })} />
        </label>
        <label>
          Last name label
          <input {...register("lastNameLabel", { required: true })} />
        </label>
        <label>
          Email label
          <input {...register("emailLabel", { required: true })} />
        </label>
        <label>
          Phone label
          <input {...register("phoneLabel", { required: true })} />
        </label>
        <label>
          Phone placeholder
          <input {...register("phonePlaceholder", { required: true })} />
        </label>
        <label>
          Reason label
          <input {...register("reasonLabel", { required: true })} />
        </label>
        <label>
          Confirm button label
          <input {...register("confirmButtonLabel", { required: true })} />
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

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}
