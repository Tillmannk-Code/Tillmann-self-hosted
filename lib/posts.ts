import 'server-only'

import { cache } from 'react'
import { cms } from '@/lib/cms'
import type { Post, PostMeta, Topic } from '@/lib/post-types'

export { formatDate, TOPICS } from '@/lib/post-types'
export type { Post, PostMeta, Topic } from '@/lib/post-types'

function readTimeFor(content: string): string {
  const words = content.trim().split(/\s+/).length
  return `${Math.max(1, Math.round(words / 220))} min read`
}

/** Published posts only, newest first. Drafts never reach a public route. */
const publishedPosts = cache(async (): Promise<Post[]> => {
  const entries = await cms.getEntries('blog')

  return entries
    .filter((e) => e.data.status === 'published')
    .map((e) => {
      const topic: Topic = e.data.topic
      return {
        slug: e.slug,
        title: e.data.title,
        date: e.data.date,
        topic,
        excerpt: e.data.excerpt,
        readTime: readTimeFor(e.body),
        content: e.body,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))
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
