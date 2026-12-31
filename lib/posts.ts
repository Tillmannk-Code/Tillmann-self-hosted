import 'server-only'

import { cache } from 'react'
import { sanityFetch } from '@/lib/sanity'
import type { Post, PostMeta, Topic } from '@/lib/post-types'

export { formatDate, TOPICS } from '@/lib/post-types'
export type { Post, PostMeta, Topic } from '@/lib/post-types'

function readTimeFor(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 220))} min read`
}

type PostDoc = Omit<Post, 'readTime'> & { plainText: string | null }

/** Published posts only, newest first. Drafts never reach a public route. */
const publishedPosts = cache(async (): Promise<Post[]> => {
  const docs = await sanityFetch<PostDoc[]>(
    `*[_type == "post" && defined(slug.current)] | order(date desc){
      "slug": slug.current, title, date, topic, excerpt,
      "content": coalesce(body, []),
      "plainText": pt::text(body)
    }`,
  )

  return docs.map(({ plainText, ...post }) => ({
    ...post,
    topic: post.topic as Topic,
    readTime: readTimeFor(plainText ?? ''),
  }))
})

export async function getAllPosts(): Promise<PostMeta[]> {
  return (await publishedPosts()).map(({ content: _content, ...meta }) => meta)
}

export async function getPostSlugs(): Promise<string[]> {
  return (await publishedPosts()).map((p) => p.slug)
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await publishedPosts()).find((p) => p.slug === slug)
}

/** Previous / next in reverse-chronological order, for post footer nav. */
export async function getPostNeighbours(slug: string): Promise<{
  previous?: PostMeta
  next?: PostMeta
}> {
  const posts = await getAllPosts()
  const i = posts.findIndex((p) => p.slug === slug)
  if (i === -1) return {}

  return {
    previous: posts[i + 1],
    next: posts[i - 1],
  }
}
