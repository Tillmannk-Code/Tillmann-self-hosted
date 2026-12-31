/**
 * Fixed site configuration. Safe to import from client components.
 *
 * Editable copy (hero, services, projects, offerings, testimonials, FAQ,
 * clients, contact) and blog posts live in Sanity (project `abro2ddq`,
 * dataset `production`) and are read through lib/site-content.ts and
 * lib/posts.ts.
 */

export const site = {
  name: 'Tillmann Kühn',
  role: 'Growth · CRM · Dashboards',
  // Single source of truth for absolute URLs: metadataBase, sitemap.xml,
  // robots.txt, llms.txt and JSON-LD all derive from this. No trailing slash.
  url: 'https://tillmann24.com',
  // Singular here on purpose: this is a job title ("Dashboard Consultant"),
  // whereas `role` above is a discipline list and takes the plural.
  tagline: 'Growth, CRM & Dashboard Consultant',
  // Google Appointment Schedules short link. The https:// prefix is required:
  // Cta treats a scheme-less href as an internal route, which would resolve to
  // /calendar.app.google/... and 404.
  bookingUrl: 'https://calendar.app.google/pZdfgGB2mSCEEtnYA',
  email: 'hello@tillmann24.com',
  linkedin: 'https://www.linkedin.com/in/tillmannkuhn/',
  location: 'Berlin, Germany',
} as const

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Offerings', href: '/#offerings' },
  { label: 'Writing', href: '/blog' },
] as const
