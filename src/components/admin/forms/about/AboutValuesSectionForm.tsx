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

type AboutValueItemFormValue = {
  title: string;
  description: string;
  icon: string;
  iconImage: string;
};

type AboutValuesFormValues = {
  title: string;
  description: string;
  region: string;
  reachTitle: string;
  reachImage: string;
  reachMetric1Value: string;
  reachMetric1Label: string;
  reachMetric2Value: string;
  reachMetric2Label: string;
  reachMetric3Value: string;
  reachMetric3Label: string;
  reachMetric4Value: string;
  reachMetric4Label: string;
  items: AboutValueItemFormValue[];
};

function toAboutValuesDefaultValues(
  data: Record<string, unknown>,
): AboutValuesFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : [];

  return {
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    region: (data.region as string) ?? "DUBAI, UNITED ARAB EMIRATES",
    reachTitle:
      ((data.reach as Record<string, unknown> | undefined)?.title as string) ??
      "GLOBAL REACH",
    reachImage:
      ((data.reach as Record<string, unknown> | undefined)?.image as string) ??
      "/home/headquarters.png",
    reachMetric1Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[0]
              ?.value
          : "0.4MS") ?? "",
      ),
    reachMetric1Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[0]
              ?.label
          : "LOCAL LATENCY") ?? "",
      ),
    reachMetric2Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[1]
              ?.value
          : "500PB") ?? "",
      ),
    reachMetric2Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[1]
              ?.label
          : "DATA MANAGED") ?? "",
      ),
    reachMetric3Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[2]
              ?.value
          : "128-BIT") ?? "",
      ),
    reachMetric3Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[2]
              ?.label
          : "ENCRYPTION STANDARD") ?? "",
      ),
    reachMetric4Value:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[3]
              ?.value
          : "24/7") ?? "",
      ),
    reachMetric4Label:
      String(
        (Array.isArray((data.reach as Record<string, unknown> | undefined)?.metrics)
          ? ((data.reach as Record<string, unknown>).metrics as Array<Record<string, unknown>>)[3]
              ?.label
          : "THREAT MONITORING") ?? "",
      ),
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
            title: (item.title as string) ?? "",
            description: (item.description as string) ?? "",
            icon: (item.icon as string) ?? "",
            iconImage: (item.iconImage as string) ?? "",
          }))
        : [{ title: "", description: "", icon: "", iconImage: "" }],
  };
}

export function AboutValuesSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutValuesDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutValuesFormValues>({ defaultValues });
  const reachImage = useWatch({ control, name: "reachImage" });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });

  function handleValid(values: AboutValuesFormValues) {
    onSave({
      title: values.title,
      description: values.description || undefined,
      region: values.region,
      items: values.items.map((item) => ({
        title: item.title,
        description: item.description,
        icon: item.icon || undefined,
        iconImage: item.iconImage || undefined,
      })),
      reach: {
        title: values.reachTitle,
        image: values.reachImage,
        metrics: [
          { value: values.reachMetric1Value, label: values.reachMetric1Label },
          { value: values.reachMetric2Value, label: values.reachMetric2Label },
          { value: values.reachMetric3Value, label: values.reachMetric3Label },
          { value: values.reachMetric4Value, label: values.reachMetric4Label },
        ],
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
        {errors.title ? (
          <p className="admin-field-error">{errors.title.message}</p>
        ) : null}
      </label>

      <label>
        Subtitle / description
        <textarea rows={3} {...register("description")} />
      </label>

      <label>
        Region label
        <input {...register("region", { required: "Region is required" })} />
      </label>

      <div>
        <h4>Global reach block</h4>
        <label>
          Title
          <input {...register("reachTitle", { required: true })} />
        </label>
        <input type="hidden" {...register("reachImage")} />
        <ImageUploadField
          label="Image URL"
          value={reachImage}
          onChange={(value) =>
            setValue("reachImage", value, { shouldDirty: true, shouldValidate: true })
          }
          folder={`sections/${section.type}/reach`}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label>
            Metric 1 value
            <input {...register("reachMetric1Value", { required: true })} />
          </label>
          <label>
            Metric 1 label
            <input {...register("reachMetric1Label", { required: true })} />
          </label>
          <label>
            Metric 2 value
            <input {...register("reachMetric2Value", { required: true })} />
          </label>
          <label>
            Metric 2 label
            <input {...register("reachMetric2Label", { required: true })} />
          </label>
          <label>
            Metric 3 value
            <input {...register("reachMetric3Value", { required: true })} />
          </label>
          <label>
            Metric 3 label
            <input {...register("reachMetric3Label", { required: true })} />
          </label>
          <label>
            Metric 4 value
            <input {...register("reachMetric4Value", { required: true })} />
          </label>
          <label>
            Metric 4 label
            <input {...register("reachMetric4Label", { required: true })} />
          </label>
        </div>
      </div>

      <div>
        <h4>Value cards</h4>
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
              Title
              <input
                {...register(`items.${index}.title`, { required: true })}
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                {...register(`items.${index}.description`, { required: true })}
              />
            </label>
            <label>
              Icon
              <Controller
                name={`items.${index}.icon`}
                control={control}
                render={({ field }) => (
                  <IconPicker
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(val) =>
                      field.onChange(typeof val === "string" ? val : "")
                    }
                  />
                )}
              />
            </label>
            {/* <input type="hidden" {...register(`items.${index}.iconImage`)} />
            <ImageUploadField
              label="Custom icon image URL"
              value={items?.[index]?.iconImage ?? ""}
              onChange={(value) =>
                setValue(`items.${index}.iconImage`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/icons`}
            /> */}
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove value
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({ title: "", description: "", icon: "", iconImage: "" })
          }
        >
          Add value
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
