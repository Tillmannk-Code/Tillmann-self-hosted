import 'server-only'

import { createClient, type QueryParams } from '@sanity/client'

/**
 * Public, read-only Sanity client. The `production` dataset is public, so no
 * token is needed to read published content. Editors work in the hosted
 * Studio at https://tillmann24.sanity.studio.
 */
const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID ?? 'abro2ddq',
  dataset: process.env.SANITY_DATASET ?? 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
  perspective: 'published',
})

/** Published edits show up on the site within a minute, no redeploy needed. */
const REVALIDATE_SECONDS = 60

export function sanityFetch<T>(query: string, params: QueryParams = {}) {
  return client.fetch<T>(query, params, {
    next: { revalidate: REVALIDATE_SECONDS, tags: ['sanity'] },
  })
}
