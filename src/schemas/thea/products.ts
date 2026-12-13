import { z } from "zod";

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
    linkHref: z.string().optional(),
  }),
  equipment: productsCardSchema.extend({
    buttonLabel: z.string(),
  }),
  surgical: productsCardSchema,
  consumables: productsCardSchema.extend({
    linkLabel: z.string(),
    linkHref: z.string().optional(),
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
