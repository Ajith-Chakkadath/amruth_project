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

type AboutHeroFormValues = {
  eyebrow: string;
  titleLines: string;
  description: string;
  sideCopy: string;
  image: string;
};

function toAboutHeroDefaultValues(data: Record<string, unknown>): AboutHeroFormValues {
  const titleLines = Array.isArray(data.titleLines)
    ? (data.titleLines as string[])
    : data.titleMain
      ? [(data.titleAccent as string) ?? "", data.titleMain as string].filter(Boolean)
      : ["Institutional", "Integrity", "By Design"];

  return {
    eyebrow: (data.eyebrow as string) ?? "ESTABLISHED 2024",
    titleLines: titleLines.join("\n"),
    description: (data.description as string) ?? "",
    sideCopy: (data.sideCopy as string) ?? "",
    image: ((data.image as string) ?? (data.backgroundImage as string) ?? ""),
  };
}

export function AboutHeroSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutHeroDefaultValues(section.data),
    [section.data],
  );

  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutHeroFormValues>({ defaultValues });

  const image = useWatch({ control, name: "image" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: AboutHeroFormValues) {
    onSave({
      eyebrow: values.eyebrow.trim(),
      titleLines: values.titleLines
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      description: values.description.trim(),
      sideCopy: values.sideCopy.trim(),
      image: values.image.trim(),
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
        Establishment label
        <input
          {...register("eyebrow", { required: "Establishment label is required" })}
          placeholder="ESTABLISHED 2024"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Main title (one line per row)
        <textarea
          rows={3}
          {...register("titleLines", { required: "Main title is required" })}
          placeholder={"Institutional\nIntegrity\nBy Design"}
        />
        <FieldHint>Each line becomes a row in the large heading, as on the About page.</FieldHint>
        {errors.titleLines ? (
          <p className="admin-field-error">{errors.titleLines.message}</p>
        ) : null}
      </label>

      <label>
        Primary description
        <textarea
          rows={4}
          {...register("description", { required: "Primary description is required" })}
          placeholder="Cryptonexis Limited is a Company Limited by Shares..."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <label>
        Secondary text (right column)
        <textarea
          rows={3}
          {...register("sideCopy", { required: "Secondary text is required" })}
          placeholder="A digital environment where quiet authority meets architectural precision..."
        />
        {errors.sideCopy ? (
          <p className="admin-field-error">{errors.sideCopy.message}</p>
        ) : null}
      </label>

      <input type="hidden" {...register("image", { required: "Hero image is required" })} />

      <ImageUploadField
        label="Hero image"
        value={image}
        onChange={(value) =>
          setValue("image", value, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
        folder={`sections/${section.type}`}
        placeholder="/home/hero-building.jpg"
      />

      {errors.image ? <p className="admin-field-error">{errors.image.message}</p> : null}

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}
