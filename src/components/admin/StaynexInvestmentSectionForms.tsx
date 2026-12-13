"use client";

import { useMemo } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import {
  theaInvestmentAdvisoryDefaults,
  theaInvestmentMarketInsightsDefaults,
  theaInvestmentRoiOpportunitiesDefaults,
  theaInvestmentStrategiesDefaults,
} from "@/data/staynex-investment-sections";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

export function InvestmentAdvisorySectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const defaultValues = useMemo(
    () => ({
      eyebrow: (section.data.eyebrow as string) ?? theaInvestmentAdvisoryDefaults.eyebrow,
      title: (section.data.title as string) ?? theaInvestmentAdvisoryDefaults.title,
      description:
        (section.data.description as string) ?? theaInvestmentAdvisoryDefaults.description,
      ctaLabel: (section.data.ctaLabel as string) ?? theaInvestmentAdvisoryDefaults.ctaLabel,
      ctaHref: (section.data.ctaHref as string) ?? theaInvestmentAdvisoryDefaults.ctaHref,
      image: (section.data.image as string) ?? theaInvestmentAdvisoryDefaults.image,
      stats:
        ((section.data.stats as typeof theaInvestmentAdvisoryDefaults.stats) ?? []).length > 0
          ? (section.data.stats as typeof theaInvestmentAdvisoryDefaults.stats)
          : theaInvestmentAdvisoryDefaults.stats,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, reset, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "stats" });
  const image = watch("image");

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit(onSave)}>
      <div className="admin-section-group">
        <h2>Investment Advisory</h2>
        <p className="admin-muted">Hero image, copy, CTA, and KPI stat cards.</p>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>
          Reset form to saved content
        </button>
      </div>
      <div className="admin-section-group">
        <label>Eyebrow<input {...register("eyebrow", { required: true })} /></label>
        <label>Title<input {...register("title", { required: true })} /></label>
        <label>Description<textarea rows={3} {...register("description", { required: true })} /></label>
        <label>CTA label<input {...register("ctaLabel", { required: true })} /></label>
        <label>CTA link<input {...register("ctaHref", { required: true })} /></label>
        <input type="hidden" {...register("image")} />
        <ImageUploadField label="Hero image" value={image ?? ""} onChange={(v) => setValue("image", v, { shouldDirty: true })} folder={`sections/${section.type}`} />
      </div>
      <div className="admin-section-group">
        <h3>Stat cards</h3>
        {fields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>Label<input {...register(`stats.${index}.label` as const, { required: true })} /></label>
            <label>Value<input {...register(`stats.${index}.value` as const, { required: true })} /></label>
            <label>Trend text<input {...register(`stats.${index}.trend` as const, { required: true })} /></label>
            <label>Icon
              <select {...register(`stats.${index}.trendIcon` as const)}>
                <option value="up">Up trend</option>
                <option value="globe">Globe</option>
              </select>
            </label>
            {fields.length > 1 ? (
              <button type="button" className="admin-button-secondary" onClick={() => remove(index)}>Remove stat</button>
            ) : null}
          </div>
        ))}
        <button type="button" className="admin-button-secondary" onClick={() => append({ label: "", value: "", trend: "", trendIcon: "up" })}>Add stat</button>
      </div>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}

export function InvestmentMarketInsightsSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaInvestmentMarketInsightsDefaults.title,
      description: (section.data.description as string) ?? theaInvestmentMarketInsightsDefaults.description,
      cards:
        ((section.data.cards as typeof theaInvestmentMarketInsightsDefaults.cards) ?? []).length > 0
          ? (section.data.cards as typeof theaInvestmentMarketInsightsDefaults.cards)
          : theaInvestmentMarketInsightsDefaults.cards,
    }),
    [section.data],
  );

  const { register, control, handleSubmit, reset, formState: { isSubmitting } } = useForm({ defaultValues });
  const { fields: cardFields } = useFieldArray({ control, name: "cards" });

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit(onSave)}>
      <div className="admin-section-group">
        <h2>Market Insights</h2>
        <p className="admin-muted">Two chart cards with badges and data points.</p>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>Reset form</button>
      </div>
      <div className="admin-section-group">
        <label>Section title<input {...register("title", { required: true })} /></label>
        <label>Section description<textarea rows={2} {...register("description", { required: true })} /></label>
      </div>
      {cardFields.map((field, cardIndex) => (
        <div key={field.id} className="admin-section-group">
          <h3>Card {cardIndex + 1}</h3>
          <label>Card title<input {...register(`cards.${cardIndex}.title` as const, { required: true })} /></label>
          <label>Badge<input {...register(`cards.${cardIndex}.badge` as const, { required: true })} /></label>
          <label>Badge style
            <select {...register(`cards.${cardIndex}.badgeVariant` as const)}>
              <option value="positive">Green (Strong Buy)</option>
              <option value="neutral">Gray (Active Growth)</option>
            </select>
          </label>
          <label>Main value<input {...register(`cards.${cardIndex}.mainValue` as const, { required: true })} /></label>
          <label>Chart type
            <select {...register(`cards.${cardIndex}.chartType` as const)}>
              <option value="line">Line chart</option>
              <option value="bar">Bar chart</option>
            </select>
          </label>
          {[0, 1, 2, 3, 4].map((pointIndex) => (
            <div key={pointIndex} className="admin-section-card">
              <h4>Point {pointIndex + 1}</h4>
              <label>Label<input {...register(`cards.${cardIndex}.points.${pointIndex}.label` as const)} /></label>
              <label>Value<input type="number" {...register(`cards.${cardIndex}.points.${pointIndex}.value` as const, { valueAsNumber: true })} /></label>
            </div>
          ))}
        </div>
      ))}
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}

export function InvestmentRoiOpportunitiesSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaInvestmentRoiOpportunitiesDefaults.title,
      description: (section.data.description as string) ?? theaInvestmentRoiOpportunitiesDefaults.description,
      items:
        ((section.data.items as typeof theaInvestmentRoiOpportunitiesDefaults.items) ?? []).length > 0
          ? (section.data.items as typeof theaInvestmentRoiOpportunitiesDefaults.items)
          : theaInvestmentRoiOpportunitiesDefaults.items,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, reset, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = watch("items");

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit(onSave)}>
      <div className="admin-section-group">
        <h2>ROI Opportunities</h2>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>Reset form</button>
      </div>
      <label>Title<input {...register("title", { required: true })} /></label>
      <label>Description<textarea rows={2} {...register("description", { required: true })} /></label>
      {fields.map((field, index) => (
        <div key={field.id} className="admin-section-card">
          <h4>Opportunity {index + 1}</h4>
          <label>Category<input {...register(`items.${index}.category` as const, { required: true })} /></label>
          <label>Title<input {...register(`items.${index}.title` as const, { required: true })} /></label>
          <label>Yield label<input {...register(`items.${index}.yieldLabel` as const, { required: true })} /></label>
          <label>Link<input {...register(`items.${index}.href` as const)} /></label>
          <input type="hidden" {...register(`items.${index}.image` as const)} />
          <ImageUploadField label="Image" value={items?.[index]?.image ?? ""} onChange={(v) => setValue(`items.${index}.image`, v, { shouldDirty: true })} folder={`sections/${section.type}`} />
          <button type="button" className="admin-button-secondary" onClick={() => remove(index)}>Remove</button>
        </div>
      ))}
      <button type="button" className="admin-button-secondary" onClick={() => append({ category: "", title: "", yieldLabel: "", image: "", href: "/contact" })}>Add opportunity</button>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}

export function InvestmentStrategiesSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const defaultValues = useMemo(
    () => ({
      title: (section.data.title as string) ?? theaInvestmentStrategiesDefaults.title,
      items:
        ((section.data.items as typeof theaInvestmentStrategiesDefaults.items) ?? []).length > 0
          ? (section.data.items as typeof theaInvestmentStrategiesDefaults.items)
          : theaInvestmentStrategiesDefaults.items,
      ctaAvatars:
        (section.data.ctaAvatars as string[]) ?? theaInvestmentStrategiesDefaults.ctaAvatars,
      ctaText: (section.data.ctaText as string) ?? theaInvestmentStrategiesDefaults.ctaText,
      ctaButtonLabel:
        (section.data.ctaButtonLabel as string) ?? theaInvestmentStrategiesDefaults.ctaButtonLabel,
      ctaButtonHref:
        (section.data.ctaButtonHref as string) ?? theaInvestmentStrategiesDefaults.ctaButtonHref,
    }),
    [section.data],
  );

  const { register, control, setValue, watch, handleSubmit, reset, formState: { isSubmitting } } =
    useForm({ defaultValues });
  const { fields } = useFieldArray({ control, name: "items" });
  const ctaAvatars = watch("ctaAvatars") ?? [];

  return (
    <form className="admin-form admin-section-form" onSubmit={handleSubmit(onSave)}>
      <div className="admin-section-group">
        <h2>Investment Strategies</h2>
        <button type="button" className="admin-button-secondary" onClick={() => reset(defaultValues)}>Reset form</button>
      </div>
      <label>Section title<input {...register("title", { required: true })} /></label>
      {fields.map((field, index) => (
        <div key={field.id} className="admin-section-card">
          <h4>Strategy {index + 1}</h4>
          <label>Icon
            <select {...register(`items.${index}.icon` as const)}>
              <option value="shield">Shield</option>
              <option value="growth">Growth</option>
              <option value="rocket">Rocket</option>
            </select>
          </label>
          <label>Title<input {...register(`items.${index}.title` as const, { required: true })} /></label>
          <label>Description<textarea rows={3} {...register(`items.${index}.description` as const, { required: true })} /></label>
        </div>
      ))}
      <div className="admin-section-group">
        <h3>Bottom CTA bar</h3>
        <label>CTA text<input {...register("ctaText", { required: true })} /></label>
        <label>Button label<input {...register("ctaButtonLabel", { required: true })} /></label>
        <label>Button link<input {...register("ctaButtonHref", { required: true })} /></label>
        {[0, 1, 2].map((avatarIndex) => (
          <div key={avatarIndex}>
            <input type="hidden" {...register(`ctaAvatars.${avatarIndex}` as const)} />
            <ImageUploadField
              label={`Avatar ${avatarIndex + 1}`}
              value={ctaAvatars[avatarIndex] ?? ""}
              onChange={(v) => setValue(`ctaAvatars.${avatarIndex}`, v, { shouldDirty: true })}
              folder={`sections/${section.type}`}
            />
          </div>
        ))}
      </div>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </form>
  );
}
