export type PageEditorJson = {
  data?: any;
  error?: { message?: string };
};

export async function parseJsonResponse(res: Response): Promise<PageEditorJson> {
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await res.json()) as PageEditorJson;
  }
  const text = await res.text();
  return {
    error: {
      message: `HTTP ${res.status}: ${text.slice(0, 140) || "Non-JSON response"}`,
    },
  };
}

export async function fetchWithFallback(
  paths: string[],
  init?: RequestInit,
): Promise<{ res: Response; json: PageEditorJson }> {
  let lastRes: Response | null = null;
  let lastJson: PageEditorJson | null = null;

  for (const path of paths) {
    const res = await fetch(path, init);
    const json = await parseJsonResponse(res);
    if (res.status !== 404) {
      return { res, json };
    }
    lastRes = res;
    lastJson = json;
  }

  return {
    res: lastRes ?? new Response(null, { status: 404 }),
    json: lastJson ?? { error: { message: "HTTP 404: Not Found" } },
  };
}
