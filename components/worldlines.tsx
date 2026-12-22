import { research } from '@/lib/cv'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Worldlines() {
  return (
    <section id="worldlines" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Research" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Every research stint is an event in spacetime. From solar flares to Dirac semimetals to qubits simulating
            molecules — this is the path my worldline has traced so far.
          </p>
        </div>

        <ol className="relative flex flex-col gap-6 border-l border-border pl-6 md:pl-10">
          <span
            aria-hidden="true"
            className="absolute -left-px top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-transparent"
          />
          {research.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 60}>
                <article className="group relative rounded-lg border border-border bg-card/60 p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-primary/60 hover:bg-card md:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-9 size-3 rounded-full border-2 border-background bg-primary shadow-[0_0_20px_4px] shadow-primary/50 md:-left-[47px]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 text-[11px]  ">
                    <span className="text-primary">{`t = ${r.when}`}</span>
                    <span className="rounded-full border border-accent/40 px-2.5 py-1 text-accent">{r.tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold leading-tight text-balance md:text-3xl">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {[r.mentor, r.place].filter(Boolean).join(' · ')}
                  </p>
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
