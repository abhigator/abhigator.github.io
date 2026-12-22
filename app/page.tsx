import { Hero } from '@/components/hero'
import { LensingCursor } from '@/components/lensing-cursor'
import { Arena } from '@/components/arena'
import { Publication } from '@/components/publication'
import { Signals } from '@/components/signals'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { SkillsOrbit } from '@/components/skills-orbit'
import { Superposition } from '@/components/superposition'
import { Transmissions } from '@/components/transmissions'
import { Worldlines } from '@/components/worldlines'

export default function Page() {
  return (
    <>
      <SiteNav />
      <LensingCursor />
      <main>
        <Hero />
        <Superposition />
        <Worldlines />
        <Publication />
        <Arena />
        <Signals />
        <SkillsOrbit />
        <Transmissions />
      </main>
      <SiteFooter />
    </>
  )
}
