import type { propertyListingSchema } from "@/schemas/sections";
import type { z } from "zod";

export type PropertyListing = z.infer<typeof propertyListingSchema>;

export function propertySlugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getPropertyDetailHref(property: {
  slug?: string;
  name: string;
  detailHref?: string;
}): string {
  const custom = property.detailHref?.trim();
  if (custom && custom !== "/contact") return custom;
  const slug = property.slug?.trim() || propertySlugify(property.name);
  return `/properties/${slug}`;
}

export function resolvePropertySlug(property: PropertyListing): string {
  return property.slug?.trim() || propertySlugify(property.name);
}
