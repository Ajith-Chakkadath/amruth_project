"use client";

import { useEffect, useMemo, useState } from "react";
import type { z } from "zod";
import type { appointmentBookingDataSchema } from "@/schemas/sections";
import { adamClinicAppointmentBookingDefaults } from "@/data/adam-clinic-appointments-sections";
import AppointmentServiceIcon from "@/components/sections/appointments/AppointmentServiceIcon";
import AppointmentPersonalDetailsFields from "@/components/sections/appointments/AppointmentPersonalDetailsFields";
import {
  EMPTY_APPOINTMENT_FORM,
  type AppointmentFormField,
  type AppointmentFormValues,
  isAppointmentFormValid,
  validateAppointmentForm,
} from "@/lib/appointment-form-validation";
import { normalizeAppointmentPhone } from "@/lib/appointment-phone-country-codes";
import {
  APPOINTMENT_TIME_ZONE,
  getZonedTodayParts,
  isPastDateKey,
  isPastTimeSlot,
} from "@/lib/appointment-scheduling";
import { appointmentServiceIconAlt } from "@/lib/image-alt";

type Content = z.infer<typeof appointmentBookingDataSchema>;

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const APPT_DATE_LOCALE = "en-US";
const APPT_DATE_TIME_ZONE = APPOINTMENT_TIME_ZONE;

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 12.5l3 3 7-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M9 14.5l2 2 4-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function buildCalendarDays(year: number, month: number) {
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: Array<{ day: number | null; dateKey: string | null }> = [];

  for (let i = 0; i < firstDay; i += 1) {
    cells.push({ day: null, dateKey: null });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    cells.push({ day, dateKey });
  }
  return cells;
}

function formatSummaryDate(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString(APPT_DATE_LOCALE, {
    timeZone: APPT_DATE_TIME_ZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatMonthLabel(year: number, month: number) {
  return new Date(Date.UTC(year, month, 1)).toLocaleDateString(APPT_DATE_LOCALE, {
    timeZone: APPT_DATE_TIME_ZONE,
    month: "long",
    year: "numeric",
  });
}

export default function AppointmentBookingSection({ content }: { content: Content }) {
  const breadcrumbSteps =
    content.breadcrumbSteps && content.breadcrumbSteps.length > 0
      ? content.breadcrumbSteps
      : adamClinicAppointmentBookingDefaults.breadcrumbSteps;
  const title = content.title?.trim() || adamClinicAppointmentBookingDefaults.title;
  const description =
    content.description?.trim() || adamClinicAppointmentBookingDefaults.description;
  const step1Title = content.step1Title?.trim() || adamClinicAppointmentBookingDefaults.step1Title;
  const step2Title = content.step2Title?.trim() || adamClinicAppointmentBookingDefaults.step2Title;
  const step3Title = content.step3Title?.trim() || adamClinicAppointmentBookingDefaults.step3Title;
  const timezoneNote =
    content.timezoneNote?.trim() || adamClinicAppointmentBookingDefaults.timezoneNote;
  const availableSlotsLabel =
    content.availableSlotsLabel?.trim() || adamClinicAppointmentBookingDefaults.availableSlotsLabel;
  const firstNameLabel =
    content.firstNameLabel?.trim() || adamClinicAppointmentBookingDefaults.firstNameLabel;
  const lastNameLabel =
    content.lastNameLabel?.trim() || adamClinicAppointmentBookingDefaults.lastNameLabel;
  const emailLabel = content.emailLabel?.trim() || adamClinicAppointmentBookingDefaults.emailLabel;
  const phoneLabel = content.phoneLabel?.trim() || adamClinicAppointmentBookingDefaults.phoneLabel;
  const phonePlaceholder =
    content.phonePlaceholder?.trim() || adamClinicAppointmentBookingDefaults.phonePlaceholder;
  const reasonLabel = content.reasonLabel?.trim() || adamClinicAppointmentBookingDefaults.reasonLabel;
  const confirmButtonLabel =
    content.confirmButtonLabel?.trim() || adamClinicAppointmentBookingDefaults.confirmButtonLabel;
  const successMessage =
    content.successMessage?.trim() || adamClinicAppointmentBookingDefaults.successMessage;
  const errorMessage =
    content.errorMessage?.trim() || adamClinicAppointmentBookingDefaults.errorMessage;
  const services =
    content.services?.length > 0 ? content.services : adamClinicAppointmentBookingDefaults.services;
  const timeSlots =
    content.timeSlots?.length > 0 ? content.timeSlots : adamClinicAppointmentBookingDefaults.timeSlots;

  const zonedToday = getZonedTodayParts();
  const [calendarMonth, setCalendarMonth] = useState(zonedToday.month);
  const [calendarYear, setCalendarYear] = useState(zonedToday.year);
  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id ?? "");
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [feedback, setFeedback] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<AppointmentFormValues>(EMPTY_APPOINTMENT_FORM);
  const [touchedFields, setTouchedFields] = useState<
    Partial<Record<AppointmentFormField, boolean>>
  >({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const formErrors = useMemo(() => validateAppointmentForm(formValues), [formValues]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const calendarDays = useMemo(
    () => buildCalendarDays(calendarYear, calendarMonth),
    [calendarYear, calendarMonth],
  );

  const selectedService = services.find((s) => s.id === selectedServiceId) ?? services[0];

  function shiftMonth(delta: number) {
    const next = new Date(Date.UTC(calendarYear, calendarMonth + delta, 1));
    setCalendarMonth(next.getUTCMonth());
    setCalendarYear(next.getUTCFullYear());
  }

  function isPastDate(dateKey: string) {
    return isPastDateKey(dateKey);
  }

  function selectDate(dateKey: string) {
    setSelectedDateKey(dateKey);
    setSelectedTime((current) =>
      current && isPastTimeSlot(dateKey, current) ? null : current,
    );
    setActiveStep(2);
  }

  function goToStep(step: number) {
    setActiveStep(step);
    document.getElementById(`adam-appt-step-${step}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleFieldChange(field: AppointmentFormField, value: string) {
    setFormValues((current) => ({ ...current, [field]: value }));
    if (status === "ok") {
      setStatus("idle");
      setFeedback("");
    }
  }

  function handleFieldBlur(field: AppointmentFormField) {
    setTouchedFields((current) => ({ ...current, [field]: true }));
  }

  function focusFirstInvalidField(errors: Partial<Record<AppointmentFormField, string>>) {
    const order: AppointmentFormField[] = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "reason",
    ];
    const firstInvalid = order.find((field) => errors[field]);
    if (!firstInvalid) return;
    document.getElementById(`adam-appt-${firstInvalid}`)?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitAttempted(true);
    setActiveStep(3);

    if (!selectedService || !selectedDateKey || !selectedTime) {
      setStatus("err");
      setFeedback("Please select a service, date, and time before confirming.");
      return;
    }

    if (isPastDate(selectedDateKey) || isPastTimeSlot(selectedDateKey, selectedTime)) {
      setStatus("err");
      setFeedback("Please choose a future date and time.");
      setActiveStep(2);
      return;
    }

    const errors = validateAppointmentForm(formValues);
    if (!isAppointmentFormValid(formValues)) {
      setStatus("err");
      setFeedback("Please correct the highlighted fields before confirming your appointment.");
      focusFirstInvalidField(errors);
      return;
    }

    setStatus("loading");
    const firstName = formValues.firstName.trim();
    const lastName = formValues.lastName.trim();
    const email = formValues.email.trim();
    const phone = normalizeAppointmentPhone(formValues.phone);
    const reason = formValues.reason.trim();

    try {
      const res = await fetch("/api/v1/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          service: selectedService.title,
          duration: selectedService.duration,
          price: selectedService.price,
          appointmentDate: formatSummaryDate(selectedDateKey),
          appointmentTime: selectedTime,
          reason,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("err");
        setFeedback((json?.error?.message as string) || errorMessage);
        return;
      }
      setStatus("idle");
      setFeedback("");
      setToastMessage(successMessage.trim() || "Appointment booked successfully.");
      setFormValues(EMPTY_APPOINTMENT_FORM);
      setTouchedFields({});
      setSubmitAttempted(false);
    } catch {
      setStatus("err");
      setFeedback(errorMessage);
    }
  }

  const summaryDate =
    selectedDateKey && selectedTime
      ? `${formatSummaryDate(selectedDateKey)} • ${selectedTime}`
      : "Select date & time";

  return (
    <section className="adam-appointment">
      <div className="adam-appointment__shell">
        <nav className="adam-appointment__breadcrumb" aria-label="Booking progress">
          {breadcrumbSteps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = activeStep === stepNumber;
            return (
              <span
                key={step}
                className={`adam-appointment__breadcrumb-item${isActive ? " is-active" : ""}`}
              >
                {index > 0 ? (
                  <span className="adam-appointment__breadcrumb-sep" aria-hidden="true">
                    &gt;
                  </span>
                ) : null}
                <button
                  type="button"
                  className={
                    isActive
                      ? "adam-appointment__breadcrumb-link adam-appointment__breadcrumb-current"
                      : "adam-appointment__breadcrumb-link"
                  }
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => goToStep(stepNumber)}
                  suppressHydrationWarning
                >
                  {step}
                </button>
              </span>
            );
          })}
        </nav>

        <header className="adam-appointment__header">
          <h1 className="adam-appointment__title">{title}</h1>
          <p className="adam-appointment__description">{description}</p>
        </header>

        <div className="adam-appointment__steps">
          <section
            className="adam-appointment__card"
            aria-labelledby="adam-appt-step-1"
            onClick={() => setActiveStep(1)}
          >
            <h2 className="adam-appointment__step-title" id="adam-appt-step-1">
              <span className="adam-appointment__step-num">1</span>
              {step1Title}
            </h2>
            <div className="adam-appointment__services">
              {services.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    className={`adam-appointment__service${isSelected ? " is-selected" : ""}`}
                    onClick={() => {
                      setSelectedServiceId(service.id);
                      setActiveStep(1);
                    }}
                    aria-pressed={isSelected}
                    aria-label={`${service.title}, ${service.duration}, ${service.price}`}
                    suppressHydrationWarning
                  >
                    <span className="adam-appointment__service-icon-wrap" aria-hidden="true">
                      <AppointmentServiceIcon
                        name={service.icon}
                        className="adam-appointment__service-icon"
                        label={appointmentServiceIconAlt(service.title)}
                      />
                    </span>
                    <span className="adam-appointment__service-copy">
                      <span className="adam-appointment__service-name">{service.title}</span>
                      <span className="adam-appointment__service-meta">
                        {service.duration} • {service.price}
                      </span>
                    </span>
                    {isSelected ? (
                      <span className="adam-appointment__service-check" aria-hidden="true">
                        <CheckIcon className="adam-appointment__service-check-icon" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </section>

          <section
            className="adam-appointment__card"
            aria-labelledby="adam-appt-step-2"
            onClick={() => setActiveStep(2)}
          >
            <h2 className="adam-appointment__step-title" id="adam-appt-step-2">
              <span className="adam-appointment__step-num">2</span>
              {step2Title}
            </h2>
            <div className="adam-appointment__schedule">
              <div className="adam-appointment__calendar">
                <div className="adam-appointment__calendar-head">
                  <button
                    type="button"
                    className="adam-appointment__calendar-nav"
                    onClick={() => {
                      shiftMonth(-1);
                      setActiveStep(2);
                    }}
                    aria-label="Previous month"
                    suppressHydrationWarning
                  >
                    ‹
                  </button>
                  <p className="adam-appointment__calendar-label">
                    {formatMonthLabel(calendarYear, calendarMonth)}
                  </p>
                  <button
                    type="button"
                    className="adam-appointment__calendar-nav"
                    onClick={() => {
                      shiftMonth(1);
                      setActiveStep(2);
                    }}
                    aria-label="Next month"
                    suppressHydrationWarning
                  >
                    ›
                  </button>
                </div>
                <div className="adam-appointment__calendar-weekdays">
                  {WEEKDAYS.map((day) => (
                    <span key={day} className="adam-appointment__calendar-weekday">
                      {day}
                    </span>
                  ))}
                </div>
                <div className="adam-appointment__calendar-grid">
                  {calendarDays.map((cell, index) => {
                    if (!cell.day || !cell.dateKey) {
                      return (
                        <span
                          key={`empty-${index}`}
                          className="adam-appointment__calendar-day is-empty"
                          aria-hidden="true"
                        />
                      );
                    }
                    const disabled = isPastDate(cell.dateKey);
                    const isSelected = selectedDateKey === cell.dateKey;
                    const dateKey = cell.dateKey;
                    return (
                      <button
                        key={dateKey}
                        type="button"
                        className={`adam-appointment__calendar-day${isSelected ? " is-selected" : ""}`}
                        disabled={disabled}
                        aria-pressed={isSelected}
                        onClick={() => selectDate(dateKey)}
                        suppressHydrationWarning
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="adam-appointment__slots">
                <p className="adam-appointment__slots-label">{availableSlotsLabel}</p>
                <div className="adam-appointment__slots-grid">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedTime === slot;
                    const isUnavailable = isPastTimeSlot(selectedDateKey, slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        className={`adam-appointment__slot${isSelected ? " is-selected" : ""}`}
                        aria-pressed={isSelected}
                        disabled={isUnavailable}
                        onClick={() => {
                          setSelectedTime(slot);
                          setActiveStep(2);
                        }}
                        suppressHydrationWarning
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <p className="adam-appointment__timezone">{timezoneNote}</p>
              </div>
            </div>
          </section>

          <div
            className="adam-appointment__step3"
            onFocusCapture={() => setActiveStep(3)}
            onClick={() => setActiveStep(3)}
          >
            <section className="adam-appointment__card" aria-labelledby="adam-appt-step-3">
              <h2 className="adam-appointment__step-title" id="adam-appt-step-3">
                <span className="adam-appointment__step-num">3</span>
                {step3Title}
              </h2>
              <form
                id="adam-appt-booking-form"
                className="adam-appointment__form"
                onSubmit={onSubmit}
                noValidate
              >
                <AppointmentPersonalDetailsFields
                  firstNameLabel={firstNameLabel}
                  lastNameLabel={lastNameLabel}
                  emailLabel={emailLabel}
                  phoneLabel={phoneLabel}
                  phonePlaceholder={phonePlaceholder}
                  reasonLabel={reasonLabel}
                  values={formValues}
                  errors={formErrors}
                  touched={touchedFields}
                  submitAttempted={submitAttempted}
                  onFieldChange={handleFieldChange}
                  onFieldBlur={handleFieldBlur}
                />

                {feedback && status === "err" ? (
                  <p className="adam-appointment__feedback is-error" role="alert">
                    {feedback}
                  </p>
                ) : null}
              </form>
            </section>

            <div className="adam-appointment__summary" aria-label="Appointment summary">
              <div className="adam-appointment__summary-copy">
                <span className="adam-appointment__summary-icon-wrap" aria-hidden="true">
                  <CalendarCheckIcon className="adam-appointment__summary-icon" />
                </span>
                <div>
                  <p className="adam-appointment__summary-service">
                    {selectedService?.title ?? "Select a service"}
                  </p>
                  <p className="adam-appointment__summary-datetime">{summaryDate}</p>
                </div>
              </div>
              <button
                type="submit"
                form="adam-appt-booking-form"
                className="adam-appointment__confirm"
                disabled={status === "loading"}
                suppressHydrationWarning
              >
                {status === "loading" ? "Submitting…" : confirmButtonLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      {toastMessage ? (
        <div className="adam-appointment__toast" role="status" aria-live="polite">
          <span className="adam-appointment__toast-icon" aria-hidden="true">
            <CheckIcon className="adam-appointment__toast-icon-svg" />
          </span>
          <p className="adam-appointment__toast-text">{toastMessage}</p>
          <button
            type="button"
            className="adam-appointment__toast-dismiss"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ) : null}
    </section>
  );
}






