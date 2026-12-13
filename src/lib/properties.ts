import "server-only";

import { theaPropertiesDirectoryDefaults } from "@/data/staynex-properties-sections";
import { resolvePageForRequest } from "@/lib/content/pages";
import {
  type PropertyListing,
  resolvePropertySlug,
} from "@/lib/property-utils";

export type { PropertyListing } from "@/lib/property-utils";
export {
  getPropertyDetailHref,
  propertySlugify,
  resolvePropertySlug,
} from "@/lib/property-utils";

export async function getPropertiesList(): Promise<PropertyListing[]> {
  const page = await resolvePageForRequest("properties");
  const section = page?.effectiveSections.find((item) => item.type === "propertiesDirectory");
  const data = section?.data as { properties?: PropertyListing[] } | undefined;
  if (data?.properties?.length) return data.properties;
  return theaPropertiesDirectoryDefaults.properties;
}

export async function findPropertyBySlug(slug: string): Promise<PropertyListing | null> {
  const normalized = slug.trim().toLowerCase();
  const list = await getPropertiesList();
  return (
    list.find((property) => resolvePropertySlug(property).toLowerCase() === normalized) ?? null
  );
}
