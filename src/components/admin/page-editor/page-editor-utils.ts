import { RENDERED_SECTION_TYPES, type SectionType } from "@/types/section";

function normalizeSlugForPath(value: string | undefined | null) {
  return String(value ?? "")
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
}

function slugPathSegment(value: string | undefined | null) {
  return encodeURIComponent(normalizeSlugForPath(value));
}

function idPathSegment(value: string | undefined | null) {
  return encodeURIComponent(String(value ?? "").trim());
}

function normalizeSectionType(value: string) {
  const trimmed = String(value).trim();
  if (trimmed === "aboutIntro") return "aboutOverview";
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

function toAllowedSectionType(value: string): SectionType | null {
  const normalized = normalizeSectionType(value);
  return RENDERED_SECTION_TYPES.includes(normalized as (typeof RENDERED_SECTION_TYPES)[number])
    ? (normalized as SectionType)
    : null;
}

export {
  idPathSegment,
  normalizeSectionType,
  normalizeSlugForPath,
  parseJsonResponse,
  slugPathSegment,
  toAllowedSectionType,
};

async function parseJsonResponse(res: Response) {
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) return res.json();
  const text = await res.text();
  return { error: { message: `HTTP ${res.status}: ${text.slice(0, 140) || "Non-JSON response"}` } };
}
