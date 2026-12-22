'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

type Photo = { slug: string; title: string; image: string; caption?: string; location?: string }

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<Photo | null>(null)

  const open = (photo: Photo) => {
    setActive(photo)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <ul className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((photo, i) => (
          <li key={photo.slug} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => open(photo)}
              className="group relative block w-full overflow-hidden rounded-lg border border-border text-left"
            >
              <Image
                src={photo.image || '/placeholder.svg'}
                alt={photo.title}
                width={1024}
                height={i % 3 === 1 ? 1280 : 1024}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-background via-background/70 to-transparent p-4 pt-12">
                <span className="font-display text-sm font-extrabold  ">{photo.title}</span>
                {photo.location ? (
                  <span className="text-[11px]   text-accent">{photo.location}</span>
                ) : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {photos.length === 0 ? <p className="mt-10 text-sm text-muted-foreground">No photos yet.</p> : null}

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close()
        }}
        aria-label={active?.title}
        className="m-auto max-h-[90svh] w-[min(92vw,1100px)] overflow-hidden rounded-lg border border-border bg-card p-0 text-card-foreground backdrop:bg-background/90 backdrop:backdrop-blur"
      >
        {active ? (
          <figure className="flex flex-col">
            <div className="relative h-[70svh] w-full bg-background">
              <Image src={active.image || '/placeholder.svg'} alt={active.title} fill sizes="92vw" className="object-contain" />
            </div>
            <figcaption className="flex items-start justify-between gap-4 p-5">
              <span className="flex flex-col gap-1">
                <span className="font-display text-base font-extrabold ">{active.title}</span>
                {active.caption ? <span className="text-sm leading-relaxed text-muted-foreground">{active.caption}</span> : null}
              </span>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="shrink-0 rounded-full border border-border px-3 py-1 text-xs   hover:border-primary hover:text-primary"
              >
                Close
              </button>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  )
}
