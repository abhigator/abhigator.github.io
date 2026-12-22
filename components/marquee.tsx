import { cn } from '@/lib/utils'

export function Marquee({
  items,
  className,
  reverse = false,
}: {
  items: string[]
  className?: string
  reverse?: boolean
}) {
  const row = [...items, ...items]
  return (
    <div className={cn('relative flex overflow-hidden whitespace-nowrap', className)}>
      <div
        className="animate-marquee flex shrink-0 items-center gap-10 pr-10"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10" aria-hidden={i >= items.length}>
            {item}
            <span className="text-primary">{'✶'}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
