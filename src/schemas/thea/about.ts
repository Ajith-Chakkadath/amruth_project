import { z } from "zod";

export const aboutHeroDataSchema = z.object({
  eyebrow: z.string().max(40).optional(),
  titleLead: z.string().max(40).optional(),
  titleHighlight: z.string().max(40).optional(),
  titleAfter: z.string().max(40).optional(),
  titleLines: z.array(z.string().max(40)).min(1).optional(),
  /** @deprecated Legacy fields */
  titleAccent: z.string().max(40).optional(),
  titleMain: z.string().max(40).optional(),
  sideCopy: z.string().max(200).optional(),
  description: z.string().max(500).optional(),
  highlights: z
    .array(
      z.object({
        title: z.string().max(25),
        subtitle: z.string().max(60),
        accent: z.enum(["teal", "blue"]).optional(),
      }),
    )
    .optional(),
  quote: z.string().max(160).optional(),
  quoteAttribution: z.string().max(60).optional(),
  image: z.string().optional(),
  backgroundImage: z.string().optional(),
});

const aboutMissionCardSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string().optional(),
  bullets: z.array(z.string()).optional(),
});

export const aboutMissionDataSchema = z.object({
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
  asideLabel: z.string().optional(),
  members: z
    .array(
      z.object({
        name: z.string(),
        role: z.string(),
        bio: z.string(),
        image: z.string().optional(),
      }),
    )
    .min(1),
});

const aboutRegulatoryItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

export const aboutRegulatoryDataSchema = z.object({
  title: z.string(),
  description: z.string(),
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
  subDescription: z.string(),
  stats: z.array(aboutOverviewStatSchema).min(2),
  images: z.array(z.string()).min(2),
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

export const aboutAdvantageDataSchema = z.object({
  eyebrow: z.string(),
  title: z.array(z.string()),
  description: z.string(),
  points: z.array(z.string()),
  image: z.string(),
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
  title: z.array(z.string()).min(1),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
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
