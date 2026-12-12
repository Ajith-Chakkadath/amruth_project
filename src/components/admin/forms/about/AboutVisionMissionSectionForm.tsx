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

type AboutVisionMissionCardFormValue = {
  title: string;
  description: string;
  icon: string;
  iconImage: string;
  accentColor: string;
};

type AboutVisionMissionFormValues = {
  items: AboutVisionMissionCardFormValue[];
  visionTitle: string;
  visionQuote: string;
  visionBadge: string;
  visionActionLabel: string;
  visionActionHref: string;
};

function toAboutVisionMissionDefaultValues(
  data: Record<string, unknown>,
): AboutVisionMissionFormValues {
  const rawItems = Array.isArray(data.items)
    ? (data.items as Record<string, unknown>[])
    : Array.isArray(data.cards)
      ? (data.cards as Record<string, unknown>[])
      : [];

  return {
    items:
      rawItems.length > 0
        ? rawItems.map((item) => ({
            title: (item.title as string) ?? "",
            description: (item.description as string) ?? "",
            icon: (item.icon as string) ?? "",
            iconImage: (item.iconImage as string) ?? "",
            accentColor: (item.accentColor as string) ?? "#0b3d91",
          }))
        : [
            {
              title: "Our Mission",
              description: "",
              icon: "Zap",
              iconImage: "",
              accentColor: "#0b3d91",
            },
            {
              title: "Our Vision",
              description: "",
              icon: "Eye",
              iconImage: "",
              accentColor: "#c8a96a",
            },
          ],
    visionTitle:
      ((data.vision as Record<string, unknown> | undefined)?.title as string) ??
      "VISION 2030",
    visionQuote:
      ((data.vision as Record<string, unknown> | undefined)?.quote as string) ??
      "",
    visionBadge:
      ((data.vision as Record<string, unknown> | undefined)?.badge as string) ??
      "PROTOCOL ACTIVE",
    visionActionLabel:
      (((data.vision as Record<string, unknown> | undefined)?.action as Record<string, unknown> | undefined)?.label as string) ??
      "",
    visionActionHref:
      (((data.vision as Record<string, unknown> | undefined)?.action as Record<string, unknown> | undefined)?.href as string) ??
      "",
  };
}

export function AboutVisionMissionSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutVisionMissionDefaultValues(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<AboutVisionMissionFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });

  function handleValid(values: AboutVisionMissionFormValues) {
    onSave({
      items: values.items.map((item) => ({
        title: item.title,
        description: item.description,
        icon: item.icon || undefined,
        iconImage: item.iconImage || undefined,
        accentColor: item.accentColor,
      })),
      vision: {
        title: values.visionTitle,
        quote: values.visionQuote,
        badge: values.visionBadge,
        action:
          values.visionActionLabel.trim() && values.visionActionHref.trim()
            ? {
                label: values.visionActionLabel.trim(),
                href: values.visionActionHref.trim(),
              }
            : undefined,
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

      <div>
        <h4>Mission and Vision Cards</h4>

        <div className="admin-section-group">
          <h4>Vision 2030 block</h4>
          <label>
            Vision title
            <input
              {...register("visionTitle", {
                required: "Vision title is required",
              })}
            />
          </label>
          <label>
            Vision quote
            <textarea
              rows={4}
              {...register("visionQuote", {
                required: "Vision quote is required",
              })}
            />
          </label>
          <label>
            Vision badge text
            <input
              {...register("visionBadge", {
                required: "Vision badge is required",
              })}
            />
          </label>
          <label>
            Vision button label (optional)
            <input
              {...register("visionActionLabel")}
              placeholder="DOWNLOAD REPORT"
            />
          </label>
          <label>
            Vision button link (optional)
            <input
              {...register("visionActionHref")}
              placeholder="/files/report.pdf"
            />
          </label>
        </div>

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
              Card Title
              <input
                {...register(`items.${index}.title`, { required: true })}
              />
            </label>
            <label>
              Description
              <textarea
                rows={4}
                {...register(`items.${index}.description`, { required: true })}
              />
            </label>
            <label>
              Choose Icon
              <Controller
                control={control}
                name={`items.${index}.icon`}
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
            {/* <input type="hidden" {...register(`cards.${index}.iconImage`)} />
            <ImageUploadField
              label="Custom icon image URL"
              value={cards?.[index]?.iconImage ?? ""}
              onChange={(value) =>
                setValue(`cards.${index}.iconImage`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/icons`}
            /> */}
            <label>
              Accent color
              <input
                {...register(`items.${index}.accentColor`, { required: true })}
                placeholder="#0b3d91"
              />
            </label>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length <= 2}
            >
              Remove card
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          disabled={fields.length >= 2}
          onClick={() =>
            append({
              title: "",
              description: "",
              icon: "",
              iconImage: "",
              accentColor: "#0b3d91",
            })
          }
        >
          Add card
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
