import type { Metadata } from "next";
import { getSiteGlobalCached } from "@/lib/content/site-global";
import { resolvePageForRequest } from "@/lib/content/pages";
import { normalizeSeoTitleForTemplate } from "@/lib/metadata/resolve-seo-title";

type SeoDefaults = { defaultTitle?: string; defaultDescription?: string };

export async function buildPageMetadata(slug: string): Promise<Metadata> {
  const [page, global] = await Promise.all([resolvePageForRequest(slug), getSiteGlobalCached()]);
  if (!page) {
    return { title: "Not found" };
  }
  const d = (global?.seoDefaults as SeoDefaults | undefined) ?? {};
  const brand = d.defaultTitle?.trim() || "Adam Clinic LLC";
  const rawTitle = page.seoTitle || d.defaultTitle || page.title;
  const title = normalizeSeoTitleForTemplate(rawTitle, brand);

  return {
    title,
    description: page.seoDescription || d.defaultDescription,
    alternates: page.canonicalPath
      ? { canonical: page.canonicalPath }
      : undefined,
    openGraph: page.ogImage
      ? {
          images: [{ url: page.ogImage }],
        }
      : undefined,
  };
}
