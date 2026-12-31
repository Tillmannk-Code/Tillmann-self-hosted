import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

// Must stay importable by both the site and the CMS dashboard, so no `@/`
// imports here. Keep TOPICS in sync with lib/post-types.ts (the loader in
// lib/site-content.ts fails type-checking if they drift apart).
const TOPICS = ['CRM', 'Analytics', 'Marketing'] as const

const order = z
  .number()
  .int()
  .default(0)
  .meta({ title: 'Order', description: 'Lower numbers appear first.' })

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog posts',
      schema: z.object({
        title: z.string().min(1),
        excerpt: fields
          .textarea()
          .meta({ description: 'Shown on cards, under the headline and in search results.' }),
        date: fields.date(),
        topic: z.enum(TOPICS).default('Marketing'),
        status: z.enum(['draft', 'published']).default('draft'),
      }),
    }),

    homepage: defineCollection({
      label: 'Homepage copy',
      body: false,
      schema: z.object({
        title: z.string().min(1).meta({ description: 'Internal name only.' }),
        heroWords: z
          .array(z.string().min(1))
          .length(3)
          .meta({
            title: 'Hero words',
            description: 'Exactly three. The last one is highlighted. Also used on the share image.',
          }),
        heroLede: fields.textarea().meta({ title: 'Hero intro' }),
        positioningHeadline: fields
          .textarea()
          .meta({ title: 'Positioning headline', description: 'Lights up word by word on scroll.' }),
        positioningStatement: fields.textarea().meta({
          title: 'Positioning statement',
          description: 'Longer bio used in structured data and llms.txt.',
        }),
        facts: z
          .array(z.object({ value: z.string().min(1), label: z.string().min(1) }))
          .default([])
          .meta({ title: 'Key facts' }),
        contactHeading: z.string().min(1).meta({ title: 'Contact heading' }),
        contactBody: fields.textarea().meta({ title: 'Contact text' }),
      }),
    }),

    services: defineCollection({
      label: 'Services',
      body: false,
      sortBy: 'order',
      schema: z.object({
        title: z.string().min(1),
        summary: fields.textarea(),
        image: fields.image(),
        body: fields
          .textarea()
          .meta({ title: 'Full description', description: 'Separate paragraphs with a blank line.' }),
        tags: fields.tags(),
        order,
      }),
    }),

    projects: defineCollection({
      label: 'Projects',
      body: false,
      sortBy: 'order',
      schema: z.object({
        title: z.string().min(1),
        client: z.string().min(1),
        body: fields.textarea().meta({ title: 'Description' }),
        metric: z.string().min(1).meta({ description: 'The big number, e.g. 146%+' }),
        metricLabel: z.string().min(1).meta({ title: 'Metric label' }),
        order,
      }),
    }),

    offerings: defineCollection({
      label: 'Offerings',
      body: false,
      sortBy: 'order',
      schema: z.object({
        title: z.string().min(1),
        body: fields.textarea().meta({ title: 'Description' }),
        link: z
          .object({ label: z.string().min(1), href: fields.url() })
          .optional()
          .meta({ description: 'Optional outbound link, e.g. a dedicated product site.' }),
        order,
      }),
    }),

    testimonials: defineCollection({
      label: 'Testimonials',
      body: false,
      titleField: 'name',
      sortBy: 'order',
      schema: z.object({
        name: z.string().min(1),
        title: z.string().optional().meta({ title: 'Job title' }),
        location: z.string().optional(),
        quote: fields.textarea(),
        lang: z
          .string()
          .optional()
          .meta({ title: 'Language', description: 'Only if not English, e.g. "fr".' }),
        order,
      }),
    }),

    faqs: defineCollection({
      label: 'FAQ',
      body: false,
      titleField: 'question',
      sortBy: 'order',
      schema: z.object({
        question: z.string().min(1),
        answer: fields.textarea(),
        order,
      }),
    }),

    clients: defineCollection({
      label: 'Client logos',
      body: false,
      titleField: 'name',
      sortBy: 'name',
      schema: z.object({
        name: z.string().min(1).meta({ description: 'Shown in random order on every visit.' }),
      }),
    }),
  },
})
