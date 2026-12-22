import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content, formatDate } from 'v0-cms/react'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { cms, getPublishedPosts } from '@/lib/cms'

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

async function getPost(slug: string) {
  const post = await cms.getEntry('blog', slug)
  if (!post || post.data.status !== 'published') return null
  return post
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return { title: `${post.title} — V S Abhishek`, description: post.data.description }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug)
  if (!post) notFound()

  return (
    <>
      <SiteNav />
      <main className="px-5 pb-28 pt-32 md:px-10 md:pt-40">
        <article className="mx-auto flex max-w-3xl flex-col gap-8">
          <Link href="/blog" className="text-xs   text-accent hover:text-primary">
            {'← All field notes'}
          </Link>
          <header className="flex flex-col gap-5">
            <p className="text-xs   text-primary">
              {post.data.date ? formatDate(post.data.date) : ''}
            </p>
            <h1 className="font-display text-4xl font-semibold  leading-[0.95]  text-balance md:text-6xl">
              {post.title}
            </h1>
            {post.data.description ? (
              <p className="text-pretty text-base leading-relaxed text-muted-foreground">{post.data.description}</p>
            ) : null}
          </header>
          {post.data.image ? (
            <div className="relative aspect-video overflow-hidden rounded-lg border border-border">
              <Image src={post.data.image || '/placeholder.svg'} alt="" fill sizes="768px" className="object-cover" />
            </div>
          ) : null}
          <Content
            markdown={post.body}
            className="prose prose-invert max-w-none prose-headings:font-display  prose-a:text-primary prose-code:text-accent prose-strong:text-foreground prose-p:leading-relaxed"
          />
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
