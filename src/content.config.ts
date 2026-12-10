// https://docs.astro.build/en/guides/content-collections/#defining-collections

import { z, defineCollection } from "astro:content";
import { docsSchema } from "@astrojs/starlight/schema";
import { glob } from "astro/loaders";

// Portfolio projects ("products" is the ScrewFast collection name; rename later).
// Files starting with "_" are ignored by the loader (old template entries are kept that way).
const service = z.enum(["Web design", "Branding", "Development"]);

const productsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/products",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // client or project name
      summary: z.string(), // one-line outcome, shown on cards and the hero
      order: z.number(), // sort order on /portfolio (1 = first)
      draft: z.boolean().default(false), // drafts show in `astro dev` only
      featured: z.boolean().default(false), // full-width flagship card
      year: z.string().optional(),
      industry: z.string(),
      services: z.array(service).min(1),
      role: z.string(), // e.g. "Solo: design + build" or "Team: UI lead"
      platform: z.string().optional(),
      timeline: z.string().optional(),
      liveUrl: z.string().url().optional(),
      cardImage: image(),
      cardImageAlt: z.string(),
      heroImage: image(),
      heroImageAlt: z.string(),
      problem: z.string(),
      processTitle: z.string().default("How it came together"),
      process: z
        .array(z.object({ title: z.string(), body: z.string() }))
        .default([]),
      build: z.string().optional(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            tall: z.boolean().default(false), // long page screenshot, shown in a scrolling frame
          }),
        )
        .default([]),
      outcomes: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),
      quote: z
        .object({
          text: z.string(),
          author: z.string(),
          role: z.string().optional(),
        })
        .optional(),
    }),
});

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      contents: z.array(z.string()).optional(),
      author: z.string(),
      role: z.string().optional(),
      authorImage: image(),
      authorImageAlt: z.string(),
      pubDate: z.date(),
      cardImage: image(),
      cardImageAlt: z.string(),
      readTime: z.number(),
      tags: z.array(z.string()).optional(),
    }),
});

const insightsCollection = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: "./src/content/insights",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      cardImage: image(),
      cardImageAlt: z.string(),
    }),
});

const servicesCollection = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/services",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    promise: z.string(),
    facts: z.array(z.string()),
    included: z.array(z.string()),
    caseStudies: z.array(z.string()).default([]),
    priceFrom: z.string().optional(),
    timeline: z.string().optional(),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
    related: z.array(z.string()).default([]),
    phase: z.number().default(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  docs: defineCollection({ schema: docsSchema() }),
  products: productsCollection,
  blog: blogCollection,
  insights: insightsCollection,
  services: servicesCollection,
};
