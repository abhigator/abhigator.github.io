'use client'

import { useEffect, useRef } from 'react'

export function LensingCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const pos = { x: -100, y: -100 }
    const lag = { x: -100, y: -100 }
    let scale = 1
    let raf = 0

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const t = e.target as HTMLElement
      scale = t.closest('a, button, [data-magnet]') ? 2.6 : 1
    }
    const loop = () => {
      lag.x += (pos.x - lag.x) * 0.14
      lag.y += (pos.y - lag.y) * 0.14
      if (dot.current) dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`
      if (ring.current)
        ring.current.style.transform = `translate(${lag.x}px, ${lag.y}px) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div ref={dot} className="absolute left-0 top-0 size-1.5 rounded-full bg-primary" />
      <div
        ref={ring}
        className="absolute left-0 top-0 size-10 rounded-full border border-foreground/60 mix-blend-difference transition-[width,height] duration-300"
        style={{ boxShadow: '0 0 24px 2px color-mix(in oklab, var(--primary) 40%, transparent)' }}
      />
    </div>
  )
}
