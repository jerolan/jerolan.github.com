import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const nonempty = z.string().trim().min(1);
const coverSource = nonempty
  .refine(
    (src) => src.split("/").every((part) => /^[\w. -]+$/.test(part) && part !== "." && part !== ".."),
    "Use a path relative to public/images/",
  );

const articleSchema = z.object({
  title: nonempty,
  excerpt: nonempty,
  date: z.union([z.iso.date(), z.iso.datetime({ offset: true })]).pipe(z.coerce.date()),
  author: nonempty.optional(),
  cover: z.object({
    src: coverSource,
    alt: nonempty,
  }),
});

const posts = defineCollection({
  loader: glob({
    base: "./data",
    pattern: "*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: articleSchema,
});

const translations = defineCollection({
  loader: glob({
    base: "./data/en",
    pattern: "*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: articleSchema.extend({
    translationOf: reference("posts"),
  }),
});

export const collections = { posts, translations };
