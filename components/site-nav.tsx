'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '/#now', label: 'Now' },
  { href: '/#worldlines', label: 'Research' },
  { href: '/#paper', label: 'Paper' },
  { href: '/#arena', label: 'Competitions' },
  { href: '/#conferences', label: 'Conferences' },
  { href: '/blog', label: 'Blog' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#contact', label: 'Contact' },
]

const SECRET = 'spidey'

export function SiteNav() {
  const [multiverse, setMultiverse] = useState(false)

  const [active, setActive] = useState('')

  // Highlight the tab for the section (or page) being viewed
  useEffect(() => {
    const update = () => {
      const page = ['blog', 'gallery'].find(
        (p) => location.pathname.startsWith('/' + p) || location.hash.startsWith('#' + p),
      )
      let current = page ? '/' + page : ''
      if (!page) {
        let best = -Infinity
        for (const l of links) {
          if (!l.href.startsWith('/#')) continue
          const top = document.getElementById(l.href.slice(2))?.getBoundingClientRect().top
          if (top !== undefined && top < window.innerHeight * 0.4 && top > best) {
            best = top
            current = l.href
          }
        }
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // On phones, slide the menu so the highlighted tab stays in view
  useEffect(() => {
    const list = document.getElementById('phone-menu')
    const tab = list?.querySelector<HTMLElement>('[aria-current]')
    if (list && tab) {
      const a = tab.getBoundingClientRect()
      const b = list.getBoundingClientRect()
      list.scrollBy({ left: a.left - b.left - (b.width - a.width) / 2, behavior: 'smooth' })
    }
  }, [active])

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
    <header className="fixed inset-x-0 top-0 z-50 bg-background/90 backdrop-blur">
      <nav aria-label="Primary" className="flex items-center justify-between gap-4 px-5 py-2 md:px-10 md:py-4">
        <a href="/" className="font-display text-sm font-extrabold  text-foreground">
          VSA<span className="text-primary">.</span>
        </a>
        <ul id="phone-menu" className="flex min-w-0 items-center gap-1 overflow-x-auto md:hidden">
          {links.map((l) => (
            <li key={l.href} className="shrink-0">
              <a href={l.href} aria-current={active === l.href ? 'true' : undefined} className={`block rounded-full px-3 py-2.5 text-xs ${active === l.href ? 'bg-primary text-primary-foreground' : 'text-foreground/80'}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`rounded-full px-3 py-1.5 text-xs transition-colors ${active === l.href ? 'bg-primary text-primary-foreground' : 'text-foreground/80 hover:text-primary'}`}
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
