import { interests, languages, skills } from '@/lib/cv'
import { Marquee } from './marquee'
import { SectionHeading } from './section-heading'

export function SkillsOrbit() {
  return (
    <section id="orbit" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading title="Skills and interests" />
          <div>
            <h3 className="text-xs   text-muted-foreground">Technical</h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              Python, NumPy, Pandas, OpenCV, TensorFlow, PyTorch, Scikit-learn · ORB detectors, feature engineering,
              CNNs, data preprocessing · Matplotlib for making the universe legible.
            </p>
          </div>
          <div>
            <h3 className="text-xs   text-muted-foreground">Speaks in five wavefunctions</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {languages.map((l) => (
                <li
                  key={l}
                  className="rounded-full border border-accent/50 px-4 py-2 font-display text-sm font-extrabold text-accent"
                >
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="flex flex-wrap gap-2 md:hidden" aria-label="Technical skills">
          {[...skills.inner, ...skills.outer].map((item) => (
            <li key={item} className="rounded-full border border-border bg-card px-3 py-2 text-xs">{item}</li>
          ))}
        </ul>
        <div className="hidden md:block">
          <OrbitDiagram />
        </div>
      </div>

      <div className="mt-24 flex flex-col gap-4 font-display text-4xl font-semibold   md:text-7xl">
        <Marquee items={interests.slice(0, 7)} />
        <Marquee items={interests.slice(7)} reverse className="text-stroke" />
      </div>
    </section>
  )
}

function OrbitDiagram() {
  const rings = [
    { items: skills.inner, r: 30, d: 28 },
    { items: skills.outer, r: 44, d: 46, reverse: true },
  ]
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-label="Technical skills orbit" role="img">
      <div className="absolute inset-0 rounded-full border border-border" />
      {rings.map((ring) => (
        <div
          key={ring.r}
          className="animate-orbit absolute inset-0"
          style={{ animationDuration: `${ring.d}s`, animationDirection: ring.reverse ? 'reverse' : 'normal' }}
        >
          <div
            className="absolute rounded-full border border-dashed border-border"
            style={{ inset: `${50 - ring.r}%` }}
          />
          {ring.items.map((item, i) => {
            const a = (i / ring.items.length) * Math.PI * 2
            const x = 50 + ring.r * Math.cos(a)
            const y = 50 + ring.r * Math.sin(a)
            return (
              <span
                key={item}
                className="absolute"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className="animate-orbit block"
                  style={{
                    animationDuration: `${ring.d}s`,
                    animationDirection: ring.reverse ? 'normal' : 'reverse',
                  }}
                >
                  <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-[11px] text-foreground md:text-xs">
                    {item}
                  </span>
                </span>
              </span>
            )
          })}
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 flex size-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-display text-2xl font-semibold text-primary-foreground shadow-[0_0_80px_20px] shadow-primary/40 md:size-36 md:text-3xl">
        VSA
      </div>
    </div>
  )
}

