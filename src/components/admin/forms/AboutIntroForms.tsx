"use client";

/* Shared import surface preserves the existing form behavior and markup while
   keeping each section independently maintainable. */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useMemo, useRef, type FormHTMLAttributes, type RefObject } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "../IconPicker";
import { adamClinicAboutCtaDefaults } from "@/data/adam-clinic-about-sections";
import { SectionForm, SectionFormProps, SectionHeading, FieldHint } from "./shared";

type AboutIntroFormValues = {
  eyebrow: string;
  title: string;
  description: string;
  subDescription: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  image1: string;
  image2: string;
};

function toAboutIntroDefaultValues(
  data: Record<string, unknown>,
): AboutIntroFormValues {
  const stats = Array.isArray(data.stats) ? (data.stats as Record<string, unknown>[]) : [];
  const images = Array.isArray(data.images) ? (data.images as string[]) : [];

  return {
    eyebrow: (data.eyebrow as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    subDescription: (data.subDescription as string) ?? "",
    stat1Value: (stats[0]?.value as string) ?? "",
    stat1Label: (stats[0]?.label as string) ?? "",
    stat2Value: (stats[1]?.value as string) ?? "",
    stat2Label: (stats[1]?.label as string) ?? "",
    image1: (images[0] as string) ?? "",
    image2: (images[1] as string) ?? "",
  };
}

type CoursesCatalogCourseFormValue = {
  badge: string;
  category: string;
  level: string;
  title: string;
  description: string;
  skillsLines: string;
  weeks: string;
  image: string;
};

type CoursesCatalogFormValues = {
  title: string;
  description: string;
  categoriesLines: string;
  levelsLines: string;
  durationsLines: string;
  courses: CoursesCatalogCourseFormValue[];
};

function toCoursesCatalogDefaultValues(
  data: Record<string, unknown>,
): CoursesCatalogFormValues {
  const rawCourses = Array.isArray(data.courses)
    ? (data.courses as Record<string, unknown>[])
    : [];

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    categoriesLines: Array.isArray(data.categories)
      ? (data.categories as string[]).join("\n")
      : "",
    levelsLines: Array.isArray(data.levels)
      ? (data.levels as string[]).join("\n")
      : "",
    durationsLines: Array.isArray(data.durations)
      ? (data.durations as string[]).join("\n")
      : "",
    courses:
      rawCourses.length > 0
        ? rawCourses.map((course) => ({
            badge: (course.badge as string) ?? "",
            category: (course.category as string) ?? "",
            level: (course.level as string) ?? "",
            title: (course.title as string) ?? "",
            description: (course.description as string) ?? "",
            skillsLines: Array.isArray(course.skills)
              ? (course.skills as string[]).join("\n")
              : "",
            weeks: (course.weeks as string) ?? "",
            image: ((course.image as string) ?? (course.iconImage as string) ?? "").trim(),
          }))
        : [
            {
              badge: "",
              category: "",
              level: "",
              title: "",
              description: "",
              skillsLines: "",
              weeks: "",
              image: "",
            },
          ],
  };
}

export function CoursesCatalogSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toCoursesCatalogDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CoursesCatalogFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "courses" });
  const courses = watch("courses");

  function handleValid(values: CoursesCatalogFormValues) {
    onSave({
      title: values.title,
      description: values.description,
      categories: values.categoriesLines
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      levels: values.levelsLines
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      durations: values.durationsLines
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      courses: values.courses.map((course) => ({
        badge: course.badge,
        category: course.category,
        level: course.level,
        title: course.title,
        description: course.description,
        skills: course.skillsLines
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
        weeks: course.weeks,
        image: course.image,
      })),
    });
  }

  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <SectionHeading section={section} />

      <label>
        Title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
      </label>

      <label>
        Description
        <textarea rows={3} {...register("description", { required: "Description is required" })} />
        {errors.description ? <p className="admin-field-error">{errors.description.message}</p> : null}
      </label>

      <label>
        Categories (one per line)
        <textarea rows={4} {...register("categoriesLines", { required: "Categories are required" })} />
      </label>

      <label>
        Levels (one per line)
        <textarea rows={4} {...register("levelsLines", { required: "Levels are required" })} />
      </label>

      <label>
        Durations (one per line)
        <textarea rows={4} {...register("durationsLines", { required: "Durations are required" })} />
      </label>

      <div className="admin-section-group">
        <h4>Course cards</h4>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Badge
              <input {...register(`courses.${index}.badge`, { required: true })} />
            </label>
            <label>
              Category
              <input {...register(`courses.${index}.category`, { required: true })} />
            </label>
            <label>
              Level
              <input {...register(`courses.${index}.level`, { required: true })} />
            </label>
            <label>
              Title
              <input {...register(`courses.${index}.title`, { required: true })} />
            </label>
            <label>
              Description
              <textarea rows={3} {...register(`courses.${index}.description`, { required: true })} />
            </label>
            <label>
              Skills (one per line)
              <textarea rows={4} {...register(`courses.${index}.skillsLines`, { required: true })} />
            </label>
            <label>
              Weeks
              <input {...register(`courses.${index}.weeks`, { required: true })} />
            </label>
            <input type="hidden" {...register(`courses.${index}.image`, { required: true })} />
            <ImageUploadField
              label="Course image URL"
              value={courses?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`courses.${index}.image`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/courses`}
            />
            <button type="button" onClick={() => remove(index)} disabled={fields.length === 1}>
              Remove course
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              badge: "",
              category: "",
              level: "",
              title: "",
              description: "",
              skillsLines: "",
              weeks: "",
              image: "",
            })
          }
        >
          Add course
        </button>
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

export function AboutIntroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutIntroDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutIntroFormValues>({ defaultValues });
  const image1 = useWatch({ control, name: "image1" });
  const image2 = useWatch({ control, name: "image2" });

  function handleValid(values: AboutIntroFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      subDescription: values.subDescription,
      stats: [
        { value: values.stat1Value, label: values.stat1Label },
        { value: values.stat2Value, label: values.stat2Label },
      ],
      images: [values.image1, values.image2],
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

      <label>
        Eyebrow
        <input {...register("eyebrow", { required: "Eyebrow is required" })} />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
        />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={3}
          {...register("description", { required: "Description is required" })}
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <label>
        Sub Description
        <textarea
          rows={4}
          {...register("subDescription", {
            required: "Sub description is required",
          })}
        />
        {errors.subDescription ? (
          <p className="admin-field-error">{errors.subDescription.message}</p>
        ) : null}
      </label>

      <label>
        Stat 1 Value
        <input {...register("stat1Value", { required: "Stat 1 value is required" })} />
        {errors.stat1Value ? (
          <p className="admin-field-error">{errors.stat1Value.message}</p>
        ) : null}
      </label>

      <label>
        Stat 1 Label
        <input {...register("stat1Label", { required: "Stat 1 label is required" })} />
        {errors.stat1Label ? (
          <p className="admin-field-error">{errors.stat1Label.message}</p>
        ) : null}
      </label>

      <label>
        Stat 2 Value
        <input {...register("stat2Value", { required: "Stat 2 value is required" })} />
        {errors.stat2Value ? (
          <p className="admin-field-error">{errors.stat2Value.message}</p>
        ) : null}
      </label>

      <label>
        Stat 2 Label
        <input {...register("stat2Label", { required: "Stat 2 label is required" })} />
        {errors.stat2Label ? (
          <p className="admin-field-error">{errors.stat2Label.message}</p>
        ) : null}
      </label>

      <input type="hidden" {...register("image1", { required: "Primary image is required" })} />
      <ImageUploadField
        label="Primary image URL"
        value={image1}
        onChange={(value) =>
          setValue("image1", value, { shouldDirty: true, shouldValidate: true })
        }
        folder={`sections/${section.type}`}
      />
      {errors.image1 ? (
        <p className="admin-field-error">{errors.image1.message}</p>
      ) : null}

      <input type="hidden" {...register("image2", { required: "Secondary image is required" })} />
      <ImageUploadField
        label="Secondary image URL"
        value={image2}
        onChange={(value) =>
          setValue("image2", value, { shouldDirty: true, shouldValidate: true })
        }
        folder={`sections/${section.type}`}
      />
      {errors.image2 ? (
        <p className="admin-field-error">{errors.image2.message}</p>
      ) : null}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}






