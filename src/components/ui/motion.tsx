import { motion, type HTMLMotionProps, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const

type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number
  y?: number
  children: ReactNode
}

/** Fade + leve subida quando o elemento entra na tela. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

const wordsParent: Variants = {
  hidden: {},
  show: (stagger: number = 0.045) => ({ transition: { staggerChildren: stagger } }),
}
const wordChild: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.85, ease: EASE } },
}

/** Título que sobe palavra por palavra (máscara por linha). */
export function SplitWords({
  text,
  className,
  highlight = [],
  highlightClass = 'text-orange',
  stagger,
  as: Tag = 'span',
  play,
  delay = 0,
}: {
  text: string
  className?: string
  highlight?: string[]
  highlightClass?: string
  stagger?: number
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p'
  /** Quando definido, controla a animação manualmente (em vez de animar ao entrar na tela). */
  play?: boolean
  delay?: number
}) {
  const MotionTag = motion[Tag] as typeof motion.span
  const words = text.split(' ')
  const trigger =
    play !== undefined
    ? { animate: play ? ('show' as const) : ('hidden' as const) }
    : { whileInView: 'show' as const, viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...trigger}
      variants={wordsParent}
      custom={stagger}
      transition={{ delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => {
        const clean = w.replace(/[.,!?]/g, '')
        const hl = highlight.includes(clean)
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span variants={wordChild} className={`inline-block will-change-transform ${hl ? highlightClass : ''}`}>
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        )
      })}
    </MotionTag>
  )
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
export const fadeUpChild: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}
