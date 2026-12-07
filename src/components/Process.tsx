import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { SectionHeading } from './ui/SectionHeading'
import { Button, WhatsAppIcon } from './ui/Button'
import { EASE } from './ui/motion'
import { whatsappLink } from '../lib/config'

const steps = [
  {
    title: 'Você envia o projeto',
    text: 'Mande o plano de corte, a lista de peças ou o projeto pelo WhatsApp ou pelo CorteCloud. Nossa equipe confere medidas, materiais e acabamentos.',
    img: '/images/operator-boards.webp',
    alt: 'Colaborador da Kitplan conferindo peças de MDF',
  },
  {
    title: 'Recebe o orçamento',
    text: 'Você recebe o orçamento e o prazo antes de qualquer peça ir para a máquina. Sem surpresa, sem etapa confusa.',
    img: '/images/factory-racks.webp',
    alt: 'Estoque de chapas de MDF nas prateleiras da fábrica',
  },
  {
    title: 'A Kitplan produz',
    text: 'Corte, usinagem CNC e fitagem de bordas com estrutura industrial. O padrão se mantém da primeira à última peça.',
    img: '/images/cnc-panel.webp',
    alt: 'Máquina CNC trabalhando sobre painel branco',
  },
  {
    title: 'Organizamos e embalamos',
    text: 'As peças são separadas, organizadas e embaladas para chegar inteiras e prontas para a sequência da produção.',
    img: '/images/factory-stack.webp',
    alt: 'Peças cortadas e organizadas em pallets',
  },
  {
    title: 'Você monta e entrega',
    text: 'Com o material em mãos, você foca no que gera valor: montagem, acabamento final e o relacionamento com o seu cliente.',
    img: '/images/result-bookcase.webp',
    alt: 'Estante planejada montada com peças em MDF',
  },
]

function Step({ i, active }: { i: number; active: boolean }) {
  const s = steps[i]
  return (
    <li className="relative flex gap-5 py-8 sm:gap-7 lg:min-h-[46vh] lg:items-center lg:py-0">
      <div className="flex flex-col items-center">
        <motion.span
          animate={{
            backgroundColor: active ? '#0047BB' : '#ffffff',
            color: active ? '#ffffff' : '#0A1A3F',
            scale: active ? 1.08 : 1,
          }}
          transition={{ duration: 0.4 }}
          className="display grid size-12 shrink-0 place-items-center rounded-2xl text-[15px] shadow-sm ring-1 ring-black/5"
        >
          {String(i + 1).padStart(2, '0')}
        </motion.span>
      </div>
      <div className="max-w-[460px]">
        <motion.h3 animate={{ opacity: active ? 1 : 0.45 }} className="display text-[clamp(1.35rem,2.2vw,1.75rem)] text-navy">
          {s.title}
        </motion.h3>
        <motion.p animate={{ opacity: active ? 1 : 0.5 }} className="mt-3 text-[16px] leading-relaxed text-muted">
          {s.text}
        </motion.p>
        <img src={s.img} alt={s.alt} loading="lazy" className="mt-5 aspect-[4/3] w-full rounded-2xl object-cover lg:hidden" />
      </div>
    </li>
  )
}

export function Process() {
  const [active, setActive] = useState(0)
  // No mobile todas as etapas ficam legíveis; o destaque por etapa só vale no desktop
  const [isLg, setIsLg] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setIsLg(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 55%', 'end 55%'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const idx = Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length)))
    setActive((prev) => (prev === idx ? prev : idx))
  })

  return (
    <section id="como-funciona" className="relative bg-paper py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do clique à entrega, sem complicação"
          highlight={['sem', 'complicação']}
          subtitle="Um processo simples, em cinco etapas, para você terceirizar a parte pesada da produção com segurança."
        />

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          {/* Coluna fixa com a imagem da etapa ativa */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy shadow-[0_40px_80px_-40px_rgba(10,26,63,0.55)]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={active}
                    src={steps[active].img}
                    alt={steps[active].alt}
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
                  <div className="overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={active}
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="display text-[88px] leading-none text-white"
                      >
                        {String(active + 1).padStart(2, '0')}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <div className="mb-3 flex gap-1.5">
                    {steps.map((_, i) => (
                      <span key={i} className="h-1.5 w-8 overflow-hidden rounded-full bg-white/25">
                        <motion.span
                          className="block h-full rounded-full bg-orange"
                          animate={{ width: i <= active ? '100%' : '0%' }}
                          transition={{ duration: 0.5, ease: EASE }}
                        />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ol ref={listRef} className="relative lg:py-[10vh]">
            <span className="absolute top-0 bottom-0 left-6 hidden w-px bg-navy/10 lg:block" />
            {steps.map((_, i) => (
              <Step key={i} i={i} active={!isLg || active === i} />
            ))}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <Button href={whatsappLink('Olá, Kitplan! Quero enviar um projeto para orçamento.')} external variant="blue" icon={<WhatsAppIcon className="size-[18px]" />}>
            Enviar meu projeto
          </Button>
        </div>
      </div>
    </section>
  )
}
