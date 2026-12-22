import { currentProjects } from '@/lib/cv'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Superposition() {
  return (
    <section id="now" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading title="Now" />
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          The three projects I am working on at the moment.
        </p>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {currentProjects.map((p, i) => (
          <li key={p.ket}>
            <Reveal delay={i * 100}>
              <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-lg border border-border bg-card p-6 transition-colors duration-500 hover:border-primary md:p-8">
                <div className="flex items-center justify-between text-[11px]  ">
                  <span className="flex items-center gap-2 text-primary">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-primary" />
                    </span>
                    Live
                  </span>
                  <span className="text-accent">{p.field}</span>
                </div>
                <p className="font-display text-5xl font-semibold  text-foreground/10 transition-colors duration-500 group-hover:text-primary md:text-6xl">
                  {p.ket}
                </p>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-extrabold leading-tight text-balance md:text-xl">{p.title}</h3>
                  <p className="text-xs   text-muted-foreground">{p.place}</p>
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{p.note}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
