import 'server-only'

import { cache } from 'react'
import { sanityFetch } from '@/lib/sanity'

/**
 * Editable site copy, read from Sanity. Each loader is wrapped in React
 * `cache` so the layout's JSON-LD and the sections that render the same data
 * share one request.
 */

type Fact = { value: string; label: string }

type HomepageDoc = {
  heroWords: string[]
  heroLede: string
  positioningHeadline: string
  positioningStatement: string
  facts: Fact[] | null
  contactHeading: string
  contactBody: string
}

export const getHomepage = cache(async () => {
  const d = await sanityFetch<HomepageDoc | null>(
    `*[_type == "homepage"][0]{
      heroWords, heroLede, positioningHeadline, positioningStatement,
      "facts": facts[]{value, label}, contactHeading, contactBody
    }`,
  )
  if (!d) throw new Error('Missing homepage document in Sanity')
  return {
    hero: { words: d.heroWords as [string, string, string], lede: d.heroLede },
    positioning: {
      headline: d.positioningHeadline,
      statement: d.positioningStatement,
      facts: d.facts ?? [],
    },
    contact: { heading: d.contactHeading, body: d.contactBody },
  }
})

export const getServices = cache(async () =>
  sanityFetch<
    {
      id: string
      title: string
      summary: string
      image: string
      body: string
      tags: string[]
    }[]
  >(
    `*[_type == "service"] | order(order asc){
      "id": slug.current, title, summary, "image": imagePath, body,
      "tags": coalesce(tags, [])
    }`,
  ),
)

export const getProjects = cache(async () =>
  sanityFetch<
    {
      client: string
      title: string
      body: string
      metric: string
      metricLabel: string
    }[]
  >(
    `*[_type == "project"] | order(order asc){
      client, title, body, metric, metricLabel
    }`,
  ),
)

export type Offering = {
  title: string
  body: string
  link?: { label: string; href: string }
}

export const getOfferings = cache(async () => {
  const rows = await sanityFetch<
    { title: string; body: string; linkLabel?: string; linkUrl?: string }[]
  >(
    `*[_type == "offering"] | order(order asc){
      title, body, linkLabel, linkUrl
    }`,
  )
  return rows.map<Offering>(({ title, body, linkLabel, linkUrl }) => ({
    title,
    body,
    link: linkLabel && linkUrl ? { label: linkLabel, href: linkUrl } : undefined,
  }))
})

export type Testimonial = {
  name: string
  title?: string
  location?: string
  quote: string
  lang?: string
}

export const getTestimonials = cache(async () =>
  sanityFetch<Testimonial[]>(
    `*[_type == "testimonial"] | order(order asc){
      name, title, location, quote, lang
    }`,
  ),
)

export const getFaqs = cache(async () =>
  sanityFetch<{ question: string; answer: string }[]>(
    `*[_type == "faq"] | order(order asc){ question, answer }`,
  ),
)

export const getClients = cache(async () =>
  sanityFetch<{ name: string }[]>(
    `*[_type == "client"] | order(name asc){ name }`,
  ),
)
