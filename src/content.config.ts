import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// An empty or year-only date coerces to 1970 instead of failing
const date = z.coerce
  .date()
  .min(new Date("2000-01-01"), "Write a full date, such as Dec 7, 2021");

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    date,
    draft: z.boolean().optional(),
    slug: z.string().optional(), // Overrides the URL that comes from the file name
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.strictObject({
    company: z.string(),
    role: z.string(),
    dateStart: date,
    dateEnd: z.union([z.literal("Current"), date]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    date,
    draft: z.boolean().optional(),
    slug: z.string().optional(), // Overrides the URL that comes from the file name
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
  }),
});

export const collections = { blog, work, projects };
