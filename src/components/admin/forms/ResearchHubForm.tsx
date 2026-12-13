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

type ResearchHubFormValues = {
  heroBadge: string;
  heroTitleLines: string;
  heroDescription: string;
  heroPrimaryActionLabel: string;
  heroPrimaryActionHref: string;
  heroSecondaryActionLabel: string;
  heroSecondaryActionHref: string;
  heroImage: string;
  overviewTitle: string;
  overviewDescription: string;
  overviewPointsLines: string;
  overviewImage: string;
  pillarsTitle: string;
  pillar1Icon: string;
  pillar1Title: string;
  pillar1Description: string;
  pillar1Project: string;
  pillar2Icon: string;
  pillar2Title: string;
  pillar2Description: string;
  pillar2Project: string;
  pillar3Icon: string;
  pillar3Title: string;
  pillar3Description: string;
  pillar3Project: string;
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  metric3Value: string;
  metric3Label: string;
  metric4Value: string;
  metric4Label: string;
  simulationTitle: string;
  simulationDescription: string;
  accuracyLabel: string;
  accuracyValue: string;
  velocityLabel: string;
  velocityValue: string;
  simulationImage: string;
};

function toResearchHubDefaultValues(data: Record<string, unknown>): ResearchHubFormValues {
  const primary = (data.heroPrimaryAction as Record<string, unknown>) ?? {};
  const secondary = (data.heroSecondaryAction as Record<string, unknown>) ?? {};
  const pillars = Array.isArray(data.pillars) ? (data.pillars as Record<string, unknown>[]) : [];
  const metrics = Array.isArray(data.metrics) ? (data.metrics as Record<string, unknown>[]) : [];
  const pillar1 = pillars[0] ?? {};
  const pillar2 = pillars[1] ?? {};
  const pillar3 = pillars[2] ?? {};
  const metric1 = metrics[0] ?? {};
  const metric2 = metrics[1] ?? {};
  const metric3 = metrics[2] ?? {};
  const metric4 = metrics[3] ?? {};
  return {
    heroBadge: (data.heroBadge as string) ?? "",
    heroTitleLines: Array.isArray(data.heroTitleLines) ? (data.heroTitleLines as string[]).join("\n") : "",
    heroDescription: (data.heroDescription as string) ?? "",
    heroPrimaryActionLabel: (primary.label as string) ?? "",
    heroPrimaryActionHref: (primary.href as string) ?? "",
    heroSecondaryActionLabel: (secondary.label as string) ?? "",
    heroSecondaryActionHref: (secondary.href as string) ?? "",
    heroImage: (data.heroImage as string) ?? "",
    overviewTitle: (data.overviewTitle as string) ?? "",
    overviewDescription: (data.overviewDescription as string) ?? "",
    overviewPointsLines: Array.isArray(data.overviewPoints) ? (data.overviewPoints as string[]).join("\n") : "",
    overviewImage: (data.overviewImage as string) ?? "",
    pillarsTitle: (data.pillarsTitle as string) ?? "",
    pillar1Icon: (pillar1.icon as string) ?? "",
    pillar1Title: (pillar1.title as string) ?? "",
    pillar1Description: (pillar1.description as string) ?? "",
    pillar1Project: (pillar1.project as string) ?? "",
    pillar2Icon: (pillar2.icon as string) ?? "",
    pillar2Title: (pillar2.title as string) ?? "",
    pillar2Description: (pillar2.description as string) ?? "",
    pillar2Project: (pillar2.project as string) ?? "",
    pillar3Icon: (pillar3.icon as string) ?? "",
    pillar3Title: (pillar3.title as string) ?? "",
    pillar3Description: (pillar3.description as string) ?? "",
    pillar3Project: (pillar3.project as string) ?? "",
    metric1Value: (metric1.value as string) ?? "",
    metric1Label: (metric1.label as string) ?? "",
    metric2Value: (metric2.value as string) ?? "",
    metric2Label: (metric2.label as string) ?? "",
    metric3Value: (metric3.value as string) ?? "",
    metric3Label: (metric3.label as string) ?? "",
    metric4Value: (metric4.value as string) ?? "",
    metric4Label: (metric4.label as string) ?? "",
    simulationTitle: (data.simulationTitle as string) ?? "",
    simulationDescription: (data.simulationDescription as string) ?? "",
    accuracyLabel: (data.accuracyLabel as string) ?? "",
    accuracyValue: (data.accuracyValue as string) ?? "",
    velocityLabel: (data.velocityLabel as string) ?? "",
    velocityValue: (data.velocityValue as string) ?? "",
    simulationImage: (data.simulationImage as string) ?? "",
  };
}

export function ResearchHubSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo(() => toResearchHubDefaultValues(section.data), [section.data]);
  const { register, control, setValue, handleSubmit, formState: { isSubmitting } } =
    useForm<ResearchHubFormValues>({ defaultValues });
  const heroImage = useWatch({ control, name: "heroImage" });
  const overviewImage = useWatch({ control, name: "overviewImage" });
  const simulationImage = useWatch({ control, name: "simulationImage" });

  function handleValid(values: ResearchHubFormValues) {
    onSave({
      heroBadge: values.heroBadge,
      heroTitleLines: values.heroTitleLines.split("\n").map((x) => x.trim()).filter(Boolean),
      heroDescription: values.heroDescription,
      heroPrimaryAction: { label: values.heroPrimaryActionLabel, href: values.heroPrimaryActionHref },
      heroSecondaryAction: { label: values.heroSecondaryActionLabel, href: values.heroSecondaryActionHref },
      heroImage: values.heroImage,
      overviewTitle: values.overviewTitle,
      overviewDescription: values.overviewDescription,
      overviewPoints: values.overviewPointsLines.split("\n").map((x) => x.trim()).filter(Boolean),
      overviewImage: values.overviewImage,
      pillarsTitle: values.pillarsTitle,
      pillars: [
        {
          icon: values.pillar1Icon,
          title: values.pillar1Title,
          description: values.pillar1Description,
          project: values.pillar1Project,
        },
        {
          icon: values.pillar2Icon,
          title: values.pillar2Title,
          description: values.pillar2Description,
          project: values.pillar2Project,
        },
        {
          icon: values.pillar3Icon,
          title: values.pillar3Title,
          description: values.pillar3Description,
          project: values.pillar3Project,
        },
      ],
      metrics: [
        { value: values.metric1Value, label: values.metric1Label },
        { value: values.metric2Value, label: values.metric2Label },
        { value: values.metric3Value, label: values.metric3Label },
        { value: values.metric4Value, label: values.metric4Label },
      ],
      simulationTitle: values.simulationTitle,
      simulationDescription: values.simulationDescription,
      accuracyLabel: values.accuracyLabel,
      accuracyValue: values.accuracyValue,
      velocityLabel: values.velocityLabel,
      velocityValue: values.velocityValue,
      simulationImage: values.simulationImage,
    });
  }

  return (
    <SectionForm className="admin-form admin-section-form" onSubmit={handleSubmit(handleValid)}>
      <SectionHeading section={section} />
      <label>Hero Badge<input {...register("heroBadge")} /></label>
      <label>Hero Title lines<textarea rows={3} {...register("heroTitleLines")} /></label>
      <label>Hero Description<textarea rows={3} {...register("heroDescription")} /></label>
      <label>Hero Primary Label<input {...register("heroPrimaryActionLabel")} /></label>
      <label>Hero Primary Href<input {...register("heroPrimaryActionHref")} /></label>
      <label>Hero Secondary Label<input {...register("heroSecondaryActionLabel")} /></label>
      <label>Hero Secondary Href<input {...register("heroSecondaryActionHref")} /></label>
      <input type="hidden" {...register("heroImage")} />
      <ImageUploadField label="Hero image URL" value={heroImage} onChange={(value) => setValue("heroImage", value)} folder={`sections/${section.type}`} />

      <label>Overview Title<input {...register("overviewTitle")} /></label>
      <label>Overview Description<textarea rows={3} {...register("overviewDescription")} /></label>
      <label>Overview Points (one per line)<textarea rows={4} {...register("overviewPointsLines")} /></label>
      <input type="hidden" {...register("overviewImage")} />
      <ImageUploadField label="Overview image URL" value={overviewImage} onChange={(value) => setValue("overviewImage", value)} folder={`sections/${section.type}`} />

      <label>Pillars Title<input {...register("pillarsTitle")} /></label>
      <div className="admin-section-group">
        <h4>Core Research Pillars</h4>
        <div className="admin-section-card">
          <h5>Pillar 1</h5>
          <label>Icon<input {...register("pillar1Icon")} placeholder="innovation" /></label>
          <label>Title<input {...register("pillar1Title")} /></label>
          <label>Description<textarea rows={3} {...register("pillar1Description")} /></label>
          <label>Project label<input {...register("pillar1Project")} /></label>
        </div>
        <div className="admin-section-card">
          <h5>Pillar 2</h5>
          <label>Icon<input {...register("pillar2Icon")} placeholder="vision" /></label>
          <label>Title<input {...register("pillar2Title")} /></label>
          <label>Description<textarea rows={3} {...register("pillar2Description")} /></label>
          <label>Project label<input {...register("pillar2Project")} /></label>
        </div>
        <div className="admin-section-card">
          <h5>Pillar 3</h5>
          <label>Icon<input {...register("pillar3Icon")} placeholder="compliance" /></label>
          <label>Title<input {...register("pillar3Title")} /></label>
          <label>Description<textarea rows={3} {...register("pillar3Description")} /></label>
          <label>Project label<input {...register("pillar3Project")} /></label>
        </div>
      </div>

      <div className="admin-section-group">
        <h4>Metrics strip</h4>
        <div className="admin-section-card">
          <h5>Metric 1</h5>
          <label>Value<input {...register("metric1Value")} placeholder="124+" /></label>
          <label>Label<input {...register("metric1Label")} placeholder="WHITE PAPERS" /></label>
        </div>
        <div className="admin-section-card">
          <h5>Metric 2</h5>
          <label>Value<input {...register("metric2Value")} placeholder="42" /></label>
          <label>Label<input {...register("metric2Label")} placeholder="PATENTS FILED" /></label>
        </div>
        <div className="admin-section-card">
          <h5>Metric 3</h5>
          <label>Value<input {...register("metric3Value")} placeholder="15" /></label>
          <label>Label<input {...register("metric3Label")} placeholder="GLOBAL LABS" /></label>
        </div>
        <div className="admin-section-card">
          <h5>Metric 4</h5>
          <label>Value<input {...register("metric4Value")} placeholder="$12M" /></label>
          <label>Label<input {...register("metric4Label")} placeholder="GRANT FUNDING" /></label>
        </div>
      </div>

      <label>Simulation Title<input {...register("simulationTitle")} /></label>
      <label>Simulation Description<textarea rows={3} {...register("simulationDescription")} /></label>
      <label>Accuracy Label<input {...register("accuracyLabel")} /></label>
      <label>Accuracy Value<input {...register("accuracyValue")} /></label>
      <label>Velocity Label<input {...register("velocityLabel")} /></label>
      <label>Velocity Value<input {...register("velocityValue")} /></label>
      <input type="hidden" {...register("simulationImage")} />
      <ImageUploadField label="Simulation image URL" value={simulationImage} onChange={(value) => setValue("simulationImage", value)} folder={`sections/${section.type}`} />

      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}






