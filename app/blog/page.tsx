import type { Metadata } from 'next'
import Link from 'next/link'
import { formatDate } from 'v0-cms/react'
import { SectionHeading } from '@/components/section-heading'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { getPublishedPosts } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Field Notes — V S Abhishek',
  description: 'Writing on physics, quantum computing, neuroscience, AI and everything in between.',
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()

  return (
    <>
      <SiteNav />
      <main className="px-5 pb-28 pt-32 md:px-10 md:pt-40">
        <SectionHeading title="Blog" />
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
          Thoughts written between experiments — physics, qubits, brains, black holes and the occasional Marvel theory.
        </p>

        <ol className="mt-16 flex flex-col">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-3 border-t border-border py-8 transition-colors hover:border-primary md:grid-cols-[8rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
              >
                <span className="font-mono text-xs text-muted-foreground">{`#${String(posts.length - i).padStart(3, '0')}`}</span>
                <span className="flex flex-col gap-2">
                  <span className="font-display text-2xl font-extrabold leading-tight text-balance transition-colors group-hover:text-primary md:text-4xl">
                    {post.title}
                  </span>
                  {post.data.description ? (
                    <span className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{post.data.description}</span>
                  ) : null}
                  {post.data.tags?.length ? (
                    <span className="flex flex-wrap gap-2 pt-1">
                      {post.data.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-accent/40 px-2.5 py-0.5 text-[11px]   text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </span>
                  ) : null}
                </span>
                <span className="text-xs   text-muted-foreground">
                  {post.data.date ? formatDate(post.data.date) : ''}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        {posts.length === 0 ? <p className="text-sm text-muted-foreground">No posts yet.</p> : null}
      </main>
      <SiteFooter />
    </>
  )
}
