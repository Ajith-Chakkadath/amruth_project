"use client";

import { useEffect, useMemo } from "react";
import { useFieldArray, useForm, type UseFormSetValue } from "react-hook-form";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionSaveFooter from "@/components/admin/SectionSaveFooter";
import { theaPropertiesDirectoryDefaults } from "@/data/thea-properties-sections";
import { propertySlugify } from "@/lib/property-utils";

type SectionFormProps = {
  section: { id: string; type: string; order: number; data: Record<string, unknown> };
  onSave: (data: Record<string, unknown>) => void;
  previewHref: string;
  saveMessage?: string | null;
  saveMessageTone?: "success" | "error";
};

const BADGE_VARIANTS = ["sale", "featured", "new", "reduced", "exclusive"] as const;

const PROPERTY_AMENITY_ICONS = [
  { id: "pool", label: "Pool" },
  { id: "gym", label: "Gym" },
  { id: "cinema", label: "Home cinema" },
  { id: "wine", label: "Wine cellar" },
  { id: "smart", label: "Smart home" },
  { id: "spa", label: "Spa / wellness" },
  { id: "star", label: "Other" },
] as const;

type PropertyAmenityForm = {
  icon: string;
  label: string;
};

type PropertyBadgeForm = {
  label: string;
  variant: (typeof BADGE_VARIANTS)[number];
};

type PropertyFormItem = {
  name: string;
  location: string;
  price: string;
  priceValue?: number;
  propertyType: string;
  beds: number;
  baths: number;
  sqft: number;
  parking?: number;
  image?: string;
  badges: PropertyBadgeForm[];
  slug?: string;
  detailHref?: string;
  sortOrder?: number;
  address?: string;
  bedsLabel?: string;
  bathsLabel?: string;
  gallery: string[];
  description?: string;
  descriptionFull?: string;
  amenities: PropertyAmenityForm[];
  agentName: string;
  agentTitle: string;
  agentImage: string;
  agentPhone: string;
  agentEmail: string;
  propertyId?: string;
  listedAgo?: string;
  marketInsightTitle: string;
  marketInsightText: string;
  marketInsightProgress: number | "";
  ctaContactHref?: string;
  ctaCallHref?: string;
  ctaTourHref?: string;
  locationAddress: string;
  locationPinLabel: string;
  locationMapImage: string;
  locationMapEmbedUrl: string;
  locationDistances: string;
  locationMapsUrl: string;
};

type PropertiesDirectoryFormValues = {
  breadcrumbHomeLabel: string;
  breadcrumbHomeHref: string;
  breadcrumbCurrentLabel: string;
  title: string;
  description: string;
  resultsPrefix: string;
  resultsOfLabel: string;
  resultsSuffix: string;
  catalogTotalCount: number;
  sortLabel: string;
  sortOptions: Array<{ id: string; label: string }>;
  filtersTitle: string;
  clearAllLabel: string;
  locationLabel: string;
  locationPlaceholder: string;
  priceRangeLabel: string;
  priceMinPlaceholder: string;
  priceMaxPlaceholder: string;
  propertyTypeLabel: string;
  propertyTypes: Array<{ id: string; label: string }>;
  bedroomsLabel: string;
  perPage: number;
  properties: PropertyFormItem[];
};

function mapPropertyToForm(property: Record<string, unknown>): PropertyFormItem {
  const amenities = (property.amenities as Array<{ icon?: string; label: string }>) ?? [];
  const gallery = (property.gallery as string[]) ?? [];
  const agent = (property.agent as Record<string, string>) ?? {};
  const marketInsight = (property.marketInsight as Record<string, string | number>) ?? {};
  const locationDetail = (property.locationDetail as Record<string, string>) ?? {};

  return {
    name: String(property.name ?? ""),
    location: String(property.location ?? ""),
    price: String(property.price ?? ""),
    priceValue:
      typeof property.priceValue === "number" ? property.priceValue : undefined,
    propertyType: String(property.propertyType ?? ""),
    beds: Number(property.beds ?? 0),
    baths: Number(property.baths ?? 0),
    sqft: Number(property.sqft ?? 0),
    parking: typeof property.parking === "number" ? property.parking : undefined,
    image: String(property.image ?? ""),
    badges: (property.badges as PropertyBadgeForm[]) ?? [{ label: "For Sale", variant: "sale" }],
    slug: String(property.slug ?? ""),
    detailHref: String(property.detailHref ?? ""),
    sortOrder: typeof property.sortOrder === "number" ? property.sortOrder : undefined,
    address: String(property.address ?? ""),
    bedsLabel: String(property.bedsLabel ?? ""),
    bathsLabel: String(property.bathsLabel ?? ""),
    description: String(property.description ?? ""),
    descriptionFull: String(property.descriptionFull ?? ""),
    propertyId: String(property.propertyId ?? ""),
    listedAgo: String(property.listedAgo ?? ""),
    ctaContactHref: String(property.ctaContactHref ?? ""),
    ctaCallHref: String(property.ctaCallHref ?? ""),
    ctaTourHref: String(property.ctaTourHref ?? ""),
    gallery: gallery.filter((url) => url.trim().length > 0),
    amenities:
      amenities.length > 0
        ? amenities.map((item) => ({
            icon: String(item.icon ?? "star").trim() || "star",
            label: String(item.label ?? "").trim(),
          }))
        : [],
    agentName: agent.name ?? "",
    agentTitle: agent.title ?? "",
    agentImage: agent.image ?? "",
    agentPhone: agent.phone ?? "",
    agentEmail: agent.email ?? "",
    marketInsightTitle: String(marketInsight.title ?? ""),
    marketInsightText: String(marketInsight.text ?? ""),
    marketInsightProgress:
      typeof marketInsight.progressPercent === "number" ? marketInsight.progressPercent : "",
    locationAddress: locationDetail.address ?? "",
    locationPinLabel: locationDetail.pinLabel ?? "",
    locationMapImage: locationDetail.mapImage ?? "",
    locationMapEmbedUrl: locationDetail.mapEmbedUrl ?? "",
    locationDistances: locationDetail.distances ?? "",
    locationMapsUrl: locationDetail.mapsUrl ?? "",
  };
}

function mapFormPropertyToSave(property: Record<string, unknown>) {
  const name = String(property.name ?? "").trim();
  const slug = String(property.slug ?? "").trim() || propertySlugify(name);

  const gallery = (Array.isArray(property.gallery) ? property.gallery : [])
    .map((url) => String(url ?? "").trim())
    .filter(Boolean);
  const amenities = (Array.isArray(property.amenities) ? property.amenities : [])
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as { icon?: string; label?: string };
      const label = String(row.label ?? "").trim();
      if (!label) return null;
      return {
        icon: String(row.icon ?? "star").trim() || "star",
        label,
      };
    })
    .filter((item): item is { icon: string; label: string } => item !== null);

  const {
    gallery: _gallery,
    amenities: _amenities,
    agentName,
    agentTitle,
    agentImage,
    agentPhone,
    agentEmail,
    marketInsightTitle,
    marketInsightText,
    marketInsightProgress,
    locationAddress,
    locationPinLabel,
    locationMapImage,
    locationMapEmbedUrl,
    locationDistances,
    locationMapsUrl,
    ...rest
  } = property;

  const progress =
    marketInsightProgress === "" || marketInsightProgress === undefined
      ? undefined
      : Number(marketInsightProgress);

  return {
    ...rest,
    name,
    slug,
    detailHref: String(property.detailHref ?? "").trim() || `/properties/${slug}`,
    gallery: gallery.length > 0 ? gallery : undefined,
    amenities: amenities.length > 0 ? amenities : undefined,
    agent: {
      name: String(agentName ?? "").trim(),
      title: String(agentTitle ?? "").trim(),
      image: String(agentImage ?? "").trim(),
      phone: String(agentPhone ?? "").trim(),
      email: String(agentEmail ?? "").trim(),
    },
    marketInsight: {
      title: String(marketInsightTitle ?? "").trim(),
      text: String(marketInsightText ?? "").trim(),
      ...(Number.isFinite(progress) ? { progressPercent: progress } : {}),
    },
    locationDetail: {
      address: String(locationAddress ?? "").trim(),
      pinLabel: String(locationPinLabel ?? "").trim(),
      mapImage: String(locationMapImage ?? "").trim(),
      mapEmbedUrl: String(locationMapEmbedUrl ?? "").trim(),
      distances: String(locationDistances ?? "").trim(),
      mapsUrl: String(locationMapsUrl ?? "").trim(),
    },
  };
}

function PropertyGalleryFields({
  propertyIndex,
  gallery,
  setValue,
  uploadFolder,
}: {
  propertyIndex: number;
  gallery: string[];
  setValue: UseFormSetValue<PropertiesDirectoryFormValues>;
  uploadFolder: string;
}) {
  return (
    <div className="admin-section-card" style={{ marginTop: 12 }}>
      <h4 style={{ marginTop: 0 }}>Gallery images</h4>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Used on the property detail page. The first image is the main hero; additional images appear
        in the thumbnail strip.
      </p>
      {gallery.length === 0 ? (
        <p className="admin-muted">No gallery images yet.</p>
      ) : null}
      {gallery.map((url, galleryIndex) => (
        <div key={galleryIndex} className="admin-field-group" style={{ marginBottom: 16 }}>
          <ImageUploadField
            label={
              galleryIndex === 0
                ? `Gallery image ${galleryIndex + 1} (detail page hero)`
                : `Gallery image ${galleryIndex + 1}`
            }
            value={url}
            onChange={(value) => {
              const next = [...gallery];
              next[galleryIndex] = value;
              setValue(`properties.${propertyIndex}.gallery`, next, { shouldDirty: true });
            }}
            folder={uploadFolder}
            placeholder="Upload or paste image URL"
          />
          <button
            type="button"
            className="admin-button-secondary"
            onClick={() => {
              const next = gallery.filter((_, idx) => idx !== galleryIndex);
              setValue(`properties.${propertyIndex}.gallery`, next, { shouldDirty: true });
            }}
          >
            Remove image
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-button-secondary"
        onClick={() =>
          setValue(`properties.${propertyIndex}.gallery`, [...gallery, ""], { shouldDirty: true })
        }
      >
        Add gallery image
      </button>
    </div>
  );
}

function PropertyAmenitiesFields({
  propertyIndex,
  amenities,
  setValue,
  register,
}: {
  propertyIndex: number;
  amenities: PropertyAmenityForm[];
  setValue: UseFormSetValue<PropertiesDirectoryFormValues>;
  register: ReturnType<typeof useForm<PropertiesDirectoryFormValues>>["register"];
}) {
  return (
    <div className="admin-section-card" style={{ marginTop: 12 }}>
      <h4 style={{ marginTop: 0 }}>Amenities</h4>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Shown on the property detail page with icons.
      </p>
      {amenities.length === 0 ? (
        <p className="admin-muted">No amenities yet.</p>
      ) : null}
      {amenities.map((amenity, amenityIndex) => (
        <div key={amenityIndex} className="admin-field-group" style={{ marginBottom: 12 }}>
          <label>
            Icon
            <select
              {...register(`properties.${propertyIndex}.amenities.${amenityIndex}.icon` as const, {
                required: true,
              })}
            >
              {PROPERTY_AMENITY_ICONS.map((icon) => (
                <option key={icon.id} value={icon.id}>
                  {icon.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Label
            <input
              {...register(
                `properties.${propertyIndex}.amenities.${amenityIndex}.label` as const,
                { required: true },
              )}
              placeholder="Infinity Pool"
            />
          </label>
          <button
            type="button"
            className="admin-button-secondary"
            onClick={() => {
              const next = amenities.filter((_, idx) => idx !== amenityIndex);
              setValue(`properties.${propertyIndex}.amenities`, next, { shouldDirty: true });
            }}
          >
            Remove amenity
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-button-secondary"
        onClick={() =>
          setValue(
            `properties.${propertyIndex}.amenities`,
            [...amenities, { icon: "pool", label: "" }],
            { shouldDirty: true },
          )
        }
      >
        Add amenity
      </button>
    </div>
  );
}

export function PropertiesDirectorySectionForm({
  section,
  onSave,
  previewHref,
  saveMessage,
  saveMessageTone,
}: SectionFormProps) {
  const defaultValues = useMemo<PropertiesDirectoryFormValues>(
    () => ({
      breadcrumbHomeLabel:
        (section.data.breadcrumbHomeLabel as string) ?? theaPropertiesDirectoryDefaults.breadcrumbHomeLabel,
      breadcrumbHomeHref:
        (section.data.breadcrumbHomeHref as string) ?? theaPropertiesDirectoryDefaults.breadcrumbHomeHref,
      breadcrumbCurrentLabel:
        (section.data.breadcrumbCurrentLabel as string) ??
        theaPropertiesDirectoryDefaults.breadcrumbCurrentLabel,
      title: (section.data.title as string) ?? theaPropertiesDirectoryDefaults.title,
      description:
        (section.data.description as string) ?? theaPropertiesDirectoryDefaults.description,
      resultsPrefix:
        (section.data.resultsPrefix as string) ?? theaPropertiesDirectoryDefaults.resultsPrefix,
      resultsOfLabel:
        (section.data.resultsOfLabel as string) ?? theaPropertiesDirectoryDefaults.resultsOfLabel,
      resultsSuffix:
        (section.data.resultsSuffix as string) ?? theaPropertiesDirectoryDefaults.resultsSuffix,
      catalogTotalCount:
        (section.data.catalogTotalCount as number) ?? theaPropertiesDirectoryDefaults.catalogTotalCount,
      sortLabel: (section.data.sortLabel as string) ?? theaPropertiesDirectoryDefaults.sortLabel,
      sortOptions:
        ((section.data.sortOptions as typeof theaPropertiesDirectoryDefaults.sortOptions) ?? [])
          .length > 0
          ? (section.data.sortOptions as typeof theaPropertiesDirectoryDefaults.sortOptions)
          : theaPropertiesDirectoryDefaults.sortOptions,
      filtersTitle:
        (section.data.filtersTitle as string) ?? theaPropertiesDirectoryDefaults.filtersTitle,
      clearAllLabel:
        (section.data.clearAllLabel as string) ?? theaPropertiesDirectoryDefaults.clearAllLabel,
      locationLabel:
        (section.data.locationLabel as string) ?? theaPropertiesDirectoryDefaults.locationLabel,
      locationPlaceholder:
        (section.data.locationPlaceholder as string) ??
        theaPropertiesDirectoryDefaults.locationPlaceholder,
      priceRangeLabel:
        (section.data.priceRangeLabel as string) ?? theaPropertiesDirectoryDefaults.priceRangeLabel,
      priceMinPlaceholder:
        (section.data.priceMinPlaceholder as string) ??
        theaPropertiesDirectoryDefaults.priceMinPlaceholder,
      priceMaxPlaceholder:
        (section.data.priceMaxPlaceholder as string) ??
        theaPropertiesDirectoryDefaults.priceMaxPlaceholder,
      propertyTypeLabel:
        (section.data.propertyTypeLabel as string) ??
        theaPropertiesDirectoryDefaults.propertyTypeLabel,
      propertyTypes:
        ((section.data.propertyTypes as typeof theaPropertiesDirectoryDefaults.propertyTypes) ?? [])
          .length > 0
          ? (section.data.propertyTypes as typeof theaPropertiesDirectoryDefaults.propertyTypes)
          : theaPropertiesDirectoryDefaults.propertyTypes,
      bedroomsLabel:
        (section.data.bedroomsLabel as string) ?? theaPropertiesDirectoryDefaults.bedroomsLabel,
      perPage: (section.data.perPage as number) ?? theaPropertiesDirectoryDefaults.perPage,
      properties:
        ((section.data.properties as Array<Record<string, unknown>>) ?? []).length > 0
          ? (section.data.properties as Array<Record<string, unknown>>).map(mapPropertyToForm)
          : theaPropertiesDirectoryDefaults.properties.map((item) =>
              mapPropertyToForm(item as Record<string, unknown>),
            ),
    }),
    [section.data],
  );

  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<PropertiesDirectoryFormValues>({ defaultValues });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const { fields: sortFields, append: appendSort, remove: removeSort } = useFieldArray({
    control,
    name: "sortOptions",
  });
  const { fields: typeFields, append: appendType, remove: removeType } = useFieldArray({
    control,
    name: "propertyTypes",
  });
  const { fields: propertyFields, append: appendProperty, remove: removeProperty } =
    useFieldArray({
      control,
      name: "properties",
    });

  const properties = watch("properties");
  const propertyTypes = watch("propertyTypes");

  function handleValid(values: PropertiesDirectoryFormValues) {
    const nextProperties = values.properties.map((item) =>
      mapFormPropertyToSave(item as Record<string, unknown>),
    );
    onSave({ ...values, properties: nextProperties });
  }

  return (
    <form
      className="admin-form admin-section-form"
      onSubmit={handleSubmit(handleValid)}
      style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e2e8f0" }}
    >
      <div className="admin-section-group">
        <h2>Properties page</h2>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          Premium listings page with sidebar filters, property cards, sorting, and pagination on{" "}
          <code>/properties</code>.
        </p>
        <p className="admin-muted">
          Section id: {section.id} · order {section.order}
        </p>
        <button
          type="button"
          className="admin-button-secondary"
          style={{ marginBottom: 16 }}
          onClick={() => reset(defaultValues)}
        >
          Reset form to saved content
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Page header</h3>
        <label>
          Breadcrumb home label
          <input {...register("breadcrumbHomeLabel", { required: true })} />
        </label>
        <label>
          Breadcrumb home link
          <input {...register("breadcrumbHomeHref", { required: true })} placeholder="/" />
        </label>
        <label>
          Breadcrumb current label
          <input {...register("breadcrumbCurrentLabel", { required: true })} />
        </label>
        <label>
          Page title
          <input {...register("title", { required: true })} placeholder="Premium Listings" />
        </label>
        <label>
          Page description
          <textarea rows={3} {...register("description", { required: true })} />
        </label>
        <label>
          Results prefix
          <input {...register("resultsPrefix", { required: true })} placeholder="Showing" />
        </label>
        <label>
          Results &quot;of&quot; label
          <input {...register("resultsOfLabel", { required: true })} placeholder="of" />
        </label>
        <label>
          Results suffix
          <input {...register("resultsSuffix", { required: true })} placeholder="results" />
        </label>
        <label>
          Catalog total count (displayed in results line)
          <input
            type="number"
            min={1}
            {...register("catalogTotalCount", { valueAsNumber: true, required: true })}
          />
        </label>
        <label>
          Listings per page
          <input type="number" min={1} {...register("perPage", { valueAsNumber: true, required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h3>Sort options</h3>
        {sortFields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Sort ID (e.g. newest, price-asc)
              <input {...register(`sortOptions.${index}.id` as const, { required: true })} />
            </label>
            <label>
              Label
              <input {...register(`sortOptions.${index}.label` as const, { required: true })} />
            </label>
            {sortFields.length > 1 ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => removeSort(index)}
              >
                Remove sort option
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendSort({ id: "", label: "" })}
        >
          Add sort option
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Filter sidebar labels</h3>
        <label>
          Filters title
          <input {...register("filtersTitle", { required: true })} />
        </label>
        <label>
          Clear all label
          <input {...register("clearAllLabel", { required: true })} />
        </label>
        <label>
          Location label
          <input {...register("locationLabel", { required: true })} />
        </label>
        <label>
          Location placeholder
          <input {...register("locationPlaceholder", { required: true })} />
        </label>
        <label>
          Price range label
          <input {...register("priceRangeLabel", { required: true })} />
        </label>
        <label>
          Min price placeholder
          <input {...register("priceMinPlaceholder", { required: true })} />
        </label>
        <label>
          Max price placeholder
          <input {...register("priceMaxPlaceholder", { required: true })} />
        </label>
        <label>
          Property type label
          <input {...register("propertyTypeLabel", { required: true })} />
        </label>
        <label>
          Bedrooms label
          <input {...register("bedroomsLabel", { required: true })} />
        </label>
      </div>

      <div className="admin-section-group">
        <h3>Property type filters</h3>
        <p className="admin-muted" style={{ marginTop: 0 }}>
          First filter should use id <code>all</code>. Match ids to each listing&apos;s property type
          below.
        </p>
        {typeFields.map((field, index) => (
          <div key={field.id} className="admin-section-card">
            <label>
              Filter ID (e.g. all, villa)
              <input {...register(`propertyTypes.${index}.id` as const, { required: true })} />
            </label>
            <label>
              Label
              <input {...register(`propertyTypes.${index}.label` as const, { required: true })} />
            </label>
            {typeFields.length > 1 ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => removeType(index)}
              >
                Remove type
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() => appendType({ id: "", label: "" })}
        >
          Add property type
        </button>
      </div>

      <div className="admin-section-group">
        <h3>Property listings</h3>
        {propertyFields.map((field, index) => (
          <div key={field.id} className="admin-section-card" style={{ marginBottom: 20 }}>
            <h4 style={{ marginTop: 0 }}>Property {index + 1}</h4>

            <div className="admin-section-card" style={{ marginTop: 0 }}>
              <h4 style={{ marginTop: 0 }}>Listing card</h4>
              <p className="admin-muted" style={{ marginTop: 0 }}>
                Shown on the <code>/properties</code> grid.
              </p>
              <label>
                Title
                <input {...register(`properties.${index}.name` as const, { required: true })} />
              </label>
              <label>
                Location
                <input {...register(`properties.${index}.location` as const, { required: true })} />
              </label>
              <label>
                Price (display)
                <input {...register(`properties.${index}.price` as const, { required: true })} />
              </label>
              <label>
                Price value (for sorting/filtering)
                <input
                  type="number"
                  min={0}
                  {...register(`properties.${index}.priceValue` as const, { valueAsNumber: true })}
                />
              </label>
              <label>
                Property type
                <select {...register(`properties.${index}.propertyType` as const)}>
                  {(propertyTypes ?? []).map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.label} ({type.id})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Beds
                <input
                  type="number"
                  min={0}
                  {...register(`properties.${index}.beds` as const, { valueAsNumber: true, required: true })}
                />
              </label>
              <label>
                Baths
                <input
                  type="number"
                  min={0}
                  {...register(`properties.${index}.baths` as const, { valueAsNumber: true, required: true })}
                />
              </label>
              <label>
                Sq ft
                <input
                  type="number"
                  min={0}
                  {...register(`properties.${index}.sqft` as const, { valueAsNumber: true, required: true })}
                />
              </label>
              <label>
                Parking spaces
                <input
                  type="number"
                  min={0}
                  {...register(`properties.${index}.parking` as const, { valueAsNumber: true })}
                />
              </label>
              <label>
                Sort order (lower = newer)
                <input
                  type="number"
                  min={1}
                  {...register(`properties.${index}.sortOrder` as const, { valueAsNumber: true })}
                />
              </label>
              <label>
                URL slug
                <input {...register(`properties.${index}.slug` as const)} placeholder="the-celestial-pavilion-villa" />
              </label>
              <label>
                Detail link (auto-generated from slug if empty)
                <input
                  {...register(`properties.${index}.detailHref` as const)}
                  placeholder="/properties/the-celestial-pavilion-villa"
                />
              </label>
              <input type="hidden" {...register(`properties.${index}.image` as const)} />
              <ImageUploadField
                label="Listing card image"
                value={properties?.[index]?.image ?? ""}
                onChange={(value) =>
                  setValue(`properties.${index}.image`, value, { shouldDirty: true })
                }
                folder={`sections/${section.type}`}
                placeholder="Upload the thumbnail shown on the listings grid"
              />
            </div>

            <div className="admin-section-card" style={{ marginTop: 12 }}>
              <h4 style={{ marginTop: 0 }}>Detail page — overview</h4>
              <label>
                Full address
                <input {...register(`properties.${index}.address` as const)} />
              </label>
              <label>
                Bedrooms label
                <input {...register(`properties.${index}.bedsLabel` as const)} placeholder="7 En-suite" />
              </label>
              <label>
                Bathrooms label
                <input {...register(`properties.${index}.bathsLabel` as const)} placeholder="9 Full Baths" />
              </label>
              <label>
                Short description
                <textarea
                  rows={3}
                  {...register(`properties.${index}.description` as const)}
                  placeholder="Brief summary shown above the fold on the detail page"
                />
              </label>
              <label>
                Full description (read more)
                <textarea
                  rows={4}
                  {...register(`properties.${index}.descriptionFull` as const)}
                  placeholder="Extended description revealed when visitors click Read more"
                />
              </label>
            </div>

            <PropertyGalleryFields
              propertyIndex={index}
              gallery={properties?.[index]?.gallery ?? []}
              setValue={setValue}
              uploadFolder={`sections/${section.type}`}
            />

            <PropertyAmenitiesFields
              propertyIndex={index}
              amenities={properties?.[index]?.amenities ?? []}
              setValue={setValue}
              register={register}
            />

            <div className="admin-section-card" style={{ marginTop: 12 }}>
              <h4 style={{ marginTop: 0 }}>Listing agent</h4>
              <label>
                Agent name
                <input {...register(`properties.${index}.agentName` as const)} />
              </label>
              <label>
                Agent title
                <input {...register(`properties.${index}.agentTitle` as const)} />
              </label>
              <input type="hidden" {...register(`properties.${index}.agentImage` as const)} />
              <ImageUploadField
                label="Agent photo"
                value={properties?.[index]?.agentImage ?? ""}
                onChange={(value) =>
                  setValue(`properties.${index}.agentImage`, value, { shouldDirty: true })
                }
                folder={`sections/${section.type}`}
              />
              <label>
                Agent phone
                <input {...register(`properties.${index}.agentPhone` as const)} />
              </label>
              <label>
                Agent email
                <input {...register(`properties.${index}.agentEmail` as const)} />
              </label>
              <label>
                Property ID
                <input {...register(`properties.${index}.propertyId` as const)} />
              </label>
              <label>
                Listed ago text
                <input {...register(`properties.${index}.listedAgo` as const)} placeholder="Listed 2 days ago" />
              </label>
              <label>
                Contact agent link
                <input {...register(`properties.${index}.ctaContactHref` as const)} placeholder="/contact" />
              </label>
              <label>
                Call link
                <input {...register(`properties.${index}.ctaCallHref` as const)} placeholder="tel:+15550123" />
              </label>
              <label>
                Schedule tour link
                <input {...register(`properties.${index}.ctaTourHref` as const)} placeholder="/contact" />
              </label>
            </div>

            <div className="admin-section-card" style={{ marginTop: 12 }}>
              <h4 style={{ marginTop: 0 }}>Market insight</h4>
              <label>
                Title
                <input {...register(`properties.${index}.marketInsightTitle` as const)} />
              </label>
              <label>
                Text
                <textarea rows={2} {...register(`properties.${index}.marketInsightText` as const)} />
              </label>
              <label>
                Progress percent (0-100)
                <input
                  type="number"
                  min={0}
                  max={100}
                  {...register(`properties.${index}.marketInsightProgress` as const, {
                    valueAsNumber: true,
                  })}
                />
              </label>
            </div>

            <div className="admin-section-card" style={{ marginTop: 12 }}>
              <h4 style={{ marginTop: 0 }}>Location map</h4>
              <label>
                Map pin label
                <input {...register(`properties.${index}.locationPinLabel` as const)} />
              </label>
              <label>
                Location address
                <input {...register(`properties.${index}.locationAddress` as const)} />
              </label>
              <label>
                Distance text
                <input {...register(`properties.${index}.locationDistances` as const)} />
              </label>
              <label>
                Google Maps link
                <input {...register(`properties.${index}.locationMapsUrl` as const)} />
              </label>
              <label>
                Google Maps embed URL
                <input {...register(`properties.${index}.locationMapEmbedUrl` as const)} />
              </label>
              <input type="hidden" {...register(`properties.${index}.locationMapImage` as const)} />
              <ImageUploadField
                label="Map image fallback"
                value={properties?.[index]?.locationMapImage ?? ""}
                onChange={(value) =>
                  setValue(`properties.${index}.locationMapImage`, value, { shouldDirty: true })
                }
                folder={`sections/${section.type}`}
              />
            </div>

            <div className="admin-section-card" style={{ marginTop: 12 }}>
              <h4 style={{ marginTop: 0 }}>Badges</h4>
              {(properties?.[index]?.badges ?? []).map((_, badgeIndex) => (
                <div key={badgeIndex} style={{ marginBottom: 12 }}>
                  <label>
                    Badge label
                    <input
                      {...register(
                        `properties.${index}.badges.${badgeIndex}.label` as const,
                        { required: true },
                      )}
                    />
                  </label>
                  <label>
                    Variant
                    <select
                      {...register(
                        `properties.${index}.badges.${badgeIndex}.variant` as const,
                        { required: true },
                      )}
                    >
                      {BADGE_VARIANTS.map((variant) => (
                        <option key={variant} value={variant}>
                          {variant}
                        </option>
                      ))}
                    </select>
                  </label>
                  {(properties?.[index]?.badges?.length ?? 0) > 1 ? (
                    <button
                      type="button"
                      className="admin-button-secondary"
                      onClick={() => {
                        const next = [...(properties?.[index]?.badges ?? [])];
                        next.splice(badgeIndex, 1);
                        setValue(`properties.${index}.badges`, next, { shouldDirty: true });
                      }}
                    >
                      Remove badge
                    </button>
                  ) : null}
                </div>
              ))}
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => {
                  const next = [...(properties?.[index]?.badges ?? [])];
                  next.push({ label: "For Sale", variant: "sale" });
                  setValue(`properties.${index}.badges`, next, { shouldDirty: true });
                }}
              >
                Add badge
              </button>
            </div>

            <button
              type="button"
              className="admin-button-secondary"
              onClick={() => removeProperty(index)}
            >
              Remove property
            </button>
          </div>
        ))}
        <button
          type="button"
          className="admin-button-secondary"
          onClick={() =>
            appendProperty(
              mapPropertyToForm({
                name: "",
                location: "",
                price: "",
                priceValue: 0,
                propertyType: propertyTypes?.find((t) => t.id !== "all")?.id ?? "villa",
                beds: 3,
                baths: 3,
                sqft: 2000,
                parking: 2,
                sortOrder: propertyFields.length + 1,
                image: "",
                gallery: [],
                amenities: [],
                slug: "",
                detailHref: "",
                badges: [{ label: "For Sale", variant: "sale" }],
              }),
            )
          }
        >
          Add property
        </button>
      </div>

      <SectionSaveFooter
        isSubmitting={isSubmitting}
        message={saveMessage}
        messageTone={saveMessageTone}
        previewHref={previewHref}
      />
    </form>
  );
}
