import type { FooterColumn, FooterLinkColumn, FooterMetaLink, PageSummary } from "./site-global-types";

export function formatMetaLinks(items: Array<string | FooterMetaLink>, fallbackHref: string) {
  return items
    .map((item) => (typeof item === "string" ? `${item}|${fallbackHref}` : `${item.label}|${item.href || fallbackHref}`))
    .join("\n");
}

export function toEditableSocialLinks(items: Array<string | FooterMetaLink>): FooterMetaLink[] {
  const normalized = items
    .map((item) =>
      typeof item === "string"
        ? { icon: "globe", label: item, href: "/contact" }
        : { icon: item.icon || "globe", label: item.label || "", href: item.href || "/contact" },
    )
    .filter((item) => item.label || item.href || item.icon);

  return normalized.length > 0 ? normalized : [{ icon: "globe", label: "", href: "/contact" }];
}

export function parseLegalMetaLinks(input: string): FooterMetaLink[] {
  return input
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((part) => part.trim());
      return { label: parts[0], href: parts[1] || "" };
    })
    .filter((item) => item.label);
}

export function isLinkColumn(column: FooterColumn): column is FooterLinkColumn {
  return "links" in column;
}

export function emptyLinkColumn(): FooterLinkColumn {
  return { title: "", links: [{ label: "", href: "" }] };
}

export function emptyContactColumn() {
  return { title: "", contact: [{ type: "location" as const, value: "" }] };
}

export function getPageHref(page: PageSummary) {
  return page.slug === "home" ? "/" : `/${page.slug}`;
}
