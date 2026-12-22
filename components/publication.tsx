import { Reveal } from './reveal'

const authors = [
  'Bhawana Mehra',
  'Bibek Ranjan Satapathy',
  'V S Abhishek',
  'Reena',
  'Ritu Gupta',
  'Yogesh Singh',
  'S. Chakraverty',
  'Amit Vashist',
]

export function Publication() {
  return (
    <section id="paper" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <Reveal className="relative mx-auto max-w-5xl">
        <p className="text-xs   text-accent">Publications & preprints</p>
        <div className="mt-8 rounded-lg border border-primary/40 bg-card p-6 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px]   text-muted-foreground">
            <span className="text-primary">arXiv:2609.08675</span>
            <span>arXiv preprint · 2026</span>
          </div>
          <h3 className="glitch mt-6 font-display text-3xl font-semibold leading-[1.05] text-balance md:text-6xl" data-text="Observation of Linear Magnetoresistance and Planar Hall Effect in the Dirac Semimetal PdTe">
            Observation of Linear Magnetoresistance and Planar Hall Effect in the Dirac Semimetal PdTe
          </h3>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            {authors.map((a, i) => (
              <span key={a}>
                <span className={a === 'V S Abhishek' ? 'font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4' : ''}>
                  {a}
                </span>
                {i < authors.length - 1 ? ', ' : ''}
              </span>
            ))}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="https://arxiv.org/abs/2609.08675"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-primary px-6 py-3 text-xs font-semibold   text-primary-foreground transition-transform hover:scale-105"
            >
              Read the preprint
            </a>
            <span className="font-mono text-xs text-muted-foreground">{'ρ(B) ∝ |B|  ·  ρ_xy^PHE ∝ sin 2φ'}</span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
