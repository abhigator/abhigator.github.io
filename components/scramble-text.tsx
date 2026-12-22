'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const GLYPHS = 'ψΨħΔΣΩλμνπ∂∇∞≈⊗⟨⟩01ΦΓ'

export function ScrambleText({
  text,
  className,
  delay = 0,
  onHover = true,
}: {
  text: string
  className?: string
  delay?: number
  onHover?: boolean
}) {
  const [out, setOut] = useState(text)
  const raf = useRef(0)

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current)
    const startTime = performance.now()
    const duration = 900
    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1)
      const settled = Math.floor(p * text.length)
      setOut(
        text
          .split('')
          .map((ch, i) =>
            ch === ' ' || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(''),
      )
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }, [text])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(run, delay)
    return () => {
      clearTimeout(t)
      cancelAnimationFrame(raf.current)
    }
  }, [run, delay])

  return (
    <span className={className} onMouseEnter={onHover ? run : undefined} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
