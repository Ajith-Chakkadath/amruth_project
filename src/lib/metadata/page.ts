import type { Metadata } from "next";
import { defaultPageSeoBySlug, defaultSeoDefaults } from "@/data/site-defaults";
import { getSiteGlobalCached } from "@/lib/content/site-global";
import { resolvePageForRequest } from "@/lib/content/pages";

type SeoDefaults = { defaultTitle?: string; defaultDescription?: string };

export async function buildPageMetadata(slug: string): Promise<Metadata> {
  const [page, global] = await Promise.all([resolvePageForRequest(slug), getSiteGlobalCached()]);
  if (!page) {
    return { title: "Not found" };
  }
  const d = (global?.seoDefaults as SeoDefaults | undefined) ?? {};
  const slugDefaults = defaultPageSeoBySlug[slug];
  const title =
    page.seoTitle ||
    slugDefaults?.seoTitle ||
    d.defaultTitle ||
    defaultSeoDefaults.defaultTitle ||
    page.title;
  const description =
    page.seoDescription ||
    slugDefaults?.seoDescription ||
    d.defaultDescription ||
    defaultSeoDefaults.defaultDescription;

  return {
    title,
    description,
    alternates: page.canonicalPath
      ? { canonical: page.canonicalPath }
      : undefined,
    openGraph: {
      title,
      description,
      ...(page.ogImage
        ? {
            images: [{ url: page.ogImage }],
          }
        : {}),
    },
  };
}
