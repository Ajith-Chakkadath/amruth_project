import { parseJsonResponse, idPathSegment, slugPathSegment } from "./page-editor-utils";

async function requestJson(url: string, init?: RequestInit) {
  const response = await fetch(url, init);
  const json = await parseJsonResponse(response);
  return { response, json };
}

export function loadPage(slug: string) {
  return requestJson(`/api/v1/admin/pages/${slugPathSegment(slug)}`);
}

export function savePageMeta(slug: string, body: Record<string, unknown>) {
  return requestJson(`/api/v1/admin/pages/${slugPathSegment(slug)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function saveSection(
  slug: string,
  sectionId: string,
  body: Record<string, unknown>,
) {
  return requestJson(
    `/api/v1/admin/pages/${slugPathSegment(slug)}/sections/${idPathSegment(sectionId)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
}

export function publishPage(slug: string) {
  return requestJson(`/api/v1/admin/pages/${slugPathSegment(slug)}/publish`, { method: "POST" });
}

export function addSection(slug: string, type: string, data: Record<string, unknown>) {
  return requestJson(`/api/v1/admin/pages/${slugPathSegment(slug)}/sections`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, data }),
  });
}

export function deleteSection(slug: string, sectionId: string) {
  return requestJson(
    `/api/v1/admin/pages/${slugPathSegment(slug)}/sections/${idPathSegment(sectionId)}`,
    { method: "DELETE" },
  );
}

export function reorderSection(slug: string, sectionId: string, order: number, type: string) {
  return saveSection(slug, sectionId, { order, type });
}
