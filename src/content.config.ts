import { SITE } from "@config";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      title: z.string(),
      postSlug: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      // Size is checked in PostDetails.astro
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageFit: z.enum(["cover", "contain"]).default("cover"),
      link: z.url().optional(),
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
