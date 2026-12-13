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
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { SectionForm, SectionFormProps, SectionHeading, SectionRow, getFieldHintFromLabel, useAutoFieldHints } from "./SectionFormsShared";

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

