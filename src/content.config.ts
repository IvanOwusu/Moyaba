import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    tag: z.string(),
    excerpt: z.string(),
    date: z.string().optional(),
    order: z.number().optional().default(99),
    draft: z.boolean().optional().default(false),
  }),
});

const programmes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/programmes" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    accent: z.enum(["education", "hospitality", "agriculture", "energy", "integrated"]),
  }),
});

export const collections = { news, programmes };
