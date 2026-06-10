import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyDetailView from "@/components/properties/PropertyDetailView";
import { findPropertyBySlug } from "@/lib/properties";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const property = await findPropertyBySlug(slug);
  if (!property) {
    return { title: "Property | Staynex Real Estate LLC" };
  }

  return {
    title: `${property.name} | Staynex Real Estate LLC`,
    description:
      property.description?.trim() ||
      `Explore ${property.name} in ${property.location}. Asking price ${property.price}.`,
    openGraph: property.image
      ? {
          images: [{ url: property.image }],
        }
      : undefined,
  };
}

export default async function PropertyDetailPage(props: PageProps) {
  const { slug } = await props.params;
  const property = await findPropertyBySlug(slug);
  if (!property) notFound();
  return <PropertyDetailView property={property} />;
}
