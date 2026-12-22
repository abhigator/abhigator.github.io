import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema,
    }),
    gallery: defineCollection({
      label: 'Gallery',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        image: fields.image(),
        caption: fields.textarea().optional(),
        location: z.string().optional(),
        date: fields.date(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
