import { z } from "zod";
import { safeHrefSchema } from "./common";

export const aboutHeroDataSchema = z.object({
  eyebrow: z.string().optional(),
  titleLines: z.array(z.string()).min(1).optional(),
  /** @deprecated Legacy fields — use titleLines in admin */
  titleAccent: z.string().optional(),
  titleMain: z.string().optional(),
  sideCopy: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  backgroundImage: z.string().optional(),
});

export const aboutMissionDataSchema = z.object({
  label: z.string(),
  headlineLead: z.string(),
  headlineBold: z.string(),
  description: z.string(),
  pillars: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
      }),
    )
    .min(2),
});

export const aboutLeadershipDataSchema = z.object({
  title: z.string(),
  asideLabel: z.string(),
  members: z
    .array(
      z.object({
        name: z.string(),
        role: z.string(),
        bio: z.string(),
        image: z.string(),
        imageAlt: z.string().optional(),
      }),
    )
    .min(1),
});

export const aboutRegulatoryDataSchema = z.object({
  badge: z.string(),
  title: z.string(),
  description: z.string(),
  stats: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
      }),
    )
    .min(2),
  cardTitle: z.string(),
  cardItems: z.array(z.string()).min(1),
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
          href: safeHrefSchema,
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
  primaryAction: z.object({ label: z.string(), href: safeHrefSchema }),
  secondaryAction: z.object({ label: z.string(), href: safeHrefSchema }),
});

