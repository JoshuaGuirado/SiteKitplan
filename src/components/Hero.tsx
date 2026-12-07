import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Check, Package, Ruler, ScanLine } from 'lucide-react'
import { Button, WhatsAppIcon } from './ui/Button'
import { EASE, SplitWords } from './ui/motion'
import { SITE, whatsappLink } from '../lib/config'
import { onAnchorClick } from '../lib/smooth'

const chips = ['Corte sob medida', 'Usinagem CNC', 'Fitagem de bordas', 'Peças embaladas']

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const textY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])
  const mediaScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.06])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.18, 1])
  const imgY = useTransform(scrollYProgress, [0, 1], ['-4%', '6%'])
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -160])
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -90])

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 0.9, ease: EASE, delay },
  })

  return (
    <section id="topo" ref={ref} className="grain relative overflow-hidden bg-navy pt-32 text-white sm:pt-40">
      {/* Fundo: grid + brilhos da marca */}
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-brand/45 blur-[140px]" />
      <div className="pointer-events-none absolute top-[42%] -right-40 h-[380px] w-[380px] rounded-full bg-orange/15 blur-[120px]" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="container-x relative text-center">
        <motion.div {...show(0.05)} className="flex justify-center">
          <span className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] py-1.5 pr-4 pl-2 text-[13px] text-white/80 ring-1 ring-white/12 backdrop-blur">
            <span className="relative flex size-5 items-center justify-center rounded-full bg-orange/20">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-orange/40" />
              <span className="relative size-2 rounded-full bg-orange" />
            </span>
            Indústria moveleira · {SITE.city}
          </span>
        </motion.div>

        <h1 className="display mx-auto mt-7 max-w-[980px] text-[clamp(2.25rem,4.9vw,3.9rem)]" aria-label="Você projeta. A Kitplan prepara. Você monta.">
          <SplitWords text="Você projeta." className="block" play={ready} delay={0.1} />
          <SplitWords text="A Kitplan prepara." className="block" highlight={['Kitplan', 'prepara']} play={ready} delay={0.25} />
          <SplitWords text="Você monta." className="block" play={ready} delay={0.4} />
        </h1>

        <motion.p {...show(0.55)} className="mx-auto mt-6 max-w-[580px] text-pretty text-[16.5px] leading-relaxed text-white/70 sm:text-[17px]">
          Receba seus materiais <strong className="font-semibold text-white">cortados sob medida, organizados e embalados</strong>, com a
          agilidade que a sua produção precisa. Indústria parceira de marceneiros e lojistas em {SITE.region}.
        </motion.p>

        <motion.div {...show(0.7)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={whatsappLink()} external icon={<WhatsAppIcon className="size-[18px]" />}>
            Solicite seu orçamento
          </Button>
          <Button href="#como-funciona" variant="ghost" onClick={onAnchorClick}>
            Veja como funciona
          </Button>
        </motion.div>

        <motion.ul {...show(0.85)} className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-white/60">
          {chips.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-orange" strokeWidth={2.5} />
              {c}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Palco de mídia: foto da fábrica recortada no formato do badge do logo */}
      <div className="container-x relative mt-16 pb-24 sm:mt-20 sm:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.3, ease: EASE, delay: 0.6 }}
          className="relative"
        >
          <motion.div style={{ scale: mediaScale }} className="relative mx-auto max-w-[1080px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[1082/364] sm:rounded-none sm:[clip-path:url(#clip-badge)]">
              <motion.img
                src="/images/factory-floor.webp"
                alt="Parque fabril da Kitplan em Paiçandu, com chapas de MDF, empilhadeira e linha de produção"
                style={{ scale: imgScale, y: imgY }}
                className="absolute inset-0 h-full w-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
              <div className="absolute inset-0 bg-brand/10 mix-blend-multiply" />
            </div>

            {/* selos flutuantes */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: EASE, delay: 1.2 }}
              className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-left ring-1 ring-white/20 backdrop-blur-md sm:bottom-[16%] sm:left-[9%]"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-orange text-navy">
                <Ruler className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] text-white/60">Precisão de fábrica</span>
                <span className="display block text-[15px]">Corte CNC sob medida</span>
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: EASE, delay: 1.35 }}
              className="absolute top-[14%] right-[6%] hidden items-center gap-3 rounded-2xl bg-navy/60 px-4 py-3 text-left ring-1 ring-white/15 backdrop-blur-md md:flex"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-brand text-white">
                <Package className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] text-white/60">Pronto para montar</span>
                <span className="display block text-[15px]">Organizado e embalado</span>
              </span>
            </motion.div>
          </motion.div>

          {/* fotos verticais em parallax nas laterais */}
          <motion.figure
            style={{ y: leftY }}
            className="absolute top-6 -left-2 hidden w-[150px] rotate-[-6deg] overflow-hidden rounded-2xl shadow-2xl ring-4 ring-navy lg:block xl:-left-10 xl:w-[170px]"
          >
            <img src="/images/cnc-head.webp" alt="Cabeçote CNC cortando chapa de MDF" className="aspect-[3/4] w-full object-cover" />
          </motion.figure>
          <motion.figure
            style={{ y: rightY }}
            className="absolute -right-2 -bottom-6 hidden w-[160px] rotate-[5deg] overflow-hidden rounded-2xl shadow-2xl ring-4 ring-navy lg:block xl:-right-10 xl:w-[180px]"
          >
            <img src="/images/edgebander-operator.webp" alt="Operador da Kitplan na coladeira de bordas" className="aspect-[3/4] w-full object-cover" />
            <span className="absolute inset-x-2 bottom-2 inline-flex items-center gap-1.5 rounded-lg bg-navy/70 px-2.5 py-1.5 text-[11px] font-medium backdrop-blur">
              <ScanLine className="size-3.5 text-orange" /> Fitagem de bordas
            </span>
          </motion.figure>

        </motion.div>
      </div>
    </section>
  )
}
