'use client'
import { useEffect, useRef, useState } from 'react'

type V = [number, number, number]
const R = Math.random
const TAU = Math.PI * 2

const MODES = ['Earth-616', 'Multiverse']
const EARTHS = ['838', '1610', '199999', '10005', '96283', '120703', '26496', 'TRN-700']
// Neighbouring universes, evenly spread on a ring around ours
const WORLDS: V[] = Array.from({ length: 8 }, (_, k) => {
  const a = (k / 8) * TAU
  return [Math.cos(a) * 1.35, Math.sin(a * 3) * 0.45, Math.sin(a) * 1.35]
})

const ball = (u: number, v: number, r: number, c: V = [0, 0, 0]): V => {
  const th = Math.acos(2 * v - 1), a = u * TAU
  return [c[0] + r * Math.sin(th) * Math.cos(a), c[1] + r * Math.cos(th), c[2] + r * Math.sin(th) * Math.sin(a)]
}

// One world: a globe, its tilted ring and a loose halo
const earth = (u: number, v: number, i: number): V => {
  if (i % 10 < 6) return ball(u, v, 0.68)
  if (i % 10 < 9) {
    const a = u * TAU, r = 0.92 + v * v * 0.45
    return [Math.cos(a) * r, Math.cos(a) * r * 0.22 + (R() - 0.5) * 0.03, Math.sin(a) * r]
  }
  return ball(u, R(), 1.4 + v)
}

// Many worlds: ours in the middle, branches running out to the others
const multiverse = (u: number, v: number, i: number): V => {
  if (i % 10 < 3) return ball(u, v, 0.34)
  const k = i % 8, c = WORLDS[k]
  if (i % 10 < 8) return ball(u, v, 0.15 + (k % 3) * 0.05, c)
  const bend = Math.sin(u * Math.PI) * 0.3 * (k % 2 ? 1 : -1)
  return [c[0] * u, c[1] * u + bend, c[2] * u]
}

export function UnifiedField() {
  const ref = useRef<HTMLCanvasElement>(null)
  const target = useRef(0)
  const [form, setForm] = useState(0)
  const choose = (n: number) => { target.current = n; setForm(n) }

  useEffect(() => {
    const c = ref.current
    const g = c?.getContext('2d')
    if (!c || !g) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = window.innerWidth < 768 ? 3000 : 8000
    const seeds = Array.from({ length: N }, () => [R(), R()])
    const shapes = [earth, multiverse].map((f) => seeds.map(([u, v], i) => f(u, v, i)))
    const pos = new Float32Array(N * 3).map(() => (R() - 0.5) * 6)
    const vel = new Float32Array(N * 3)
    let w = 0, h = 0, raf = 0, t = 0, visible = true
    const m = { x: -1e4, y: -1e4 }
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      w = c.clientWidth; h = c.clientHeight
      c.width = w * d; c.height = h * d
      g.setTransform(d, 0, 0, d, 0, 0)
    }
    const draw = () => {
      t += 0.004
      g.globalCompositeOperation = 'destination-out'
      g.fillStyle = still ? '#000' : 'rgba(0,0,0,0.3)'
      g.fillRect(0, 0, w, h)
      g.globalCompositeOperation = 'lighter'
      const shape = shapes[target.current]
      const wide = w >= 768
      const cx = w * (wide ? 0.62 : 0.5), cy = h * (wide ? 0.4 : 0.56)
      const S = Math.min(w * (wide ? 0.36 : target.current ? 0.25 : 0.34), h * 0.3)
      const cos = Math.cos(t), sin = Math.sin(t), tc = Math.cos(0.38), ts = Math.sin(0.38)
      for (let i = 0; i < N; i++) {
        const j = i * 3
        for (let k = 0; k < 3; k++) {
          if (still) { pos[j + k] = shape[i][k]; continue }
          vel[j + k] = (vel[j + k] + (shape[i][k] - pos[j + k]) * (0.006 + seeds[i][0] * 0.012)) * 0.88
          pos[j + k] += vel[j + k]
        }
        const x = pos[j] * cos - pos[j + 2] * sin
        const z0 = pos[j] * sin + pos[j + 2] * cos
        const y = pos[j + 1] * tc - z0 * ts
        const z = pos[j + 1] * ts + z0 * tc
        const p = 3 / (3 + z)
        const sx = cx + x * S * p, sy = cy + y * S * p
        const dx = sx - m.x, dy = sy - m.y, d2 = dx * dx + dy * dy
        if (d2 < 14000) { vel[j] += (dx / S) * 0.012; vel[j + 1] += (dy / S) * 0.012 }
        const ours = target.current === 0 ? i % 10 >= 6 && i % 10 < 9 : i % 10 < 3
        g.fillStyle = ours ? '#ff9a3c' : i % 7 === 0 ? '#f3ede2' : '#7cc8ff'
        g.globalAlpha = Math.max(0.15, Math.min(0.9, p - 0.35))
        g.fillRect(sx, sy, p * 1.5, p * 1.5)
        // web strands from the cursor to nearby particles
        if (d2 < 14000 && i % 23 === 0) {
          g.strokeStyle = '#f3ede2'; g.lineWidth = 0.6; g.globalAlpha = 0.35
          g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(sx, sy); g.stroke()
        }
      }
      g.globalAlpha = 1
      g.globalCompositeOperation = 'source-over'
      g.fillStyle = '#f3ede2'; g.font = `${wide ? 11 : 9}px monospace`; g.textAlign = 'center'
      g.fillText('Earth-616 · you are here', cx, cy - S * (target.current ? 0.46 : 0.84))
      if (target.current) {
        WORLDS.forEach(([x0, y, z0], k) => {
          const x = x0 * cos - z0 * sin, z1 = x0 * sin + z0 * cos
          const p = 3 / (3 + y * ts + z1 * tc)
          g.fillText('Earth-' + EARTHS[k], Math.max(34, Math.min(w - 34, cx + x * S * p)), cy + (y * tc - z1 * ts) * S * p - S * 0.26)
        })
      }
      if (visible && !still) raf = requestAnimationFrame(draw)
    }
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top }
    // lift the web once a finger leaves the screen
    const release = (e: PointerEvent) => { if (e.pointerType !== 'mouse') { m.x = -1e4; m.y = -1e4 } }
    const blast = (e: MouseEvent) => {
      const r = c.getBoundingClientRect()
      if (e.clientY > r.bottom || (e.target as HTMLElement).closest('a,button')) return
      for (let k = 0; k < vel.length; k++) vel[k] += (R() - 0.5) * 0.22
    }
    size()
    const redraw = () => { size(); if (still) draw() }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(draw)
    })
    io.observe(c)
    const poll = still ? setInterval(draw, 500) : undefined
    addEventListener('resize', redraw); addEventListener('pointermove', move); addEventListener('click', blast)
    addEventListener('pointerup', release); addEventListener('pointercancel', release)
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); clearInterval(poll)
      removeEventListener('resize', redraw); removeEventListener('pointermove', move); removeEventListener('click', blast)
      removeEventListener('pointerup', release); removeEventListener('pointercancel', release)
    }
  }, [])

  return (
    <div className="relative h-[54svh] md:absolute md:inset-0 md:h-auto">
      <canvas ref={ref} role="img" aria-label={`Particle view of ${MODES[form]}`} className="absolute inset-0 h-full w-full" />
      <div className="absolute left-1/2 top-16 z-20 flex -translate-x-1/2 md:left-auto md:translate-x-0 rounded-full border border-border bg-background/60 p-1 md:right-10">
        {MODES.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === form} onClick={() => choose(i)}
            className={`whitespace-nowrap rounded-full px-4 py-2.5 text-xs md:py-1.5 md:text-[11px] ${i === form ? 'bg-primary text-primary-foreground' : 'text-foreground/80'}`}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
