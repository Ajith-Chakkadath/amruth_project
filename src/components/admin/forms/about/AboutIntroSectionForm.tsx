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
