import { motion, type HTMLMotionProps } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1] as const

/** Entrada discreta quando o bloco aparece na tela (uma vez só). */
export function Fade({ delay = 0, children, ...rest }: HTMLMotionProps<'div'> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Título de seção centralizado, sem enfeites. */
export function SectionTitle({
  title,
  text,
  tone = 'light',
  className = '',
}: {
  title: React.ReactNode
  text?: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <Fade className={`mx-auto max-w-[760px] text-center ${className}`}>
      <h2 className={`h2 text-balance ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {text && <p className={`lead mx-auto mt-5 max-w-[620px] text-pretty ${dark ? 'text-white/75' : 'text-muted'}`}>{text}</p>}
    </Fade>
  )
}
