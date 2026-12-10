import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { socialNetworks } from './shared/utils/socials'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: { include: '**', exclude: ['psychologists/**'] },
    }),
    psychologists: defineCollection({
      type: 'page',
      source: 'psychologists/*.md',
      schema: z.object({
        photo: z.string(),
        status: z.string(),
        summary: z.string(),
        noindex: z.boolean().optional(),
        price: z.number().int().nonnegative(),
        duration: z.string(),
        formats: z.array(z.enum(['Онлайн', 'Очно'])).min(1),
        topics: z.array(z.string()),
        excludedTopics: z.array(z.string()).optional(),
        telegram: z.string().url().optional(),
        phone: z.object({
          number: z.string(),
          label: z.string(),
        }).optional(),
        socials: z.array(z.object({
          network: z.enum(socialNetworks),
          url: z.string().url(),
        })).optional(),
      }),
    }),
  },
})
