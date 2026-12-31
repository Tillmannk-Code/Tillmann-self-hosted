import type { PortableTextComponents } from '@portabletext/react'
import Link from 'next/link'

const linkClass =
  'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent'

/**
 * Article typography for Sanity Portable Text, on the same tokens the site
 * uses elsewhere.
 */
export const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="rule-t mt-16 pt-8 text-2xl font-semibold leading-tight tracking-tight text-balance md:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-12 text-lg font-semibold leading-snug tracking-tight text-balance md:text-xl">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-8 border-l-2 border-accent pl-6 text-lg leading-relaxed text-foreground text-pretty">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-6 flex list-disc flex-col gap-3 pl-5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mt-6 flex list-decimal flex-col gap-3 pl-5">{children}</ol>
    ),
  },
  listItem: ({ children }) => (
    <li className="leading-relaxed text-muted-foreground text-pretty marker:text-accent">
      {children}
    </li>
  ),
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="rounded-sm bg-card px-1.5 py-0.5 font-mono text-[0.85em] text-accent">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const url = String(value?.href ?? '')
      if (url.startsWith('http')) {
        return (
          <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {children}
          </a>
        )
      }
      return (
        <Link href={url} className={linkClass}>
          {children}
        </Link>
      )
    },
  },
}
