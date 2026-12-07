import { useEffect } from 'react'
import { motion } from 'motion/react'
import { Selo } from './ui/brand'
import { EASE } from './ui/motion'

/** Abertura curta: selo da marca + cortina subindo. */
export function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(onDone, reduce ? 50 : 1250)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-navy"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Selo className="size-16" />
        </motion.div>
        <div className="overflow-hidden">
          <motion.p
            className="display text-sm tracking-[0.3em] text-white/70 uppercase"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          >
            Kitplan
          </motion.p>
        </div>
        <div className="h-[2px] w-40 overflow-hidden rounded bg-white/10">
          <motion.div
            className="h-full bg-orange"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      </div>
    </motion.div>
  )
}
