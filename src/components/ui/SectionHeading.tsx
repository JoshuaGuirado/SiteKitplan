import type { ReactNode } from 'react'
import { Reveal, SplitWords } from './motion'

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  tone = 'light',
  className = '',
}: {
  eyebrow: string
  title: string
  highlight?: string[]
  subtitle?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={`mx-auto max-w-[760px] text-center ${className}`}>
      <Reveal>
        <span className={`eyebrow ${dark ? 'text-orange' : 'text-brand'}`}>
          <span className={`h-px w-6 ${dark ? 'bg-orange' : 'bg-brand'}`} />
          {eyebrow}
          <span className={`h-px w-6 ${dark ? 'bg-orange' : 'bg-brand'}`} />
        </span>
      </Reveal>
      <SplitWords
        as="h2"
        text={title}
        highlight={highlight}
        highlightClass={dark ? 'text-orange' : 'text-brand'}
        className={`display mt-5 text-balance text-[clamp(1.85rem,3.6vw,3rem)] ${dark ? 'text-white' : 'text-navy'}`}
      />
      {subtitle && (
        <Reveal delay={0.15}>
          <p className={`mx-auto mt-5 max-w-[620px] text-pretty text-[17px] leading-relaxed ${dark ? 'text-white/65' : 'text-muted'}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}
