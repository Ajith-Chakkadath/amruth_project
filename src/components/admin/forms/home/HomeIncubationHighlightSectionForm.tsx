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

type IncubationStepFormValue = {
  number: number;
  title: string;
  description: string;
};

type HomeIncubationHighlightFormValues = {
  title: string;
  description: string;
  step1Title: string;
  step1Description: string;
  step2Title: string;
  step2Description: string;
  step3Title: string;
  step3Description: string;
  image: string;
  statValue: string;
  statLabel: string;
};

function toHomeIncubationHighlightDefaultValues(
  data: Record<string, unknown>,
): HomeIncubationHighlightFormValues {
  const steps = Array.isArray(data.steps) ? (data.steps as Record<string, unknown>[]) : [];
  const step1 = steps[0] ?? {};
  const step2 = steps[1] ?? {};
  const step3 = steps[2] ?? {};
  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    step1Title: (step1.title as string) ?? "",
    step1Description: (step1.description as string) ?? "",
    step2Title: (step2.title as string) ?? "",
    step2Description: (step2.description as string) ?? "",
    step3Title: (step3.title as string) ?? "",
    step3Description: (step3.description as string) ?? "",
    image: (data.image as string) ?? "",
    statValue: ((data.stat as Record<string, unknown>)?.value as string) ?? "",
    statLabel: ((data.stat as Record<string, unknown>)?.label as string) ?? "",
  };
}

export function HomeIncubationHighlightSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toHomeIncubationHighlightDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HomeIncubationHighlightFormValues>({ defaultValues });
  const image = useWatch({ control, name: "image" });

  function handleValid(values: HomeIncubationHighlightFormValues) {
    onSave({
      title: values.title.trim(),
      description: values.description.trim(),
      steps: [
        {
          number: 1,
          title: values.step1Title.trim(),
          description: values.step1Description.trim(),
        },
        {
          number: 2,
          title: values.step2Title.trim(),
          description: values.step2Description.trim(),
        },
        {
          number: 3,
          title: values.step3Title.trim(),
          description: values.step3Description.trim(),
        },
      ],
      image: values.image,
      stat: {
        value: values.statValue.trim(),
        label: values.statLabel.trim(),
      },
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
        Title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
      </label>
      <label>
        Description
        <textarea rows={4} {...register("description", { required: "Description is required" })} />
        {errors.description ? <p className="admin-field-error">{errors.description.message}</p> : null}
      </label>

      <div className="admin-section-group">
        <h4>Step 1</h4>
        <label>
          Title
          <input {...register("step1Title", { required: "Step 1 title is required" })} />
        </label>
        <label>
          Description
          <input {...register("step1Description", { required: "Step 1 description is required" })} />
        </label>
      </div>
      <div className="admin-section-group">
        <h4>Step 2</h4>
        <label>
          Title
          <input {...register("step2Title", { required: "Step 2 title is required" })} />
        </label>
        <label>
          Description
          <input {...register("step2Description", { required: "Step 2 description is required" })} />
        </label>
      </div>
      <div className="admin-section-group">
        <h4>Step 3</h4>
        <label>
          Title
          <input {...register("step3Title", { required: "Step 3 title is required" })} />
        </label>
        <label>
          Description
          <input {...register("step3Description", { required: "Step 3 description is required" })} />
        </label>
      </div>

      <input type="hidden" {...register("image", { required: "Image is required" })} />
      <ImageUploadField
        label="Image URL"
        value={image}
        onChange={(value) => setValue("image", value, { shouldDirty: true, shouldValidate: true })}
        folder={`sections/${section.type}`}
      />
      {errors.image ? <p className="admin-field-error">{errors.image.message}</p> : null}

      <label>
        Stat value
        <input {...register("statValue", { required: "Stat value is required" })} />
        {errors.statValue ? <p className="admin-field-error">{errors.statValue.message}</p> : null}
      </label>
      <label>
        Stat label
        <input {...register("statLabel", { required: "Stat label is required" })} />
        {errors.statLabel ? <p className="admin-field-error">{errors.statLabel.message}</p> : null}
      </label>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </SectionForm>
  );
}
