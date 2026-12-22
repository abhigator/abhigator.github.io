export function SectionHeading({ title }: { kicker?: string; title: string; outline?: string }) {
  return <h2 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tighter text-balance md:text-7xl break-words">{title}</h2>
}
