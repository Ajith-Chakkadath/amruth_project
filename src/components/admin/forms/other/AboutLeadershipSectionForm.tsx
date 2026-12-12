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

type AboutLeadershipMemberFormValue = {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
};

type AboutLeadershipFormValues = {
  title: string;
  asideLabel: string;
  members: AboutLeadershipMemberFormValue[];
};

function toAboutLeadershipDefaults(data: Record<string, unknown>): AboutLeadershipFormValues {
  const members = Array.isArray(data.members) ? (data.members as Record<string, unknown>[]) : [];
  return {
    title: (data.title as string) ?? "",
    asideLabel: (data.asideLabel as string) ?? "",
    members:
      members.length > 0
        ? members.map((member) => ({
            name: (member.name as string) ?? "",
            role: (member.role as string) ?? "",
            bio: (member.bio as string) ?? "",
            image: (member.image as string) ?? "",
            imageAlt: (member.imageAlt as string) ?? "",
          }))
        : [{ name: "", role: "", bio: "", image: "", imageAlt: "" }],
  };
}

export function AboutLeadershipSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(
    () => toAboutLeadershipDefaults(section.data),
    [section.data],
  );
  const {
    register,
    control,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AboutLeadershipFormValues>({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "members" });
  const watchedMembers = useWatch({ control, name: "members" });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  function handleValid(values: AboutLeadershipFormValues) {
    onSave({
      title: values.title.trim(),
      asideLabel: values.asideLabel.trim(),
      members: values.members
        .map((member) => ({
          name: member.name.trim(),
          role: member.role.trim(),
          bio: member.bio.trim(),
          image: member.image.trim(),
          imageAlt: member.imageAlt.trim() || undefined,
        }))
        .filter((member) => member.name || member.role || member.bio || member.image),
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
        Section title
        <input {...register("title", { required: "Title is required" })} />
        {errors.title ? <p className="admin-field-error">{errors.title.message}</p> : null}
      </label>

      <label>
        Aside label
        <input {...register("asideLabel", { required: "Aside label is required" })} />
        {errors.asideLabel ? (
          <p className="admin-field-error">{errors.asideLabel.message}</p>
        ) : null}
      </label>

      <div className="admin-section-group">
        <h4>Leadership cards</h4>
        <FieldHint>Each card appears in the leadership grid on the About page.</FieldHint>

        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <h5 style={{ margin: "0 0 12px" }}>Leader {index + 1}</h5>

            <label>
              Name
              <input
                {...register(`members.${index}.name`, { required: "Name is required" })}
                placeholder="MARCUS THORNE"
              />
              {errors.members?.[index]?.name ? (
                <p className="admin-field-error">{errors.members[index]?.name?.message}</p>
              ) : null}
            </label>

            <label>
              Role
              <input
                {...register(`members.${index}.role`, { required: "Role is required" })}
                placeholder="CHIEF EXECUTIVE OFFICER"
              />
              {errors.members?.[index]?.role ? (
                <p className="admin-field-error">{errors.members[index]?.role?.message}</p>
              ) : null}
            </label>

            <label>
              Bio
              <textarea
                rows={3}
                {...register(`members.${index}.bio`, { required: "Bio is required" })}
              />
              {errors.members?.[index]?.bio ? (
                <p className="admin-field-error">{errors.members[index]?.bio?.message}</p>
              ) : null}
            </label>

            <input type="hidden" {...register(`members.${index}.image`, { required: true })} />
            <ImageUploadField
              label="Portrait image"
              value={watchedMembers?.[index]?.image ?? ""}
              onChange={(value) =>
                setValue(`members.${index}.image`, value, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              folder={`sections/${section.type}/members`}
              placeholder="/about/leader-1.jpg"
            />
            {errors.members?.[index]?.image ? (
              <p className="admin-field-error">{errors.members[index]?.image?.message}</p>
            ) : null}

            <label>
              Portrait alt text
              <input
                {...register(`members.${index}.imageAlt`)}
                placeholder="Portrait of leader name and role"
              />
              <FieldHint>
                Leave blank to auto-generate from name and role.
              </FieldHint>
            </label>

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Remove leader
            </button>
          </div>
        ))}

        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            append({
              name: "",
              role: "",
              bio: "",
              image: "",
              imageAlt: "",
            })
          }
        >
          Add leader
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

