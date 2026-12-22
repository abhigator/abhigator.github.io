import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from 'v0-cms/react'
import { getPublishedPhotos, getPublishedPosts } from '@/lib/cms'
import { SectionHeading } from './section-heading'

export async function Transmissions() {
  const [posts, photos] = await Promise.all([getPublishedPosts(), getPublishedPhotos()])

  return (
    <section id="notes" className="relative border-t border-border px-5 py-28 md:px-10 md:py-40">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading title="Writing and photos" />
        <div className="flex gap-3">
          <Link
            href="/blog"
            className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold   text-primary-foreground transition-transform hover:scale-105"
          >
            All notes
          </Link>
          <Link
            href="/gallery"
            className="rounded-full border border-foreground/40 px-5 py-2.5 text-xs   transition-colors hover:border-accent hover:text-accent"
          >
            Gallery
          </Link>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <ul className="flex flex-col">
          {posts.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-2 border-b border-border py-6 transition-colors hover:border-primary"
              >
                <span className="text-[11px]   text-accent">
                  {post.data.date ? formatDate(post.data.date) : 'Undated'}
                </span>
                <span className="font-display text-xl font-extrabold leading-tight text-balance transition-colors group-hover:text-primary md:text-2xl">
                  {post.title}
                </span>
                {post.data.description ? (
                  <span className="text-sm leading-relaxed text-muted-foreground">{post.data.description}</span>
                ) : null}
              </Link>
            </li>
          ))}
          {posts.length === 0 ? <li className="text-sm text-muted-foreground">First transmission incoming.</li> : null}
        </ul>

        <Link href="/gallery" className="group grid grid-cols-2 gap-3" aria-label="Open the gallery">
          {photos.slice(0, 4).map((photo, i) => (
            <div
              key={photo.slug}
              className="relative aspect-square overflow-hidden rounded-lg border border-border"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <Image
                src={photo.data.image || '/placeholder.svg'}
                alt={photo.title}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
          ))}
        </Link>
      </div>
    </section>
  )
}
