import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short product name used in cards and navigation. */
      name: z.string(),
      summary: z.string().max(200),
      client: z.string(),
      role: z.string(),
      status: z.string().optional(),
      stack: z.array(z.string()).min(1),
      liveUrl: z.string().url().optional(),
      /** Outcomes; entries with a `value` render as headline metrics. */
      outcomes: z
        .array(z.object({ value: z.string().optional(), label: z.string() }))
        .min(1),
      /** Optional screenshot, processed to AVIF/WebP by astro:assets. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      order: z.number().int(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { work };
