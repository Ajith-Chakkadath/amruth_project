"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { theaDoctorsDirectoryDefaults } from "@/data/thea-doctors-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

export function DoctorsDirectorySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaDoctorsDirectoryDefaults.title,
      description:
        (section.data.description as string) ?? theaDoctorsDirectoryDefaults.description,
      searchPlaceholder:
        (section.data.searchPlaceholder as string) ??
        theaDoctorsDirectoryDefaults.searchPlaceholder,
      viewProfileLabel:
        (section.data.viewProfileLabel as string) ??
        theaDoctorsDirectoryDefaults.viewProfileLabel,
      loadMoreLabel:
        (section.data.loadMoreLabel as string) ?? theaDoctorsDirectoryDefaults.loadMoreLabel,
      initialVisibleCount:
        (section.data.initialVisibleCount as number) ??
        theaDoctorsDirectoryDefaults.initialVisibleCount,
      loadMoreStep:
        (section.data.loadMoreStep as number) ?? theaDoctorsDirectoryDefaults.loadMoreStep,
      filters:
        ((section.data.filters as typeof theaDoctorsDirectoryDefaults.filters) ?? []).length > 0
          ? (section.data.filters as typeof theaDoctorsDirectoryDefaults.filters)
          : theaDoctorsDirectoryDefaults.filters,
      doctors:
        ((section.data.doctors as typeof theaDoctorsDirectoryDefaults.doctors) ?? []).length > 0
          ? (section.data.doctors as typeof theaDoctorsDirectoryDefaults.doctors)
          : theaDoctorsDirectoryDefaults.doctors,
    }),
    [section.data],
  );

  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({ defaultValues });
  const { fields: filterFields, append: appendFilter, remove: removeFilter } = useFieldArray({
    control,
    name: "filters",
  });
  const { fields: doctorFields, append: appendDoctor, remove: removeDoctor } = useFieldArray({
    control,
    name: "doctors",
  });
  const filters = watch("filters");
  const doctors = watch("doctors");

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(onSave)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <div className="admin-section-group">
        <h2>Our Doctors page</h2>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Hero title, search bar, specialty filters, doctor cards, and load-more button on{" "}
          <code>/doctors</code>.
        </p>
        <p className="admin-muted">
          Section id: {section.id} · order {section.order}
        </p>

        <button
          type="button"
          className="admin-button-secondary"
          style={{ marginBottom: 16 }}
          onClick={() => reset(defaultValues)}
        >
          Reset form to saved content
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Page header</h3>
        <label>
          Page title
          <input {...register("title", { required: true })} placeholder="Our Doctors" />
        </label>
        <label>
          Page description
          <textarea rows={3} {...register("description", { required: true })} />
        </label>
        <label>
          Search placeholder
          <input
            {...register("searchPlaceholder", { required: true })}
            placeholder="Search by doctor name or specialty"
          />
        </label>
      </div>

      <div className="admin-section-group">
        <h3>Specialty filters</h3>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          First filter should use id <code>all</code> for &quot;All Specialties&quot;. Match filter
          ids to each doctor&apos;s category below.
        </p>
        {filterFields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Filter ID (e.g. all, cardiology)
              <input {...register(`filters.${index}.id` as const, { required: true })} />
            </label>
            <label>
              Label
              <input {...register(`filters.${index}.label` as const, { required: true })} />
            </label>
            {filterFields.length > 1 ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => removeFilter(index)}
              >
                Remove filter
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendFilter({ id: "", label: "" })}
        >
          Add filter
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Doctor profiles</h3>
        {doctorFields.map((field, index) => (
          <div key={field.id} className="admin-section-card" style={{ marginBottom: 20 }}>
            <h4 style={{ marginTop: 0 }}>Doctor {index + 1}</h4>
            <label>
              Name
              <input {...register(`doctors.${index}.name` as const, { required: true })} />
            </label>
            <label>
              Specialty label (shown on card, e.g. CARDIOLOGY)
              <input {...register(`doctors.${index}.specialtyLabel` as const, { required: true })} />
            </label>
            <label>
              Filter category
              <select {...register(`doctors.${index}.specialtyFilterId` as const)}>
                {(filters ?? []).map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label} ({f.id})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Credentials / title
              <input {...register(`doctors.${index}.credentials` as const, { required: true })} />
            </label>
            <label>
              Location
              <input {...register(`doctors.${index}.location` as const, { required: true })} />
            </label>
            <label>
              Rating (e.g. 4.9)
              <input {...register(`doctors.${index}.rating` as const, { required: true })} />
            </label>
            <label>
              Profile link
              <input {...register(`doctors.${index}.profileHref` as const)} placeholder="/contact" />
            </label>
            <input type="hidden" {...register(`doctors.${index}.image` as const)} />
            <ImageUploadField
              label="Profile image"
              value={doctors?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`doctors.${index}.image`, value, { shouldDirty: true })
              }
              folder={`sections/${section.type}`}
            />
            <button type="button" className="admin-button-secondary" onClick={() => removeDoctor(index)}>
              Remove doctor
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            appendDoctor({
              name: "",
              specialtyLabel: "",
              specialtyFilterId: filters?.find((f) => f.id !== "all")?.id ?? "cardiology",
              credentials: "",
              location: "",
              rating: "4.9",
              image: "",
              profileHref: "/contact",
            })
          }
        >
          Add doctor
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Load more</h3>
        <label>
          View profile button label
          <input {...register("viewProfileLabel", { required: true })} />
        </label>
        <label>
          Load more button label
          <input {...register("loadMoreLabel", { required: true })} />
        </label>
        <label>
          Doctors shown initially
          <input
            type="number"
            min={1}
            {...register("initialVisibleCount", { valueAsNumber: true, required: true })}
          />
        </label>
        <label>
          Load more count (per click)
          <input
            type="number"
            min={1}
            {...register("loadMoreStep", { valueAsNumber: true, required: true })}
          />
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
