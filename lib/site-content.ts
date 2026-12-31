import 'server-only'

import { cache } from 'react'
import { cms } from '@/lib/cms'

/**
 * Editable site copy, read from the v0 CMS (`.v0-cms/`). Each loader is
 * wrapped in React `cache` so the layout's JSON-LD and the sections that
 * render the same data share one read per request/build.
 */

function byOrder<T extends { data: { order: number } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => a.data.order - b.data.order)
}

export const getHomepage = cache(async () => {
  const entry = await cms.getEntry('homepage', 'home')
  if (!entry) throw new Error('Missing homepage copy: .v0-cms/homepage/home.md')
  const d = entry.data
  return {
    hero: { words: d.heroWords as [string, string, string], lede: d.heroLede },
    positioning: {
      headline: d.positioningHeadline,
      statement: d.positioningStatement,
      facts: d.facts,
    },
    contact: { heading: d.contactHeading, body: d.contactBody },
  }
})

export const getServices = cache(async () =>
  byOrder(await cms.getEntries('services')).map((e) => ({
    id: e.slug,
    title: e.data.title,
    summary: e.data.summary,
    image: e.data.image,
    body: e.data.body,
    tags: e.data.tags,
  })),
)

export const getProjects = cache(async () =>
  byOrder(await cms.getEntries('projects')).map(({ data }) => ({
    client: data.client,
    title: data.title,
    body: data.body,
    metric: data.metric,
    metricLabel: data.metricLabel,
  })),
)

export type Offering = Awaited<ReturnType<typeof getOfferings>>[number]

export const getOfferings = cache(async () =>
  byOrder(await cms.getEntries('offerings')).map(({ data }) => ({
    title: data.title,
    body: data.body,
    link: data.link,
  })),
)

export type Testimonial = Awaited<ReturnType<typeof getTestimonials>>[number]

export const getTestimonials = cache(async () =>
  byOrder(await cms.getEntries('testimonials')).map(({ data }) => ({
    name: data.name,
    title: data.title,
    location: data.location,
    quote: data.quote,
    lang: data.lang,
  })),
)

export const getFaqs = cache(async () =>
  byOrder(await cms.getEntries('faqs')).map(({ data }) => ({
    question: data.question,
    answer: data.answer,
  })),
)

export const getClients = cache(async () =>
  (await cms.getEntries('clients')).map(({ data }) => ({ name: data.name })),
)
