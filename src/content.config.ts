import { defineCollection } from "astro:content";
import { glob, type Loader } from "astro/loaders";
import { z } from "astro/zod";

// An empty or year-only date coerces to 1970 instead of failing
const date = z.coerce
  .date()
  .min(new Date("2000-01-01"), "Write a full date, such as Dec 7, 2021");

const blog = defineCollection({
  loader: draftable("./src/content/blog"),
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
  loader: draftable("./src/content/projects"),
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

// Loads drafts only in `astro dev`, the one command that passes a watcher, so
// no page or image of a draft can reach a build. import.meta.env.DEV is not
// enough: it is also true in a build with NODE_ENV=development.
function draftable(base: string): Loader {
  const loader = glob({ pattern: "**/*.{md,mdx}", base });
  return {
    ...loader,
    load: async (context) => {
      await loader.load(context);
      if (context.watcher) return;
      for (const [id, { data }] of context.store.entries()) {
        if (data.draft) context.store.delete(id);
      }
    },
  };
}

export const collections = { blog, work, projects };
