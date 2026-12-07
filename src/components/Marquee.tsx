import { motion } from 'motion/react'
import { Selo } from './ui/brand'

const items = [
  'Corte sob medida',
  'Usinagem CNC',
  'Fitagem de bordas',
  'Peças organizadas',
  'Embalagem segura',
  'Agilidade regional',
  'Padrão industrial',
  'Pronto para montar',
]

function Row({ reverse = false }: { reverse?: boolean }) {
  const list = [...items, ...items]
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex shrink-0 items-center gap-8 pr-8 will-change-transform"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
      >
        {list.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8">
            <span className="display text-[clamp(1.25rem,2.2vw,1.75rem)] whitespace-nowrap text-navy">{t}</span>
            <Selo className="size-6 shrink-0" bg="#0A1A3F" fg="#F7AD50" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function Marquee() {
  return (
    <section aria-label="O que a Kitplan faz" className="relative z-10 -mt-px bg-orange py-6">
      <Row />
    </section>
  )
}
