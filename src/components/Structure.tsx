import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { MapPin } from 'lucide-react'
import { SplitWords } from './ui/motion'
import { SITE } from '../lib/config'

const shots = [
  { img: '/images/factory-depth.webp', title: 'Parque fabril', tag: 'Paiçandu – PR', wide: true },
  { img: '/images/factory-racks.webp', title: 'Estoque de chapas', tag: 'Matéria-prima à mão', wide: true },
  { img: '/images/cnc-red.webp', title: 'Usinagem CNC', tag: 'Precisão de corte', wide: false },
  { img: '/images/factory-cnc.webp', title: 'Setor de corte', tag: 'Corte e esquadrejamento', wide: true },
  { img: '/images/edgebander-operator.webp', title: 'Fitagem de bordas', tag: 'Acabamento industrial', wide: false },
  { img: '/images/factory-line.webp', title: 'Linha de produção', tag: 'Fluxo organizado', wide: true },
  { img: '/images/forklift.webp', title: 'Movimentação', tag: 'Expedição ágil', wide: false },
  { img: '/images/factory-exterior.webp', title: 'Nossa sede', tag: SITE.city, wide: false },
]

export function Structure() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.35 })
  const x = useTransform(smooth, (v) => -v * distance)
  const bar = useTransform(smooth, [0, 1], ['0%', '100%'])

  return (
    <section id="estrutura" className="relative bg-navy-900 text-white">
      <div ref={wrapRef} style={{ height: `calc(${distance}px + 100vh)` }} className="relative">
        <div className="grain sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

          <div className="container-x relative text-center">
            <span className="eyebrow text-orange">
              <span className="h-px w-6 bg-orange" /> Estrutura <span className="h-px w-6 bg-orange" />
            </span>
            <SplitWords
              as="h2"
              text="Estrutura industrial perto da sua marcenaria"
              highlight={['industrial']}
              className="display mx-auto mt-4 max-w-[820px] text-[clamp(1.7rem,3.4vw,2.8rem)]"
            />
            <p className="mx-auto mt-4 max-w-[560px] text-[15.5px] text-white/60">
              Capacidade produtiva para atender de marceneiros autônomos a grandes marcenarias, com padrão de fábrica em cada pedido.
            </p>
          </div>

          <motion.div ref={trackRef} style={{ x }} className="relative mt-10 flex w-max gap-4 pr-[6vw] pl-[6vw] will-change-transform sm:gap-5">
            {shots.map((s, i) => (
              <figure
                key={s.title}
                className={`group relative h-[min(48vh,440px)] shrink-0 overflow-hidden rounded-3xl bg-navy-800 ring-1 ring-white/10 ${
                  s.wide ? 'aspect-[3/2]' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <span>
                    <span className="block text-[12px] tracking-wider text-orange uppercase">{s.tag}</span>
                    <span className="display mt-1 block text-[19px]">{s.title}</span>
                  </span>
                  <span className="display text-[13px] text-white/40">{String(i + 1).padStart(2, '0')}</span>
                </figcaption>
              </figure>
            ))}
          </motion.div>

          <div className="container-x relative mt-10 flex items-center gap-5">
            <span className="inline-flex shrink-0 items-center gap-2 text-[13px] text-white/60">
              <MapPin className="size-4 text-orange" /> {SITE.city}
            </span>
            <span className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.span style={{ width: bar }} className="block h-full bg-orange" />
            </span>
            <span className="shrink-0 text-[13px] text-white/60">Role para explorar</span>
          </div>
        </div>
      </div>
    </section>
  )
}
