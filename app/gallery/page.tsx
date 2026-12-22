import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery-grid'
import { SectionHeading } from '@/components/section-heading'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { getPublishedPhotos } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Gallery — V S Abhishek',
  description: 'Photographs from treks, labs, night skies and everything in between.',
}

export default async function GalleryPage() {
  const photos = await getPublishedPhotos()

  return (
    <>
      <SiteNav />
      <main className="px-5 pb-28 pt-32 md:px-10 md:pt-40">
        <SectionHeading title="Gallery" />
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
          Moments of mine, plus illustrations of my research, which are artwork and not measured data. Click any frame to enlarge.
        </p>
        <GalleryGrid
          photos={photos.map((p) => ({
            slug: p.slug,
            title: p.title,
            image: p.data.image,
            caption: p.data.caption,
            location: p.data.location,
          }))}
        />
      </main>
      <SiteFooter />
    </>
  )
}
