import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'
import { legalRoutes } from '@/lib/legal'

// Serves /robots.txt

export default function robots(): MetadataRoute.Robots {
  // Keep in lockstep with the legal pages themselves: a new locale or document
  // added to `legalRoutes` is then excluded from crawling without a second edit.
  const legalPaths = Object.values(legalRoutes).flatMap((pair) =>
    Object.values(pair),
  )

  return {
    rules: [
      // Everything else is public, so a single permissive rule covers every
      // crawler — including AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
      // Google-Extended). Blocking those would remove the site from AI
      // answers, which is the opposite of the goal here.
      //
      // Legal pages stay linked for visitors (German law requires the
      // Impressum to be reachable from every page) but should not be crawled.
      { userAgent: '*', allow: '/', disallow: legalPaths },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
