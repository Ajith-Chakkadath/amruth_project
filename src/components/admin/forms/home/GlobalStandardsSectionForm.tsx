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

type GlobalStandardsPillarFormValue = {
  icon: string;
  title: string;
  description: string;
};

type GlobalStandardsFormValues = {
  eyebrow: string;
  title: string;
  description: string;
  pillars: GlobalStandardsPillarFormValue[];
};

function toGlobalStandardsDefaultValues(
  data: Record<string, unknown>,
): GlobalStandardsFormValues {
  const rawPillars = Array.isArray(data.pillars)
    ? data.pillars.filter((pillar): pillar is Record<string, unknown> => typeof pillar === "object" && pillar !== null)
    : [];
  return {
    eyebrow: (data.eyebrow as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    pillars:
      rawPillars.length > 0
        ? rawPillars.map((pillar) => ({
            icon: (pillar.icon as string) ?? "tokenize",
            title: (pillar.title as string) ?? "",
            description: (pillar.description as string) ?? "",
          }))
        : [
            { icon: "tokenize", title: "Asset Tokenization", description: "" },
            { icon: "compass", title: "Contract Architecture", description: "" },
            { icon: "gavel", title: "Regulatory Advisory", description: "" },
          ],
  };
}

export function GlobalStandardsSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toGlobalStandardsDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GlobalStandardsFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "pillars" });

  function handleValid(values: GlobalStandardsFormValues) {
    onSave({
      eyebrow: values.eyebrow,
      title: values.title,
      description: values.description,
      pillars: values.pillars.slice(0, 3).map((pillar) => ({
        icon: pillar.icon,
        title: pillar.title,
        description: pillar.description,
      })),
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
        <input
          {...register("eyebrow", { required: "Eyebrow is required" })}
          placeholder="CAPABILITIES"
        />
        {errors.eyebrow ? (
          <p className="admin-field-error">{errors.eyebrow.message}</p>
        ) : null}
      </label>

      <label>
        Title
        <input
          {...register("title", { required: "Title is required" })}
          placeholder="Strategic Issuance"
        />
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Description
        <textarea
          rows={4}
          {...register("description", {
            required: "Description is required",
          })}
          placeholder="Leveraging advanced smart contract engineering to deliver robust digital asset solutions for the global market."
        />
        {errors.description ? (
          <p className="admin-field-error">{errors.description.message}</p>
        ) : null}
      </label>

      <div>
        <h4>Pillars</h4>
        {fields.map((field, index) => (
          <div
            key={field.id}
            style={{
              marginBottom: 16,
              padding: 16,
              border: "1px solid #e2e8f0",
              borderRadius: 12,
            }}
          >
            <label>
              Pillar icon
              <Controller
                control={control}
                name={`pillars.${index}.icon` as const}
                rules={{ required: "Pillar icon is required" }}
                render={({ field }) => (
                  <CapabilityIconPicker
                    value={typeof field.value === "string" ? field.value : "tokenize"}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.pillars?.[index]?.icon ? (
                <p className="admin-field-error">
                  {errors.pillars[index]?.icon?.message}
                </p>
              ) : null}
            </label>

            <label>
              Pillar title
              <input
                {...register(`pillars.${index}.title` as const, {
                  required: "Pillar title is required",
                })}
                placeholder={field.title || `Pillar ${index + 1}`}
              />
            </label>

            <label>
              Pillar description
              <textarea
                rows={3}
                {...register(`pillars.${index}.description` as const, {
                  required: "Pillar description is required",
                })}
              />
            </label>
            <button type="button" onClick={() => remove(index)}>
              Remove pillar
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ icon: "tokenize", title: "", description: "" })}
        >
          Add pillar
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
