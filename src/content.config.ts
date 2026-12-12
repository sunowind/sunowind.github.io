import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

export const collections = {
  blog: defineCollection({
    loader: glob({
      base: './src/content/blog',
      pattern: '**/*.md',
      // Keep source files distinct until we can report both conflicting paths.
      generateId: ({ entry }) => entry,
    }),
    schema: z.object({
      title: z.string().trim().min(1),
      slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      date: z.union([z.iso.date(), z.iso.datetime({ offset: true })]),
      draft: z.boolean().default(false),
    }),
  }),
}
