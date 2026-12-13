import { z } from "zod";
import { SECTION_TYPES, type SectionType } from "@/types/section";

const safeHrefSchema = z.string().refine((value) => {
  const href = value.trim();
  if (!href) return true;
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  if (href.startsWith("#")) return true;

  try {
    const url = new URL(href);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}, "Href must be an HTTP(S), relative, or hash URL");

const navItemSchema = z.object({
  label: z.string(),
  href: safeHrefSchema,
  active: z.boolean().optional(),
});

const footerLinkColumnSchema = z.object({
  title: z.string(),
  links: z.array(z.object({ label: z.string(), href: safeHrefSchema })),
});

const footerContactColumnSchema = z.object({
  title: z.string(),
  contact: z.array(
    z.object({
      type: z.enum(["location", "phone", "mail"]),
      value: z.string(),
    }),
  ),
});

const footerBodyColumnSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export const heroDataSchema = z.object({
  badge: z.string().optional(),
  title: z.array(z.string()),
  lede: z.string().optional(),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: safeHrefSchema }).optional(),
  secondaryAction: z.object({ label: z.string(), href: safeHrefSchema }).optional(),
  backgroundImage: z.string().optional(),
  overlayLabel: z.string().optional(),
  overlayText: z.string().optional(),
  featureCards: z
    .array(
      z.object({
        icon: z.string(),
        iconTone: z.enum(["blue", "red"]).optional(),
        title: z.string(),
        description: z.string(),
        linkLabel: z.string(),
        href: safeHrefSchema,
      }),
    )
    .optional(),
});

const introStatSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export const introDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.array(z.string()),
  description: z.string(),
  highlights: z.array(z.string()).optional(),
  image: z.string().optional(),
  more: z.string().optional(),
  href: z.string().optional(),
  icon: z.string().optional(),
  expcount: z.number().optional(),
  stats: z.array(introStatSchema).optional(),
  cardLabel: z.string().optional(),
  cardDescription: z.string().optional(),
  cardLinkLabel: z.string().optional(),
  cardHref: z.string().optional(),
});

const serviceCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  iconImage: z.string().optional(),
  category: z.string().optional(),
  points: z.array(z.string()).optional(),
});

const applyNowModalSchema = z.object({
  panelTitle: z.string(),
  panelDescription: z.string(),
  panelHighlights: z.array(z.string()),
  formTitle: z.string(),
  formDescription: z.string(),
  fullNameLabel: z.string(),
  fullNamePlaceholder: z.string(),
  phoneLabel: z.string(),
  phonePlaceholder: z.string(),
  emailLabel: z.string(),
  emailPlaceholder: z.string(),
  cityLabel: z.string(),
  cityPlaceholder: z.string(),
  cityOptions: z.array(z.string()),
  experienceLabel: z.string(),
  experiencePlaceholder: z.string(),
  experienceOptions: z.array(z.string()),
  messageLabel: z.string(),
  messagePlaceholder: z.string(),
  customFields: z.array(
    z.object({
      label: z.string(),
      placeholder: z.string(),
      inputType: z.enum(["text", "email", "number"]),
    }),
  ),
  termsText: z.string(),
  marketingConsentText: z.string(),
  submitLabel: z.string(),
});

export const servicesDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string(),
  backgroundImage: z.string().optional(),
  cards: z.array(serviceCardSchema),
});

export const servicesAccordionDataSchema = z.object({
  cards: z.array(serviceCardSchema).min(1),
});

const servicesGridCardSchema = z.object({
  category: z.string(),
  title: z.string(),
  description: z.string(),
  features: z.array(z.string()),
  cta: z.string(),
  icon: z.string().optional(),
});

export const servicesGridDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  filters: z.array(z.string()).min(1),
  cards: z.array(servicesGridCardSchema).min(1),
});

export const servicesCtaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
});

const servicesLicensingRowSchema = z.object({
  licenseNumber: z.string(),
  authority: z.string(),
  legalType: z.string(),
  location: z.string(),
  status: z.string().optional(),
});

const servicesLicensingCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  linkLabel: z.string(),
  linkHref: z.string().optional(),
  icon: z.string().optional(),
});

export const servicesLicensingDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.array(z.string()).optional(),
  description: z.string().optional(),
  cards: z.array(servicesLicensingCardSchema).optional(),
  licenses: z.array(servicesLicensingRowSchema).optional(),
  complianceNotice: z.string().optional(),
  reliabilityTitle: z.string().optional(),
  reliabilityDescription: z.string().optional(),
});

const projectsGridItemSchema = z.object({
  category: z.string(),
  title: z.string(),
  image: z.string(),
});

export const projectsHeroDataSchema = z.object({
  eyebrow: z.string().optional(),
  titleLines: z.array(z.string()).min(1).optional(),
  description: z.string().optional(),
});

export const projectsGridDataSchema = z.object({
  items: z.array(projectsGridItemSchema).min(1).optional(),
});

const projectsIntegrityItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

export const projectsIntegrityDataSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  items: z.array(projectsIntegrityItemSchema).min(1).optional(),
});

const projectsPartnersPlaceholdersSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().optional(),
});

export const projectsPartnersDataSchema = z.object({
  formTitle: z.string().optional(),
  submitLabel: z.string().optional(),
  mapImage: z.string().optional(),
  hqLabel: z.string().optional(),
  hqTitle: z.string().optional(),
  hqAddress: z.string().optional(),
  contactLabel: z.string().optional(),
  contactEmail: z.string().optional(),
  placeholders: projectsPartnersPlaceholdersSchema.optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

const courseCardSchema = z.object({
  badge: z.string(),
  title: z.string(),
  description: z.string(),
  skills: z.array(z.string()),
  weeks: z.string(),
  image: z.string(),
  category: z.string().optional(),
  level: z.string().optional(),
});

export const coursesCatalogDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  categories: z.array(z.string()),
  levels: z.array(z.string()),
  durations: z.array(z.string()),
  courses: z.array(courseCardSchema).min(1),
});

export const whyChooseItemSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  icon: z.string(),
  tags: z.array(z.string()).optional(),
});

export const whyChooseDataSchema = z.object({
  title: z.string(),
  subheading: z.string().optional(),
  items: z.array(whyChooseItemSchema),
});

const incubationStepSchema = z.object({
  number: z.number(),
  title: z.string(),
  description: z.string(),
});

export const homeIncubationHighlightDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  steps: z.array(incubationStepSchema).length(3),
  image: z.string(),
  stat: z.object({
    value: z.string(),
    label: z.string(),
  }),
});

const incubationRoadmapItemSchema = z.object({
  title: z.string(),
  description: z.string(),
  points: z.array(z.string()).default([]),
  image: z.string(),
});

const incubationPortfolioMetricSchema = z.object({
  value: z.string(),
  label: z.string(),
});

const incubationPortfolioCardSchema = z.object({
  category: z.string(),
  title: z.string(),
  description: z.string(),
  metrics: z.array(incubationPortfolioMetricSchema).min(1),
  image: z.string().optional(),
});

const incubationApplicationFieldSchema = z.object({
  label: z.string(),
  placeholder: z.string(),
});

export const incubationDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  steps: z.array(incubationStepSchema).min(1),
  image: z.string(),
  stat: z.object({
    value: z.string(),
    label: z.string(),
  }),
  badge: z.string().optional(),
  heroTitleLines: z.array(z.string()).optional(),
  heroDescription: z.string().optional(),
  primaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
  secondaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
  roadmapTitle: z.string().optional(),
  roadmapSubtitle: z.string().optional(),
  roadmapItems: z.array(incubationRoadmapItemSchema).optional(),
  portfolioTitle: z.string().optional(),
  portfolioDescription: z.string().optional(),
  portfolioAction: z.object({ label: z.string(), href: z.string() }).optional(),
  portfolioCards: z.array(incubationPortfolioCardSchema).optional(),
  applicationTitle: z.string().optional(),
  applicationDescription: z.string().optional(),
  applicationFields: z.array(incubationApplicationFieldSchema).optional(),
  applicationSubmitLabel: z.string().optional(),
  applicationNote: z.string().optional(),
});

const globalStandardsPillarSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

export const globalStandardsDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string(),
  pillars: z.array(globalStandardsPillarSchema).min(1),
});

export const homeAboutDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  description2: z.string().optional(),
  image: z.string().optional(),
  missionTitle: z.string(),
  missionText: z.string(),
  visionTitle: z.string(),
  visionText: z.string(),
});

const homeServiceItemSchema = z.object({
  icon: z.enum(["buy", "sell", "rent", "invest"]).optional(),
  title: z.string(),
  description: z.string(),
  image: z.string().optional(),
  href: z.string().optional(),
  linkLabel: z.string().optional(),
});

export const homeServicesGridDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  items: z.array(homeServiceItemSchema).min(1),
});

const homeSpecialistSchema = z.object({
  name: z.string(),
  specialty: z.string(),
  image: z.string().optional(),
  price: z.string().optional(),
  badge: z.string().optional(),
  badgeVariant: z.enum(["sale", "featured", "new"]).optional(),
  beds: z.number().optional(),
  baths: z.number().optional(),
  sqft: z.number().optional(),
});

export const homeSpecialistsDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  viewAllLabel: z.string().optional(),
  viewAllHref: z.string().optional(),
  locationIcon: z.string().optional(),
  bedsIcon: z.string().optional(),
  bathsIcon: z.string().optional(),
  areaIcon: z.string().optional(),
  doctors: z.array(homeSpecialistSchema).min(1),
});

const homeProductCategorySchema = z.object({
  layout: z.enum(["tall", "wide", "small"]).optional(),
  title: z.string(),
  description: z.string().optional(),
  image: z.string().optional(),
  theme: z.enum(["pharma", "equipment", "surgical", "consumables"]).optional(),
});

export const homeProductCategoriesDataSchema = z.object({
  title: z.string(),
  categories: z.array(homeProductCategorySchema).min(4),
});

const homeTrustedByItemSchema = z.object({
  icon: z.string(),
  label: z.string(),
});

export const homeTrustedByDataSchema = z.object({
  title: z.string(),
  items: z.array(homeTrustedByItemSchema).min(1),
});

const homeQuickInquiryContactSchema = z.object({
  icon: z.enum(["phone", "mail", "location"]),
  value: z.string(),
});

export const homeQuickInquiryDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  contacts: z.array(homeQuickInquiryContactSchema).min(1),
  submitLabel: z.string().optional(),
  serviceOptions: z.array(z.string()).optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

const homeWhyChooseItemSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string().optional(),
});

export const homeWhyChooseDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  items: z.array(homeWhyChooseItemSchema).min(1),
  image: z.string().optional(),
  statValue: z.string().optional(),
  statLabel: z.string().optional(),
});

const homeTestimonialSchema = z.object({
  quote: z.string(),
  name: z.string(),
  role: z.string().optional(),
  image: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
});

export const homeTestimonialsDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  items: z.array(homeTestimonialSchema).min(1),
});

const servicesCapabilityCardSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string().optional(),
  features: z.array(z.string()).min(1),
});

export const servicesPageHeroDataSchema = z.object({
  badge: z.string(),
  title: z.string(),
  description: z.string(),
});

export const servicesCapabilityCardsDataSchema = z.object({
  cards: z.array(servicesCapabilityCardSchema).min(1),
});

const servicesSpecializedItemSchema = z.object({
  accent: z.enum(["teal", "blue"]),
  title: z.string(),
  description: z.string(),
});

const servicesSpecializedTileSchema = z.object({
  variant: z.enum(["stat", "image", "brand", "product"]),
  icon: z.string().optional(),
  value: z.string().optional(),
  label: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  brandLine: z.string().optional(),
  brandSub: z.string().optional(),
});

export const servicesSpecializedDataSchema = z.object({
  title: z.string(),
  items: z.array(servicesSpecializedItemSchema).min(1),
  tiles: z.array(servicesSpecializedTileSchema).min(4).max(4),
});

const servicesCatalogFilterSchema = z.object({
  id: z.string().regex(/^[a-z0-9_-]+$/),
  label: z.string(),
});

const servicesCatalogProductSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  filterId: z.string().regex(/^[a-z0-9_-]+$/),
  image: z.string().optional(),
  href: z.string().optional(),
  buttonLabel: z.string().optional(),
  buttonHref: z.string().optional(),
});

export const servicesProductCatalogDataSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  filters: z.array(servicesCatalogFilterSchema).min(1),
  products: z.array(servicesCatalogProductSchema).min(1),
});

export const servicesPageCtaDataSchema = z.object({
  title: z.union([z.string(), z.array(z.string()).min(1)]),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
});

const servicesActionSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const servicesConsultingHeroDataSchema = z.object({
  badge: z.string(),
  title: z.string(),
  description: z.string(),
  backgroundImage: z.string().optional(),
  primaryAction: servicesActionSchema,
  secondaryAction: servicesActionSchema,
});

const servicesConsultingCardSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  features: z.array(z.string()).min(1).max(6),
});

export const servicesConsultingGridDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  cards: z.array(servicesConsultingCardSchema).min(1).max(8),
});

export const servicesConsultingCtaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryAction: servicesActionSchema,
  secondaryAction: servicesActionSchema,
});

const servicesStatItemSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export const servicesStatsDataSchema = z.object({
  stats: z.array(servicesStatItemSchema).min(1).max(6),
});

const doctorsFilterSchema = z.object({
  id: z.string(),
  label: z.string(),
});

const doctorsProfileSchema = z.object({
  name: z.string(),
  specialtyLabel: z.string(),
  specialtyFilterId: z.string(),
  credentials: z.string(),
  location: z.string(),
  rating: z.string(),
  image: z.string().optional(),
  profileHref: z.string().optional(),
});

export const doctorsDirectoryDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  searchPlaceholder: z.string().optional(),
  viewProfileLabel: z.string().optional(),
  loadMoreLabel: z.string().optional(),
  initialVisibleCount: z.number().int().min(1).optional(),
  loadMoreStep: z.number().int().min(1).optional(),
  filters: z.array(doctorsFilterSchema).min(1),
  doctors: z.array(doctorsProfileSchema).min(1),
});

const propertyBadgeSchema = z.object({
  label: z.string(),
  variant: z.enum(["sale", "featured", "new", "reduced", "exclusive"]),
});

const propertyTypeFilterSchema = z.object({
  id: z.string(),
  label: z.string(),
});

const propertySortOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
});

const propertyAmenitySchema = z.object({
  icon: z.string().optional(),
  label: z.string(),
});

const propertyAgentSchema = z.object({
  name: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
});

const propertyMarketInsightSchema = z.object({
  title: z.string().optional(),
  text: z.string().optional(),
  progressPercent: z.number().min(0).max(100).optional(),
});

const propertyLocationDetailSchema = z.object({
  address: z.string().optional(),
  mapImage: z.string().optional(),
  mapEmbedUrl: z.string().optional(),
  pinLabel: z.string().optional(),
  distances: z.string().optional(),
  mapsUrl: z.string().optional(),
});

export const propertyListingSchema = z.object({
  name: z.string(),
  location: z.string(),
  price: z.string(),
  priceValue: z.number().optional(),
  propertyType: z.string(),
  beds: z.number(),
  baths: z.number(),
  sqft: z.number(),
  parking: z.number().optional(),
  image: z.string().optional(),
  badges: z.array(propertyBadgeSchema).min(1),
  slug: z.string().optional(),
  detailHref: z.string().optional(),
  sortOrder: z.number().optional(),
  address: z.string().optional(),
  bedsLabel: z.string().optional(),
  bathsLabel: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  description: z.string().optional(),
  descriptionFull: z.string().optional(),
  amenities: z.array(propertyAmenitySchema).optional(),
  agent: propertyAgentSchema.optional(),
  propertyId: z.string().optional(),
  listedAgo: z.string().optional(),
  marketInsight: propertyMarketInsightSchema.optional(),
  locationDetail: propertyLocationDetailSchema.optional(),
  ctaContactHref: z.string().optional(),
  ctaCallHref: z.string().optional(),
  ctaTourHref: z.string().optional(),
});

export const propertiesDirectoryDataSchema = z.object({
  breadcrumbHomeLabel: z.string().optional(),
  breadcrumbHomeHref: z.string().optional(),
  breadcrumbCurrentLabel: z.string().optional(),
  title: z.string(),
  description: z.string(),
  resultsPrefix: z.string().optional(),
  resultsOfLabel: z.string().optional(),
  resultsSuffix: z.string().optional(),
  catalogTotalCount: z.number().int().min(1).optional(),
  sortLabel: z.string().optional(),
  sortOptions: z.array(propertySortOptionSchema).min(1),
  filtersTitle: z.string().optional(),
  clearAllLabel: z.string().optional(),
  locationLabel: z.string().optional(),
  locationPlaceholder: z.string().optional(),
  priceRangeLabel: z.string().optional(),
  priceMinPlaceholder: z.string().optional(),
  priceMaxPlaceholder: z.string().optional(),
  propertyTypeLabel: z.string().optional(),
  propertyTypes: z.array(propertyTypeFilterSchema).min(1),
  bedroomsLabel: z.string().optional(),
  perPage: z.number().int().min(1).optional(),
  locationIcon: z.string().optional(),
  bedsIcon: z.string().optional(),
  bathsIcon: z.string().optional(),
  areaIcon: z.string().optional(),
  parkingIcon: z.string().optional(),
  properties: z.array(propertyListingSchema).min(1),
});

const investmentStatSchema = z.object({
  label: z.string(),
  value: z.string(),
  trend: z.string(),
  trendIcon: z.enum(["up", "globe"]).optional(),
});

export const investmentAdvisoryDataSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  ctaLabel: z.string(),
  ctaHref: z.string(),
  image: z.string().optional(),
  stats: z.array(investmentStatSchema).min(1),
});

const investmentChartPointSchema = z.object({
  label: z.string(),
  value: z.number(),
});

const investmentInsightCardSchema = z.object({
  title: z.string(),
  badge: z.string(),
  badgeVariant: z.enum(["positive", "neutral"]).optional(),
  mainValue: z.string(),
  chartType: z.enum(["line", "bar"]),
  points: z.array(investmentChartPointSchema).min(1),
});

export const investmentMarketInsightsDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  cards: z.array(investmentInsightCardSchema).min(1),
});

const investmentRoiItemSchema = z.object({
  category: z.string(),
  title: z.string(),
  yieldLabel: z.string(),
  image: z.string().optional(),
  href: z.string().optional(),
});

export const investmentRoiOpportunitiesDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  items: z.array(investmentRoiItemSchema).min(1),
});

const investmentStrategyItemSchema = z.object({
  icon: z.enum(["shield", "growth", "rocket"]),
  title: z.string(),
  description: z.string(),
});

export const investmentStrategiesDataSchema = z.object({
  title: z.string(),
  items: z.array(investmentStrategyItemSchema).min(1),
  ctaAvatars: z.array(z.string()).optional(),
  ctaText: z.string(),
  ctaButtonLabel: z.string(),
  ctaButtonHref: z.string(),
});

const appointmentServiceSchema = z.object({
  id: z.string(),
  title: z.string(),
  duration: z.string(),
  price: z.string(),
  icon: z.string().optional(),
});

export const appointmentBookingDataSchema = z.object({
  breadcrumbSteps: z.array(z.string()).optional(),
  title: z.string(),
  description: z.string(),
  step1Title: z.string().optional(),
  step2Title: z.string().optional(),
  step3Title: z.string().optional(),
  timezoneNote: z.string().optional(),
  availableSlotsLabel: z.string().optional(),
  firstNameLabel: z.string().optional(),
  lastNameLabel: z.string().optional(),
  emailLabel: z.string().optional(),
  phoneLabel: z.string().optional(),
  phonePlaceholder: z.string().optional(),
  reasonLabel: z.string().optional(),
  confirmButtonLabel: z.string().optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
  services: z.array(appointmentServiceSchema).min(1),
  timeSlots: z.array(z.string()).min(1),
});

const servicesRegulatoryCertSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
});

const servicesRegulatoryStandardSchema = z.object({
  deviceCategory: z.string(),
  standard: z.string(),
  status: z.string(),
});

export const servicesRegulatoryDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  certifications: z.array(servicesRegulatoryCertSchema).min(1),
  tableTitle: z.string(),
  standards: z.array(servicesRegulatoryStandardSchema).min(1),
});

const servicesFooterLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const servicesFooterDataSchema = z.object({
  brand: z.string(),
  description: z.string(),
  solutionsTitle: z.string(),
  solutionLinks: z.array(servicesFooterLinkSchema).min(1),
  contactTitle: z.string(),
  phone: z.string(),
  email: z.string(),
  location: z.string(),
  newsletterTitle: z.string(),
  emailPlaceholder: z.string().optional(),
  subscribeLabel: z.string().optional(),
  copyright: z.string(),
});

const clientsHeroCertSchema = z.object({
  label: z.string(),
});

export const clientsPageHeroDataSchema = z.object({
  badge: z.string(),
  titleLead: z.string(),
  titleHighlight: z.string(),
  titleAfter: z.string(),
  description: z.string(),
  backgroundImage: z.string().optional(),
  certifications: z.array(clientsHeroCertSchema).min(1),
});

const clientsSectorCardSchema = z.object({
  layout: z.enum(["featured", "standard"]),
  variant: z.enum(["light", "dark"]),
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  bullets: z.array(z.string()).optional(),
  image: z.string().optional(),
  showFamilyDecor: z.boolean().optional(),
});

export const clientsSectorsDataSchema = z.object({
  title: z.string(),
  titleAccent: z.string().optional(),
  cards: z.array(clientsSectorCardSchema).min(1),
});

const clientsComplianceBadgeSchema = z.object({
  label: z.string(),
});

const clientsComplianceCertSchema = z.object({
  icon: z.string(),
  label: z.string(),
});

export const clientsComplianceDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  approvalBadges: z.array(clientsComplianceBadgeSchema).min(1),
  certifications: z.array(clientsComplianceCertSchema).min(1),
});

const clientsTrustedLogoSchema = z.object({
  src: z.string(),
  alt: z.string().optional(),
});

export const clientsTrustedByDataSchema = z.object({
  title: z.string(),
  logos: z.array(clientsTrustedLogoSchema).min(1),
});

const clientsCtaActionSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const clientsPartnerCtaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryAction: clientsCtaActionSchema,
  secondaryAction: clientsCtaActionSchema,
});

const productsCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string().optional(),
});

export const productsCatalogShowcaseDataSchema = z.object({
  badge: z.string(),
  titleLead: z.string(),
  titleHighlight: z.string(),
  description: z.string(),
  featured: productsCardSchema.extend({
    linkLabel: z.string(),
  }),
  equipment: productsCardSchema.extend({
    buttonLabel: z.string(),
  }),
  surgical: productsCardSchema,
  consumables: productsCardSchema.extend({
    linkLabel: z.string(),
  }),
  secondaryBanner: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().optional(),
    tags: z.array(z.string()).min(1),
  }),
  quality: z.object({
    title: z.string(),
    description: z.string(),
    certifications: z.array(z.string()).min(1),
  }),
});

const productsFooterLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const productsFooterDataSchema = z.object({
  brand: z.string(),
  copyright: z.string(),
  links: z.array(productsFooterLinkSchema).min(1),
});

export const investmentDataSchema = z.object({
  id: z.string().optional(),
  heading: z.array(z.string()).min(1),
  items: z
    .array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    )
    .min(1),
  quoteText: z.string(),
  quoteAuthor: z.string(),
  quoteRole: z.string(),
});

export const clientLogosDataSchema = z.object({
  eyebrow: z.string(),
  logos: z.array(z.string()).min(1),
});

export const ctaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  action: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
});

export const contactDataSchema = z.object({
  headline: z.string(),
  subtext: z.string(),
});

export const contactHeroDataSchema = z.object({
  title: z.array(z.string()),
  description: z.string(),
  stat: z.string(),
  backgroundImage: z.string(),
});

export const industriesHeroDataSchema = z.object({
  badge: z.string(),
  title: z.array(z.string()).min(1),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
});

const industriesGridItemSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});

export const industriesGridDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  items: z.array(industriesGridItemSchema).min(1),
  partnerCard: z.object({
    title: z.string(),
    description: z.string(),
    href: z.string(),
  }),
});

export const industriesCtaDataSchema = z.object({
  title: z.array(z.string()).min(1),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
});

const contactInfoItemSchema = z.object({
  title: z.string(),
  lines: z.array(z.string()),
  icon: z.string(),
});

const contactDepartmentSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  email: z.string(),
});

const contactFormFieldsSchema = z.object({
  departmentHeading: z.string().optional(),
  firstNameLabel: z.string().optional(),
  firstNamePlaceholder: z.string().optional(),
  lastNameLabel: z.string().optional(),
  lastNamePlaceholder: z.string().optional(),
  fullNameLabel: z.string().optional(),
  fullNamePlaceholder: z.string().optional(),
  companyLabel: z.string().optional(),
  companyPlaceholder: z.string().optional(),
  workEmailLabel: z.string().optional(),
  workEmailPlaceholder: z.string().optional(),
  phoneLabel: z.string().optional(),
  phonePlaceholder: z.string().optional(),
  interestLabel: z.string().optional(),
  interestPlaceholder: z.string().optional(),
  messageLabel: z.string().optional(),
  messagePlaceholder: z.string().optional(),
  disclaimerText: z.string().optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

const contactHqItemSchema = z.object({
  icon: z.string(),
  label: z.string().optional(),
  value: z.string().optional(),
  note: z.string().optional(),
  lines: z.array(z.string()).optional(),
});

const contactEmergencySchema = z.object({
  badge: z.string().optional(),
  title: z.string().optional(),
  text: z.string().optional(),
  buttonLabel: z.string().optional(),
  buttonHref: z.string().optional(),
});

const contactHoursRowSchema = z.object({
  days: z.string(),
  hours: z.string(),
});

const contactLocationMatrixSchema = z.object({
  label: z.string().optional(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  mapImage: z.string().optional(),
  mapEmbedUrl: z.string().optional(),
  linkLabel: z.string().optional(),
  linkHref: z.string().optional(),
});

const contactSocialLinkSchema = z.object({
  platform: z.string(),
  href: z.string(),
});

export const contactInquiryDataSchema = z.object({
  heroEyebrow: z.string().optional(),
  heroTitle: z.string().optional(),
  heroDescription: z.string().optional(),
  heroBackgroundImage: z.string().optional(),
  heroTitleLines: z.array(z.string()).optional(),
  heroSideCopy: z.string().optional(),
  submitLabel: z.string().optional(),
  hqHeading: z.string().optional(),
  officeDescription: z.string().optional(),
  hqContacts: z.array(contactHqItemSchema).optional(),
  followUsHeading: z.string().optional(),
  socialLinks: z.array(contactSocialLinkSchema).optional(),
  emergency: contactEmergencySchema.optional(),
  hoursHeading: z.string().optional(),
  hoursRows: z.array(contactHoursRowSchema).optional(),
  complianceText: z.string().optional(),
  locationMatrix: contactLocationMatrixSchema.optional(),
  formFields: contactFormFieldsSchema.optional(),
  formTitle: z.string().optional(),
  formDescription: z.string().optional(),
  inquiryOptions: z.array(z.string()).optional(),
  officeHeading: z.string().optional(),
  officeItems: z.array(contactInfoItemSchema).optional(),
  departmentContacts: z.array(contactDepartmentSchema).optional(),
  mapImage: z.string().optional(),
  mapLabelTitle: z.string().optional(),
  mapLabelSubtitle: z.string().optional(),
});
export const serviceHeroDataSchema = z.object({
  title: z.array(z.string()).min(1),
  description: z.string(),
});

export const aboutHeroDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string().optional(),
  titleLead: z.string().optional(),
  titleHighlight: z.string().optional(),
  titleAfter: z.string().optional(),
  titleLines: z.array(z.string()).min(1).optional(),
  titleAccent: z.string().optional(),
  titleMain: z.string().optional(),
  sideCopy: z.string().optional(),
  description: z.string().optional(),
  stats: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
      }),
    )
    .optional(),
  highlights: z
    .array(
      z.object({
        title: z.string(),
        subtitle: z.string(),
        accent: z.enum(["teal", "blue"]).optional(),
      }),
    )
    .optional(),
  quote: z.string().optional(),
  quoteAttribution: z.string().optional(),
  image: z.string().optional(),
  backgroundImage: z.string().optional(),
  primaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
  secondaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
});

const aboutMissionCardSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string().optional(),
  bullets: z.array(z.string()).optional(),
});

export const aboutMissionDataSchema = z.object({
  sectionTitle: z.string().optional(),
  sectionDescription: z.string().optional(),
  cards: z.array(aboutMissionCardSchema).min(1).optional(),
  label: z.string().optional(),
  headlineLead: z.string().optional(),
  headlineBold: z.string().optional(),
  description: z.string().optional(),
  pillars: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
      }),
    )
    .optional(),
});

export const aboutLeadershipDataSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  viewAllLabel: z.string().optional(),
  viewAllHref: z.string().optional(),
  asideLabel: z.string().optional(),
  members: z
    .array(
      z.object({
        name: z.string(),
        role: z.string(),
        bio: z.string().optional(),
        image: z.string().optional(),
        accent: z.string().optional(),
      }),
    )
    .min(1),
});

const aboutRegulatoryItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

const aboutAccreditationSchema = z.object({
  icon: z.string(),
  label: z.string(),
});

export const aboutRegulatoryDataSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  accreditations: z.array(aboutAccreditationSchema).min(1).optional(),
  mohapLogo: z.string().optional(),
  isoLine1: z.string().optional(),
  isoLine2: z.string().optional(),
  guaranteeTitle: z.string().optional(),
  guaranteeText: z.string().optional(),
  items: z.array(aboutRegulatoryItemSchema).min(1).optional(),
  badge: z.string().optional(),
  stats: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
      }),
    )
    .optional(),
  cardTitle: z.string().optional(),
  cardItems: z.array(z.string()).optional(),
});

const aboutInquiryContactSchema = z.object({
  icon: z.enum(["phone", "mail", "clock"]),
  label: z.string(),
  value: z.string(),
  note: z.string().optional(),
});

const aboutInquiryMapSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  mapImage: z.string().optional(),
  linkHref: z.string().optional(),
});

const aboutInquiryFormFieldsSchema = z.object({
  fullNameLabel: z.string().optional(),
  fullNamePlaceholder: z.string().optional(),
  emailLabel: z.string().optional(),
  emailPlaceholder: z.string().optional(),
  facilityLabel: z.string().optional(),
  facilityPlaceholder: z.string().optional(),
  departmentLabel: z.string().optional(),
  departmentPlaceholder: z.string().optional(),
  requestTypeLabel: z.string().optional(),
  messageLabel: z.string().optional(),
  messagePlaceholder: z.string().optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

export const aboutInquiryDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  submitLabel: z.string().optional(),
  contactCardTitle: z.string().optional(),
  requestOptions: z.array(z.string()).min(1).optional(),
  contacts: z.array(aboutInquiryContactSchema).min(1).optional(),
  map: aboutInquiryMapSchema.optional(),
  formFields: aboutInquiryFormFieldsSchema.optional(),
});

const aboutFooterLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const aboutFooterDataSchema = z.object({
  brand: z.string(),
  description: z.string(),
  productsTitle: z.string().optional(),
  productLinks: z.array(aboutFooterLinkSchema).min(1).optional(),
  inquiriesTitle: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  headquartersTitle: z.string().optional(),
  location: z.string().optional(),
  copyright: z.string(),
});

const aboutOverviewStatSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export const aboutOverviewDataSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  subDescription: z.string().optional(),
  stats: z.array(aboutOverviewStatSchema).min(2),
  images: z.array(z.string()).min(1),
});

const aboutContentCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  iconImage: z.string().optional(),
  accentColor: z.string(),
});

export const aboutVisionMissionDataSchema = z.object({
  items: z.array(aboutContentCardSchema).min(1),
  vision: z
    .object({
      eyebrow: z.string().optional(),
      title: z.string(),
      quote: z.string(),
      badge: z.string(),
      action: z
        .object({
          label: z.string(),
          href: z.string(),
        })
        .optional(),
    })
    .optional(),
});

const aboutFrameworkPillarSchema = z.object({
  letter: z.string(),
  title: z.string(),
  description: z.string(),
});

export const aboutFrameworkDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  pillars: z.array(aboutFrameworkPillarSchema).min(1),
});

const aboutAdvantagePointSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const aboutAdvantageDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.union([z.array(z.string()), z.string()]),
  description: z.string().optional(),
  points: z.union([z.array(z.string()), z.array(aboutAdvantagePointSchema)]),
  image: z.string().optional(),
  secondaryImage: z.string().optional(),
});

const aboutValueItemSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  iconImage: z.string().optional(),
});

export const aboutValuesDataSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  region: z.string().optional(),
  items: z.array(aboutValueItemSchema).min(1),
  reach: z
    .object({
      title: z.string(),
      image: z.string(),
      metrics: z
        .array(
          z.object({
            value: z.string(),
            label: z.string(),
          }),
        )
        .min(4),
    })
    .optional(),
});
export const aboutCtaDataSchema = z.object({
  title: z.union([z.string(), z.array(z.string()).min(1)]),
  description: z.string(),
  emailPlaceholder: z.string().optional(),
  subscribeLabel: z.string().optional(),
  successMessage: z.string().optional(),
  primaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
  secondaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
});

const researchPillarSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  project: z.string(),
});

const researchMetricSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export const researchHubDataSchema = z.object({
  heroBadge: z.string(),
  heroTitleLines: z.array(z.string()).min(1),
  heroDescription: z.string(),
  heroPrimaryAction: z.object({ label: z.string(), href: z.string() }),
  heroSecondaryAction: z.object({ label: z.string(), href: z.string() }),
  heroImage: z.string(),
  overviewTitle: z.string(),
  overviewDescription: z.string(),
  overviewPoints: z.array(z.string()).min(1),
  overviewImage: z.string(),
  pillarsTitle: z.string(),
  pillars: z.array(researchPillarSchema).min(3),
  metrics: z.array(researchMetricSchema).min(4),
  simulationTitle: z.string(),
  simulationDescription: z.string(),
  accuracyLabel: z.string(),
  accuracyValue: z.string(),
  velocityLabel: z.string(),
  velocityValue: z.string(),
  simulationImage: z.string(),
});

const sectionDataValidators: Record<string, z.ZodType<unknown>> = {
  hero: heroDataSchema,
  intro: introDataSchema,
  services: servicesDataSchema,
  servicesGrid: servicesGridDataSchema,
  servicesAccordion: servicesAccordionDataSchema,
  servicesCTA: servicesCtaDataSchema,
  servicesLicensing: servicesLicensingDataSchema,
  coursesCatalog: coursesCatalogDataSchema,
  whyChoose: whyChooseDataSchema,
  investment: investmentDataSchema,
  clientLogos: clientLogosDataSchema,
  cta: ctaDataSchema,
  contact: contactDataSchema,
  contactHero: contactHeroDataSchema,
  contactInquiry: contactInquiryDataSchema,
  servicesHero: serviceHeroDataSchema,
  industriesHero: industriesHeroDataSchema,
  industriesGrid: industriesGridDataSchema,
  industriesCta: industriesCtaDataSchema,
  homeIncubationHighlight: homeIncubationHighlightDataSchema,
  incubation: incubationDataSchema,
  globalStandards: globalStandardsDataSchema,
  homeAbout: homeAboutDataSchema,
  homeServicesGrid: homeServicesGridDataSchema,
  homeSpecialists: homeSpecialistsDataSchema,
  homeProductCategories: homeProductCategoriesDataSchema,
  homeTrustedBy: homeTrustedByDataSchema,
  homeQuickInquiry: homeQuickInquiryDataSchema,
  homeWhyChoose: homeWhyChooseDataSchema,
  homeTestimonials: homeTestimonialsDataSchema,
  servicesPageHero: servicesPageHeroDataSchema,
  servicesCapabilityCards: servicesCapabilityCardsDataSchema,
  servicesSpecialized: servicesSpecializedDataSchema,
  servicesProductCatalog: servicesProductCatalogDataSchema,
  servicesPageCta: servicesPageCtaDataSchema,
  servicesConsultingHero: servicesConsultingHeroDataSchema,
  servicesConsultingGrid: servicesConsultingGridDataSchema,
  servicesConsultingCta: servicesConsultingCtaDataSchema,
  servicesStats: servicesStatsDataSchema,
  doctorsDirectory: doctorsDirectoryDataSchema,
  propertiesDirectory: propertiesDirectoryDataSchema,
  investmentAdvisory: investmentAdvisoryDataSchema,
  investmentMarketInsights: investmentMarketInsightsDataSchema,
  investmentRoiOpportunities: investmentRoiOpportunitiesDataSchema,
  investmentStrategies: investmentStrategiesDataSchema,
  appointmentBooking: appointmentBookingDataSchema,
  servicesRegulatory: servicesRegulatoryDataSchema,
  servicesFooter: servicesFooterDataSchema,
  clientsPageHero: clientsPageHeroDataSchema,
  clientsSectors: clientsSectorsDataSchema,
  clientsCompliance: clientsComplianceDataSchema,
  clientsTrustedBy: clientsTrustedByDataSchema,
  clientsPartnerCta: clientsPartnerCtaDataSchema,
  productsCatalogShowcase: productsCatalogShowcaseDataSchema,
  productsFooter: productsFooterDataSchema,
  aboutHero: aboutHeroDataSchema,
  aboutOverview: aboutOverviewDataSchema,
  aboutIntro: aboutOverviewDataSchema,
  aboutMission: aboutMissionDataSchema,
  aboutLeadership: aboutLeadershipDataSchema,
  aboutRegulatory: aboutRegulatoryDataSchema,
  aboutInquiry: aboutInquiryDataSchema,
  aboutFooter: aboutFooterDataSchema,
  aboutVisionMission: aboutVisionMissionDataSchema,
  aboutFramework: aboutFrameworkDataSchema,
  aboutAdvantage: aboutAdvantageDataSchema,
  aboutValues: aboutValuesDataSchema,
  aboutCTA: aboutCtaDataSchema,
  researchHub: researchHubDataSchema,
  projectsHero: projectsHeroDataSchema,
  projectsGrid: projectsGridDataSchema,
  projectsIntegrity: projectsIntegrityDataSchema,
  projectsPartners: projectsPartnersDataSchema,
};

export function parseSectionData(type: string, data: unknown): unknown {
  const normalizedType =
    type === "industrieshero"
      ? "industriesHero"
      : type === "industriesgrid"
        ? "industriesGrid"
        : type === "industriescta"
          ? "industriesCta"
          : type === "servicesgrid"
            ? "servicesGrid"
            : type === "servicesaccordion"
              ? "servicesAccordion"
              : type === "servicescta"
                ? "servicesCTA"
                : type === "serviceslicensing"
                  ? "servicesLicensing"
                  : type === "projectshero"
                    ? "projectsHero"
                    : type === "projectsgrid"
                      ? "projectsGrid"
                      : type === "projectsintegrity"
                        ? "projectsIntegrity"
                        : type === "projectspartners"
                          ? "projectsPartners"
                          : type === "aboutoverview"
                          ? "aboutOverview"
                          : type;
  if (!SECTION_TYPES.includes(normalizedType as SectionType)) {
    throw new Error(`Unknown section type: ${type}`);
  }
  const schema = sectionDataValidators[normalizedType];
  if (!schema) {
    throw new Error(`Unknown section type: ${type}`);
  }
  return schema.parse(data);
}

export const siteGlobalPayloadSchema = z.object({
  headerBrand: z.string().optional(),
  navItems: z.array(navItemSchema),
  footerColumns: z.array(
    z.union([footerLinkColumnSchema, footerContactColumnSchema, footerBodyColumnSchema]),
  ),
  footerMeta: z.object({
    brand: z.string(),
    description: z.string(),
    social: z.array(
      z.union([
        z.string(),
        z.object({
          label: z.string(),
          href: z.string(),
          icon: z.string().optional(),
        }),
      ]),
    ),
    copyright: z.string(),
    legalTitle: z.string().optional(),
    legal: z.array(
      z.union([z.string(), z.object({ label: z.string(), href: z.string() })]),
    ),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
  }),
  logoSrc: z.string().optional(),
  faviconSrc: z.string().optional(),
  featureFlags: z.record(z.string(), z.boolean()).optional(),
  seoDefaults: z
    .object({
      defaultTitle: z.string().optional(),
      defaultDescription: z.string().optional(),
    })
    .optional(),
  applyNowModal: applyNowModalSchema.optional(),
  headerActions: z
    .object({
      contactLabel: z.string().optional(),
      inquireLabel: z.string().optional(),
      inquireHref: z.string().optional(),
    })
    .optional(),
});

export type SiteGlobalPayload = z.infer<typeof siteGlobalPayloadSchema>;
