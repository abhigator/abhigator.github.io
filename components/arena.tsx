import { competitions } from '@/lib/cv'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Arena() {
  return (
    <section id="arena" className="relative bg-foreground px-5 py-28 text-background md:px-10 md:py-40">
      <div className="[--stroke-color:var(--background)] [&_.text-accent]:text-background/60">
        <SectionHeading title="Competitions" />
      </div>
      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {competitions.map((c, i) => (
          <Reveal key={c.name} delay={i * 120}>
            <article className="group flex h-full flex-col gap-6 rounded-lg border border-background/15 bg-background p-6 text-foreground transition-transform duration-500 hover:-rotate-1 md:p-10">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>{c.year}</span>
                <span className="text-accent">{c.sub}</span>
              </div>
              <h3
                className="glitch font-display text-6xl font-black tracking-tighter md:text-8xl"
                data-text={c.name}
              >
                {c.name}
              </h3>
              <p className="rounded-md bg-primary px-4 py-3 text-sm font-semibold leading-relaxed text-primary-foreground">
                {c.award}
              </p>
              <ul className="flex flex-col gap-3">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/80">
                    <span aria-hidden="true" className="text-primary">
                      {'→'}
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
