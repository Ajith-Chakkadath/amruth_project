"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type FormHTMLAttributes,
  type RefObject,
} from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import CharacterCount from "@/components/admin/CharacterCount";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ProjectsIntegrityIconPicker from "@/components/admin/ProjectsIntegrityIconPicker";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import IconPicker, { HOME_SERVICE_CARD_ICON_OPTIONS } from "./IconPicker";
import {
  introLimits,
  servicesLimits,
  servicesGridLimits,
  capabilityCardsLimits,
  homeAboutLimits,
  trustedByLimits,
  whyChooseLimits,
  productCategoriesLimits,
  qualityGridLimits,
  ctaSectionLimits,
} from "@/lib/seeded-lengths";

type SectionRow = {
  id: string;
  type: string;
  order: number;
  data: Record<string, unknown>;
};

type SectionFormProps = {
  section: SectionRow;
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

function SectionHeading({ section }: { section: SectionRow }) {
  return (
    <h3>
      {section.type}{" "}
      <span className="admin-muted" style={{ fontWeight: 400 }}>
        (order {section.order}, id {section.id})
      </span>
    </h3>
  );
}

function FieldHint({ children }: { children: string }) {
  return <p className="admin-field-hint">{children}</p>;
}

function getFieldHintFromLabel(labelText: string) {
  const key = labelText.toLowerCase().replace(/\s+/g, " ").trim();
  if (!key) return null;

  if (key.includes("eyebrow"))
    return "Short intro text shown above the main heading.";
  if (key.includes("badge")) return "A compact tag line shown above the title.";
  if (key.includes("title lines") || key.includes("heading lines")) {
    return "Add one line per row. Each line renders as a separate heading line.";
  }
  if (key.includes("title")) return "Main title text shown for this block.";
  if (key.includes("description lines"))
    return "Use one line per row for multiple description points.";
  if (key.includes("description"))
    return "Write a concise supporting paragraph for this section.";
  if (
    key.includes("subheading") ||
    key.includes("subtitle") ||
    key.includes("subtext")
  ) {
    return "Supporting text shown under the main heading.";
  }
  if (
    key.includes("highlights") ||
    key.includes("points") ||
    key.includes("features")
  ) {
    return "Add one item per line for a clean bullet-style layout.";
  }
  if (key.includes("filter"))
    return "Add one filter label per line (include an All option if needed).";
  if (key.includes("category"))
    return "Use a category that matches one of your filter labels.";
  if (key.includes("stat"))
    return "Short metric text, like 120+ clients or 15 years.";
  if (key.includes("icon"))
    return "Choose an icon that best matches this content item.";
  if (key.includes("caption"))
    return "Small text shown near or under the image.";
  if (
    key.includes("action label") ||
    key.includes("cta label") ||
    key === "label"
  ) {
    return "Button text users will see and click.";
  }
  if (key.includes("href") || key.includes("url")) {
    return "Use a valid route like /contact or a full URL like https://example.com.";
  }
  if (key.includes("image"))
    return "Upload or paste a clear image URL for this section.";
  if (key.includes("form title"))
    return "Heading shown above the contact form.";
  if (key.includes("form description"))
    return "Short helper text shown before form fields.";
  if (key.includes("submit label")) return "Text shown on the submit button.";
  if (key.includes("office"))
    return "Office details shown in the contact information block.";
  if (key.includes("map"))
    return "Map image or label shown near the location details.";
  if (key.includes("quote")) return "Quote content shown as testimonial text.";

  return "Enter a clear value that matches this field's purpose.";
}

function useAutoFieldHints(formRef: RefObject<HTMLFormElement | null>) {
  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl) return;

    const applyHints = () => {
      const labels = formEl.querySelectorAll("label");
      labels.forEach((label) => {
        if (label.querySelector(".admin-field-hint")) return;
        if (!label.querySelector("input, textarea, select, .admin-icon-picker"))
          return;

        const ownText = Array.from(label.childNodes)
          .filter((node) => node.nodeType === Node.TEXT_NODE)
          .map((node) => node.textContent ?? "")
          .join(" ")
          .trim();
        const normalizedLabel = (ownText || label.textContent || "")
          .replace(/\s+/g, " ")
          .trim();
        const hintText = getFieldHintFromLabel(normalizedLabel);
        if (!hintText) return;

        const hint = document.createElement("p");
        hint.className = "admin-field-hint";
        hint.dataset.autoHint = "true";
        hint.textContent = hintText;

        const error = label.querySelector(".admin-field-error");
        if (error) {
          label.insertBefore(hint, error);
          return;
        }
        label.appendChild(hint);
      });
    };

    applyHints();
    const observer = new MutationObserver(() => applyHints());
    observer.observe(formEl, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [formRef]);
}

function SectionForm(props: FormHTMLAttributes<HTMLFormElement>) {
  const formRef = useRef<HTMLFormElement>(null);
  useAutoFieldHints(formRef);
  return <form ref={formRef} {...props} />;
}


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

type ServicesLicensingFormValues = {
  eyebrow: string;
  titleLines: string;
  description: string;
  reliabilityTitle: string;
  reliabilityDescription: string;
  card1Title: string;
  card1Description: string;
  card1LinkLabel: string;
  card1LinkHref: string;
  card1Icon: string;
  card2Title: string;
  card2Description: string;
  card2LinkLabel: string;
  card2LinkHref: string;
  card2Icon: string;
  licenseRows: string;
  complianceNotice: string;
};

function toServicesLicensingDefaultValues(data: Record<string, unknown>): ServicesLicensingFormValues {
  const title = Array.isArray(data.title) ? (data.title as string[]).join("\n") : "";
  const cards = Array.isArray(data.cards) ? (data.cards as Record<string, unknown>[]) : [];
  const card1 = cards[0] ?? {};
  const card2 = cards[1] ?? {};
  const licenses = Array.isArray(data.licenses) ? (data.licenses as Record<string, unknown>[]) : [];
  return {
    eyebrow: (data.eyebrow as string) ?? "",
    titleLines: title,
    description: (data.description as string) ?? "",
    reliabilityTitle: (data.reliabilityTitle as string) ?? "",
    reliabilityDescription: (data.reliabilityDescription as string) ?? "",
    card1Title: (card1.title as string) ?? "",
    card1Description: (card1.description as string) ?? "",
    card1LinkLabel: (card1.linkLabel as string) ?? "",
    card1LinkHref: (card1.linkHref as string) ?? "",
    card1Icon: (card1.icon as string) ?? "",
    card2Title: (card2.title as string) ?? "",
    card2Description: (card2.description as string) ?? "",
    card2LinkLabel: (card2.linkLabel as string) ?? "",
    card2LinkHref: (card2.linkHref as string) ?? "",
    card2Icon: (card2.icon as string) ?? "",
    licenseRows: licenses
      .map((row) =>
        [
          row.licenseNumber ?? "",
          row.authority ?? "",
          row.legalType ?? "",
          row.location ?? "",
          row.status ?? "LICENSED",
        ].join(" | "),
      )
      .join("\n"),
    complianceNotice: (data.complianceNotice as string) ?? "",
  };
}

export function ServicesLicensingSectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<ServicesLicensingFormValues>({
    defaultValues: useMemo(() => toServicesLicensingDefaultValues(section.data), [section.data]),
  });

  function handleValid(values: ServicesLicensingFormValues) {
    const licenses = values.licenseRows
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [licenseNumber = "", authority = "", legalType = "", location = "", status = "LICENSED"] = line
          .split("|")
          .map((part) => part.trim());
        return { licenseNumber, authority, legalType, location, status };
      });

    onSave({
      eyebrow: values.eyebrow.trim(),
      title: values.titleLines.split("\n").map((x) => x.trim()).filter(Boolean),
      description: values.description.trim(),
      reliabilityTitle: values.reliabilityTitle.trim(),
      reliabilityDescription: values.reliabilityDescription.trim(),
      cards: [
        {
          title: values.card1Title.trim(),
          description: values.card1Description.trim(),
          linkLabel: values.card1LinkLabel.trim(),
          linkHref: values.card1LinkHref.trim(),
          icon: values.card1Icon.trim(),
        },
        {
          title: values.card2Title.trim(),
          description: values.card2Description.trim(),
          linkLabel: values.card2LinkLabel.trim(),
          linkHref: values.card2LinkHref.trim(),
          icon: values.card2Icon.trim(),
        },
      ],
      licenses,
      complianceNotice: values.complianceNotice.trim(),
    });
  }

  return (
    <SectionForm className="admin-form admin-section-form" onSubmit={handleSubmit(handleValid)}>
      <SectionHeading section={section} />
      <label>Eyebrow<input {...register("eyebrow")} /></label>
      <label>Title lines (one per line)<textarea rows={3} {...register("titleLines")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Reliability title<input {...register("reliabilityTitle")} /></label>
      <label>Reliability description<textarea rows={3} {...register("reliabilityDescription")} /></label>
      <div className="admin-section-group">
        <h4>Card 1</h4>
        <label>Title<input {...register("card1Title")} /></label>
        <label>Description<textarea rows={3} {...register("card1Description")} /></label>
        <label>Link label<input {...register("card1LinkLabel")} /></label>
        <label>Link href<input {...register("card1LinkHref")} /></label>
        <label>Icon<input {...register("card1Icon")} /></label>
      </div>
      <div className="admin-section-group">
        <h4>Card 2</h4>
        <label>Title<input {...register("card2Title")} /></label>
        <label>Description<textarea rows={3} {...register("card2Description")} /></label>
        <label>Link label<input {...register("card2LinkLabel")} /></label>
        <label>Link href<input {...register("card2LinkHref")} /></label>
        <label>Icon<input {...register("card2Icon")} /></label>
      </div>
      <label>
        License rows (one per line)
        <textarea rows={5} {...register("licenseRows")} />
      </label>
      <FieldHint>Format: license number | authority | legal type | location | status</FieldHint>
      <label>Compliance notice<textarea rows={4} {...register("complianceNotice")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

type AboutMissionFormValues = {
  label: string;
  headlineLead: string;
  headlineBold: string;
  description: string;
  pillar1Title: string;
  pillar1Description: string;
  pillar2Title: string;
  pillar2Description: string;
};

function toAboutMissionDefaults(data: Record<string, unknown>): AboutMissionFormValues {
  const pillars = Array.isArray(data.pillars) ? (data.pillars as Record<string, unknown>[]) : [];
  const p1 = pillars[0] ?? {};
  const p2 = pillars[1] ?? {};
  return {
    label: (data.label as string) ?? "",
    headlineLead: (data.headlineLead as string) ?? "",
    headlineBold: (data.headlineBold as string) ?? "",
    description: (data.description as string) ?? "",
    pillar1Title: (p1.title as string) ?? "",
    pillar1Description: (p1.description as string) ?? "",
    pillar2Title: (p2.title as string) ?? "",
    pillar2Description: (p2.description as string) ?? "",
  };
}

export function AboutMissionSectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AboutMissionFormValues>({
    defaultValues: useMemo(() => toAboutMissionDefaults(section.data), [section.data]),
  });
  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((v) =>
        onSave({
          label: v.label.trim(),
          headlineLead: v.headlineLead.trim(),
          headlineBold: v.headlineBold.trim(),
          description: v.description.trim(),
          pillars: [
            { title: v.pillar1Title.trim(), description: v.pillar1Description.trim() },
            { title: v.pillar2Title.trim(), description: v.pillar2Description.trim() },
          ],
        }))}
    >
      <SectionHeading section={section} />
      <label>Label<input {...register("label")} /></label>
      <label>Headline lead<textarea rows={2} {...register("headlineLead")} /></label>
      <label>Headline bold<textarea rows={2} {...register("headlineBold")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Pillar 1 title<input {...register("pillar1Title")} /></label>
      <label>Pillar 1 description<textarea rows={2} {...register("pillar1Description")} /></label>
      <label>Pillar 2 title<input {...register("pillar2Title")} /></label>
      <label>Pillar 2 description<textarea rows={2} {...register("pillar2Description")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

type AboutLeadershipMemberFormValue = {
  name: string;
  role: string;
  bio: string;
  image: string;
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
        }))
        : [{ name: "", role: "", bio: "", image: "" }],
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

type AboutRegulatoryFormValues = {
  badge: string;
  title: string;
  description: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  cardTitle: string;
  cardItems: string;
};

function toAboutRegulatoryDefaults(data: Record<string, unknown>): AboutRegulatoryFormValues {
  const stats = Array.isArray(data.stats) ? (data.stats as Record<string, unknown>[]) : [];
  const s1 = stats[0] ?? {};
  const s2 = stats[1] ?? {};
  return {
    badge: (data.badge as string) ?? "",
    title: (data.title as string) ?? "",
    description: (data.description as string) ?? "",
    stat1Value: (s1.value as string) ?? "",
    stat1Label: (s1.label as string) ?? "",
    stat2Value: (s2.value as string) ?? "",
    stat2Label: (s2.label as string) ?? "",
    cardTitle: (data.cardTitle as string) ?? "",
    cardItems: Array.isArray(data.cardItems) ? (data.cardItems as string[]).join("\n") : "",
  };
}

export function AboutRegulatorySectionForm(props: SectionFormProps) {
  const { section, onSave, previewHref, saveMessage, saveMessageTone } = props;
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AboutRegulatoryFormValues>({
    defaultValues: useMemo(() => toAboutRegulatoryDefaults(section.data), [section.data]),
  });
  return (
    <SectionForm
      className="admin-form admin-section-form"
      onSubmit={handleSubmit((v) =>
        onSave({
          badge: v.badge.trim(),
          title: v.title.trim(),
          description: v.description.trim(),
          stats: [
            { value: v.stat1Value.trim(), label: v.stat1Label.trim() },
            { value: v.stat2Value.trim(), label: v.stat2Label.trim() },
          ],
          cardTitle: v.cardTitle.trim(),
          cardItems: v.cardItems.split("\n").map((x) => x.trim()).filter(Boolean),
        }))}
    >
      <SectionHeading section={section} />
      <label>Badge<input {...register("badge")} /></label>
      <label>Title<input {...register("title")} /></label>
      <label>Description<textarea rows={3} {...register("description")} /></label>
      <label>Stat 1 value<input {...register("stat1Value")} /></label>
      <label>Stat 1 label<input {...register("stat1Label")} /></label>
      <label>Stat 2 value<input {...register("stat2Value")} /></label>
      <label>Stat 2 label<input {...register("stat2Label")} /></label>
      <label>Card title<input {...register("cardTitle")} /></label>
      <label>Card items (one per line)<textarea rows={4} {...register("cardItems")} /></label>
      <SectionSaveFooter isSubmitting={isSubmitting} message={saveMessage} messageTone={saveMessageTone} previewHref={previewHref} />
    </SectionForm>
  );
}

