import { conferences } from '@/lib/cv'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const leadership = [
  {
    role: 'Co-Convenor',
    org: 'Phi@I — IISER Mohali Physics Club',
    when: 'Oct 2024 — Nov 2025',
    note: 'Led physics events, workshops and guest lectures; managed the team, budgets and outreach; mentored students and merged physics with coding and AI.',
  },
  {
    role: 'Volunteer',
    org: 'National Service Scheme (NSS)',
    when: 'Aug 2023 — Feb 2024',
    note: 'Taught literacy, numeracy and life skills to children aged 5–8 through storytelling and games.',
  },
]

const education = [
  { school: 'IISER Mohali', what: 'BS-MS Dual Degree · Physics major', when: 'Expected 2028' },
  { school: 'Sri Chaitanya Techno School, Coimbatore', what: 'Senior Secondary', when: '2020 — 2022' },
  { school: 'Maharishi Markandeshwar International School, Ambala', what: 'High School', when: '2020' },
]

function Row({ left, title, sub, note, points }: { left: string; title: string; sub: string; note?: string; points?: string[] }) {
  return (
    <li className="group grid gap-2 border-t border-border py-6 transition-colors hover:bg-card md:grid-cols-[10rem_1fr] md:gap-8 md:px-4">
      <span className="text-[11px]   text-primary">{left}</span>
      <div>
        <h3 className="font-display text-lg font-extrabold transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
          {title}
        </h3>
        <p className="mt-1 text-sm text-accent">{sub}</p>
        {note ? <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{note}</p> : null}
        {points ? (
          <ul className="mt-3 flex max-w-2xl list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  )
}

export function Signals() {
  return (
    <section id="conferences" className="relative px-5 py-28 md:px-10 md:py-40">
      <SectionHeading title="Conferences and leadership" />
      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <Reveal>
          <h3 className="mb-4 text-xs   text-muted-foreground">Conferences & workshops</h3>
          <ul>
            {conferences.map((c) => (
              <Row key={c.name} left={c.when} title={c.name} sub={`${c.full} · ${c.where}`} points={c.points} />
            ))}
          </ul>
        </Reveal>
        <div className="flex flex-col gap-16">
          <Reveal delay={100}>
            <h3 className="mb-4 text-xs   text-muted-foreground">Leadership & activities</h3>
            <ul>
              {leadership.map((l) => (
                <Row key={l.org} left={l.when} title={l.role} sub={l.org} note={l.note} />
              ))}
            </ul>
          </Reveal>
          <Reveal delay={200}>
            <h3 className="mb-4 text-xs   text-muted-foreground">Education</h3>
            <ul>
              {education.map((e) => (
                <Row key={e.school} left={e.when} title={e.school} sub={e.what} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
