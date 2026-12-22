import { UnifiedField } from './unified-field'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <UnifiedField />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />

      <div className="pointer-events-none relative z-10 flex flex-col justify-between px-5 pb-10 md:flex-1 md:px-10 md:pb-8 md:pt-24 [&_a]:pointer-events-auto">
        <div className="hidden md:block" />

        <div className="flex flex-col gap-6">
          <p className="animate-rise text-sm text-accent">
            Your friendly neighbourhood physicist · Variant L-616
          </p>
          <h1 className="font-display text-[13vw] font-black uppercase tracking-tighter  leading-[0.82]  text-foreground md:text-[11vw]">
            <span className="block animate-rise" style={{ animationDelay: '100ms' }}>
              V S
            </span>
            <span className="block animate-rise" style={{ animationDelay: '250ms' }}>
              Abhishek
            </span>
          </h1>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p
              className="max-w-xl animate-rise text-pretty text-sm leading-relaxed text-foreground/85 md:text-base"
              style={{ animationDelay: '700ms' }}
            >
              BS-MS Physics at IISER Mohali. Touch or hover to spin a web. Tap to snap the field apart. I like problems that cross fields: I run
              quantum algorithms on molecules, peel quantum materials down to a few atoms, trace light around black
              holes, and map the geometry of the psychedelic brain.
            </p>
            <a
              href="/V_S_Abhishek_CV.pdf"
              download
              className="shrink-0 self-start rounded-full bg-primary px-6 py-3 text-xs font-black uppercase tracking-tighter text-primary-foreground transition-transform hover:scale-105 md:self-auto"
            >
              Download CV
            </a>
            <a
              href="#now"
              className="group flex animate-rise items-center gap-3 self-start text-xs   text-foreground md:self-auto"
              style={{ animationDelay: '900ms' }}
            >
              <span className="relative flex size-12 items-center justify-center rounded-full border border-primary">
                <span className="absolute size-12 rounded-full border border-primary/40" />
                <span className="text-primary transition-transform group-hover:translate-y-1">{'↓'}</span>
              </span>
              What I am doing now
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
            <li><span className="text-primary">Spider-Man:</span> great power, great error bars</li>
            <li><span className="text-primary">Iron Man:</span> builds it on a Raspberry Pi</li>
            <li><span className="text-primary">Moon Knight:</span> several projects, one person</li>
            <li><span className="text-primary">Loki:</span> pruning no timelines today</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
