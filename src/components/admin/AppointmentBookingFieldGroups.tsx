"use client";

import type {
  UseFieldArrayAppend,
  UseFieldArrayRemove,
  UseFieldArrayReturn,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import AdamClinicHomeIconPicker from "@/components/admin/AdamClinicHomeIconPicker";
import AppointmentServiceIcon from "@/components/sections/appointments/AppointmentServiceIcon";
import { adamClinicAppointmentBookingDefaults } from "@/data/adam-clinic-appointments-sections";
import { ADAM_CLINIC_APPOINTMENT_SERVICE_ICON_OPTIONS } from "@/data/adam-clinic-appointment-service-icon-options";

export type AppointmentFormValues = {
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
  services: typeof adamClinicAppointmentBookingDefaults.services;
  timeSlots: string[];
};

type BasicFieldsProps = {
  register: UseFormRegister<AppointmentFormValues>;
};

export function AppointmentPageHeaderFields({ register, breadcrumbSteps, setValue }: BasicFieldsProps & {
  breadcrumbSteps: string[];
  setValue: UseFormSetValue<AppointmentFormValues>;
}) {
  return (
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
      {breadcrumbSteps.map((step, index) => (
        <div key={`breadcrumb-${index}`} className="admin-section-card">
          <label>
            Step {index + 1} label
            <input {...register(`breadcrumbSteps.${index}` as const, { required: true })} />
          </label>
          {breadcrumbSteps.length > 1 ? (
            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => setValue("breadcrumbSteps", breadcrumbSteps.filter((_, i) => i !== index), { shouldDirty: true })}
            >
              Remove step
            </button>
          ) : null}
        </div>
      ))}
      <button
        type="button"
        className="admin-button-secondary"
        onClick={() => setValue("breadcrumbSteps", [...breadcrumbSteps, ""], { shouldDirty: true })}
      >
        Add breadcrumb step
      </button>
    </div>
  );
}

export function AppointmentStepLabelsFields({ register }: BasicFieldsProps) {
  return (
    <div className="admin-section-group">
      <h3>Step labels</h3>
      <label>Step 1 title<input {...register("step1Title", { required: true })} /></label>
      <label>Step 2 title<input {...register("step2Title", { required: true })} /></label>
      <label>Step 3 title<input {...register("step3Title", { required: true })} /></label>
      <label>Available slots heading<input {...register("availableSlotsLabel", { required: true })} /></label>
      <label>Timezone note<input {...register("timezoneNote", { required: true })} /></label>
    </div>
  );
}

type ServicesFieldsProps = BasicFieldsProps & {
  serviceFields: UseFieldArrayReturn<AppointmentFormValues, "services">["fields"];
  appendService: UseFieldArrayAppend<AppointmentFormValues, "services">;
  removeService: UseFieldArrayRemove;
  services: AppointmentFormValues["services"];
  setValue: UseFormSetValue<AppointmentFormValues>;
};

export function AppointmentServicesFields({ register, serviceFields, appendService, removeService, services, setValue }: ServicesFieldsProps) {
  return (
    <div className="admin-section-group">
      <h3>Services</h3>
      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        Default icons: stethoscope, tooth, dumbbell, syringe &amp; vial. Search the picker for 100+ medical icons — previews match the live appointments page.
      </p>
      {serviceFields.map((field, index) => (
        <div key={field.id} className="admin-section-card">
          <label>Service ID<input {...register(`services.${index}.id` as const, { required: true })} /></label>
          <label>Title<input {...register(`services.${index}.title` as const, { required: true })} /></label>
          <label>Duration<input {...register(`services.${index}.duration` as const, { required: true })} /></label>
          <label>Price<input {...register(`services.${index}.price` as const, { required: true })} /></label>
          <input type="hidden" {...register(`services.${index}.icon` as const)} />
          <label>
            <span className="admin-field-label">Icon</span>
            <AdamClinicHomeIconPicker
              value={services?.[index]?.icon}
              onChange={(icon) => setValue(`services.${index}.icon`, icon, { shouldDirty: true })}
              options={ADAM_CLINIC_APPOINTMENT_SERVICE_ICON_OPTIONS}
              fallbackKey="consultation"
              renderIcon={(name, className) => <AppointmentServiceIcon name={name} className={className} />}
            />
          </label>
          {serviceFields.length > 1 ? <button type="button" className="admin-button-secondary" onClick={() => removeService(index)}>Remove service</button> : null}
        </div>
      ))}
      <button type="button" className="admin-button-secondary" onClick={() => appendService({ id: "", title: "", duration: "", price: "", icon: "consultation" })}>
        Add service
      </button>
    </div>
  );
}

export function AppointmentTimeSlotsFields({ register, timeSlots, setValue }: BasicFieldsProps & { timeSlots: string[]; setValue: UseFormSetValue<AppointmentFormValues> }) {
  return (
    <div className="admin-section-group">
      <h3>Time slots</h3>
      {timeSlots.map((slot, index) => (
        <div key={`slot-${index}`} className="admin-section-card">
          <label>Slot {index + 1}<input {...register(`timeSlots.${index}` as const, { required: true })} placeholder="09:00 AM" /></label>
          {timeSlots.length > 1 ? <button type="button" className="admin-button-secondary" onClick={() => setValue("timeSlots", timeSlots.filter((_, i) => i !== index), { shouldDirty: true })}>Remove slot</button> : null}
        </div>
      ))}
      <button type="button" className="admin-button-secondary" onClick={() => setValue("timeSlots", [...timeSlots, ""], { shouldDirty: true })}>
        Add time slot
      </button>
    </div>
  );
}

export function AppointmentFormLabelsFields({ register }: BasicFieldsProps) {
  return (
    <div className="admin-section-group">
      <h3>Form labels &amp; submit</h3>
      <label>First name label<input {...register("firstNameLabel", { required: true })} /></label>
      <label>Last name label<input {...register("lastNameLabel", { required: true })} /></label>
      <label>Email label<input {...register("emailLabel", { required: true })} /></label>
      <label>Phone label<input {...register("phoneLabel", { required: true })} /></label>
      <label>Phone placeholder<input {...register("phonePlaceholder", { required: true })} /></label>
      <label>Reason label<input {...register("reasonLabel", { required: true })} /></label>
      <label>Confirm button label<input {...register("confirmButtonLabel", { required: true })} /></label>
      <label>Success message<input {...register("successMessage", { required: true })} /></label>
      <label>Error message<input {...register("errorMessage", { required: true })} /></label>
    </div>
  );
}
