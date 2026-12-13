"use client";

import { useState } from "react";
import { renderSectionEditor, type SectionEditorProps } from "@/components/admin/PageSectionEditorCases";

function normalizeSectionType(value: string) {
  const trimmed = String(value).trim();
  if (trimmed === "aboutIntro") return "aboutOverview";
  if (trimmed === "industrieshero") return "industriesHero";
  if (trimmed === "industriesgrid") return "industriesGrid";
  if (trimmed === "industriescta") return "industriesCta";
  if (trimmed === "servicesgrid") return "servicesGrid";
  if (trimmed === "servicesaccordion") return "servicesAccordion";
  if (trimmed === "servicescta") return "servicesCTA";
  if (trimmed === "serviceslicensing") return "servicesLicensing";
  if (trimmed === "projectshero") return "projectsHero";
  if (trimmed === "projectsgrid") return "projectsGrid";
  if (trimmed === "projectsintegrity") return "projectsIntegrity";
  if (trimmed === "projectspartners") return "projectsPartners";
  return trimmed;
}


export default function SectionEditor(props: SectionEditorProps) {
  const rendered = renderSectionEditor(normalizeSectionType(props.section.type), props);
  return rendered ?? <JsonSectionEditor {...props} />;
}

function JsonSectionEditor({ section, onSave, previewHref, saveMessage, saveMessageTone }: SectionEditorProps) {
  const [text, setText] = useState(JSON.stringify(section.data, null, 2));

  return (
    <div style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}>
      <h3>
        {section.type}{" "}
        <span className="admin-muted" style={{ fontWeight: 400 }}>
          (order {section.order}, id {section.id})
        </span>
      </h3>
      <label>
        Section data (JSON)
        <textarea rows={10} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div style={{ display: "grid", gap: 12 }}>
        <button
          type="button"
          onClick={() => {
            try {
              onSave(JSON.parse(text));
            } catch {
              // Unknown section types keep a JSON fallback editor.
            }
          }}
        >
          Save section
        </button>
        <div style={{ display: "grid", gap: 8 }}>
          <a href={previewHref} target="_blank" rel="noreferrer" className="admin-button-secondary">
            Preview draft
          </a>
          {saveMessage ? (
            <p className={saveMessageTone === "error" ? "contact-form__err" : "contact-form__ok"} style={{ margin: 0 }}>
              {saveMessage}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
