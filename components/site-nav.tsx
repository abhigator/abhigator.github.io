'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '/#now', label: 'Now' },
  { href: '/#worldlines', label: 'Research' },
  { href: '/#paper', label: 'Paper' },
  { href: '/#arena', label: 'Competitions' },
  { href: '/blog', label: 'Blog' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#contact', label: 'Contact' },
]

const SECRET = 'spidey'

export function SiteNav() {
  const [multiverse, setMultiverse] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('multiverse', multiverse)
  }, [multiverse])

  useEffect(() => {
    let buffer = ''
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      buffer = (buffer + e.key.toLowerCase()).slice(-SECRET.length)
      if (buffer === SECRET) setMultiverse((m) => !m)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/90 backdrop-blur md:bg-transparent md:backdrop-blur-none md:mix-blend-difference">
      <nav aria-label="Primary" className="flex items-center justify-between gap-4 px-5 py-2 md:px-10 md:py-4">
        <a href="/" className="font-display text-sm font-extrabold  text-foreground">
          VSA<span className="text-primary">.</span>
        </a>
        <ul className="flex min-w-0 items-center gap-1 overflow-x-auto md:hidden">
          {links.map((l) => (
            <li key={l.href} className="shrink-0">
              <a href={l.href} className="block px-2 py-3 text-xs text-foreground/80 hover:text-primary">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs   text-foreground/80 transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setMultiverse((m) => !m)}
          aria-pressed={multiverse}
          className="hidden md:block rounded-full border border-foreground/40 px-3 py-1.5 text-[11px]   text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {multiverse ? 'Earth-616' : 'Multiverse'}
        </button>
      </nav>
    </header>
  )
}
