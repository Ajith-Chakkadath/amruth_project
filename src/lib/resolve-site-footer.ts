import type { FooterColumn } from "@/components/layout/SiteFooter";
import { defaultFooterColumns, defaultFooterMeta } from "@/data/site-defaults";

export type SiteFooterMeta = typeof defaultFooterMeta;

function isLegacyTheaFooter(
  columns: FooterColumn[] | undefined,
  meta: SiteFooterMeta | undefined,
): boolean {
  const brand = (meta?.brand ?? "").toLowerCase();
  const copyright = (meta?.copyright ?? "").toLowerCase();
  const description = (meta?.description ?? "").toLowerCase();

  if (brand.includes("thea") || copyright.includes("thea")) return true;
  if (brand.includes("adam clinic") || copyright.includes("adam clinic")) return true;
  if (description.includes("medical distribution") || description.includes("medical store")) {
    return true;
  }
  if (description.includes("healthcare services") || description.includes("comprehensive healthcare")) {
    return true;
  }

  const linkColumnCount = (columns ?? []).filter(
    (column) => "links" in column && Array.isArray(column.links),
  ).length;
  if (linkColumnCount < 2) return true;

  const titles = (columns ?? []).map((column) => (column.title ?? "").toLowerCase());
  if (titles.some((title) => title.includes("find a doctor") || title === "contact us")) {
    return true;
  }
  if (titles.some((title) => title === "categories" || title === "support")) return true;

  for (const column of columns ?? []) {
    if (!("links" in column) || !Array.isArray(column.links)) continue;
    const labels = column.links.map((link) => link.label.toLowerCase());
    if (
      labels.some((label) =>
        ["pharmaceuticals", "equipment", "consumables", "find a doctor", "book appointment"].includes(
          label,
        ),
      )
    ) {
      return true;
    }
  }

  return false;
}

/** Maps legacy footer data to Staynex reference defaults. */
export function resolveFooterContent(
  storedColumns: FooterColumn[] | undefined,
  storedMeta: SiteFooterMeta | undefined,
): { columns: FooterColumn[]; meta: SiteFooterMeta } {
  const columns = storedColumns?.length ? storedColumns : defaultFooterColumns;
  const storedLegal = (storedMeta?.legal ?? []).filter((item) => {
    const href = typeof item === "string" ? "" : item.href;
    return !/^\/(?:privacy|terms)(?:\/|$)/i.test(href);
  });
  const meta: SiteFooterMeta = {
    ...defaultFooterMeta,
    ...(storedMeta ?? {}),
    legal:
      storedLegal.length > 0
        ? storedLegal
        : defaultFooterMeta.legal,
  };

  if (isLegacyTheaFooter(columns, meta)) {
    return {
      columns: defaultFooterColumns,
      meta: defaultFooterMeta,
    };
  }

  return { columns, meta };
}
