import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    landing_en: defineCollection({
      type: 'page',
      source: {
        include: 'en/index.md'
      }
    }),
    landing_fi: defineCollection({
      type: 'page',
      source: {
        include: 'fi/index.md'
      }
    }),
    content_en: defineCollection({
      type: 'page',
      source: {
        include: 'en/**',
        exclude: ['en/index.md']
      }
    }),
    content_fi: defineCollection({
      type: 'page',
      source: {
        include: 'fi/**',
        exclude: ['fi/index.md']
      }
    })
  }
})
