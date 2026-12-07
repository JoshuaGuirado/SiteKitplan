import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { SectionHeading } from './ui/SectionHeading'

const items = [
  { img: '/images/result-closet.webp', label: 'Closet com iluminação' },
  { img: '/images/result-arches.webp', label: 'Nichos em arco' },
  { img: '/images/result-bookcase.webp', label: 'Estante planejada' },
  { img: '/images/result-kitchen.webp', label: 'Bancada e armários' },
  { img: '/images/result-shelves.webp', label: 'Prateleiras e nichos' },
]

export function Results() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [60, -60])
  const down = useTransform(scrollYProgress, [0, 1], [-30, 50])
  const offsets = [up, down, up, down, up]

  return (
    <section className="relative overflow-hidden bg-white py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Do corte ao ambiente"
          title="Peças precisas viram ambientes completos"
          highlight={['ambientes', 'completos']}
          subtitle="Quando a medida sai certa desde o início, todo o resto flui melhor: encaixe, acabamento e montagem no cliente final."
        />
      </div>

      <div ref={ref} className="mx-auto mt-16 grid max-w-[1320px] grid-cols-2 gap-3 px-5 sm:gap-4 sm:px-8 md:grid-cols-3 lg:grid-cols-5">
        {items.map((it, i) => (
          <motion.figure
            key={it.label}
            style={{ y: offsets[i] }}
            className={`group relative overflow-hidden rounded-3xl bg-paper ${i === 4 ? 'hidden lg:block' : ''} ${i === 3 ? 'md:hidden lg:block' : ''}`}
          >
            <motion.img
              src={it.img}
              alt={it.label}
              loading="lazy"
              initial={{ scale: 1.25, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
              className="aspect-[9/14] w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-white/85 px-3 py-2 text-center text-[13px] font-medium text-navy backdrop-blur">
              {it.label}
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <p className="mt-16 text-center text-[13px] text-muted">Ambientes montados com peças em MDF produzidas sob medida.</p>
    </section>
  )
}
