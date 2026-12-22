import { Mail } from 'lucide-react'
import { contact } from '@/lib/cv'

function Github({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border px-5 pb-10 pt-28 md:px-10">
      <p className="text-xs   text-accent">Open a channel</p>
      <h2 className="mt-6 font-display text-[14vw] font-semibold  leading-[0.85] ">
        <span className="glitch block" data-text="Let's bend">
          {"Let's bend"}
        </span>
        <span className="text-stroke block">spacetime.</span>
      </h2>

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-end">
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Open to research collaborations in quantum computation, quantum materials, neuroscience and astrophysics —
          and to arguments about whether Moon Knight is underrated. (He is.)
        </p>
        <ul className="flex flex-col gap-3">
          {contact.emails.map((email) => (
            <li key={email}>
              <a
                href={`mailto:${email}`}
                className="group flex items-center justify-between gap-4 border-b border-border pb-3 text-sm transition-colors hover:border-primary hover:text-primary md:text-lg"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="truncate">{email}</span>
                </span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  {'→'}
                </span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={contact.github.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-border pb-3 text-sm transition-colors hover:border-accent hover:text-accent md:text-lg"
            >
              <span className="flex items-center gap-3">
                <Github className="size-4 text-accent" aria-hidden="true" />
                {`github.com/${contact.github.handle}`}
              </span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                {'↗'}
              </span>
            </a>
          </li>
          <li>
            <a href="/V_S_Abhishek_CV.pdf" download className="mt-3 inline-flex rounded-full border border-primary px-6 py-3 text-xs font-semibold   text-primary hover:bg-primary hover:text-primary-foreground">
              Download CV
            </a>
          </li>
          <li>
            <a
              href="https://arxiv.org/abs/2609.08675"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex rounded-full bg-primary px-6 py-3 text-xs font-semibold   text-primary-foreground transition-transform hover:scale-105"
            >
              Read my preprint
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-20 flex flex-col justify-between gap-3 border-t border-border pt-6 text-[11px]   text-muted-foreground md:flex-row">
        <span>{'© 2026 V S Abhishek · IISER Mohali'}</span>
        <span className="hidden md:inline">
          {'psst — type '}
          <kbd className="rounded border border-border px-1.5 py-0.5 text-primary">spidey</kbd>
          {' anywhere'}
        </span>
      </div>
    </footer>
  )
}
