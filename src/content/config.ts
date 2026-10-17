import { SITE } from "@config";
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      title: z.string(),
      postSlug: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image()
        .refine(img => img.width >= 1200 && img.height >= 630, {
          message: "OpenGraph image must be at least 1200 X 630 pixels!",
        })
        .or(z.string())
        .optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
    }),
});

const projects = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageFit: z.enum(["cover", "contain"]).default("cover"),
      link: z.string().url().optional(),
      github: z
        .string()
        .regex(/^[\w.-]+\/[\w.-]+$/, "Use the form owner/repo")
        .optional(),
      // KiCad files in the github repo, opened in KiCanvas
      kicad: z
        .object({
          ref: z.string().default("main"),
          schematic: z.string().optional(),
          pcb: z.string().optional(),
        })
        .optional(),
      order: z.number().default(0),
      draft: z.boolean().optional(),
    }),
});

export const collections = { blog, projects };
