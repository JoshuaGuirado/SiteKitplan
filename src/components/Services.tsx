import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE, SectionTitle } from './ui/Fade'
import { useLightbox } from './ui/Lightbox'
import { Button, WhatsAppIcon } from './ui/Button'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'

const services = [
  {
    title: 'Corte sob medida',
    text: 'Chapas de MDF cortadas com precisão industrial a partir do seu plano de corte, nas medidas exatas do projeto.',
    image: 'a-strips',
    alt: 'Peças de MDF recém-cortadas na mesa da máquina',
  },
  {
    title: 'Usinagem CNC',
    text: 'Furações, rasgos e encaixes feitos na máquina, com repetibilidade da primeira à última peça.',
    image: 'a-cnc-red',
    alt: 'Máquina CNC da Kitplan usinando painel de MDF',
  },
  {
    title: 'Fitagem de bordas',
    text: 'Acabamento das bordas na coladeira industrial, com fita bem aplicada e aparência de móvel de fábrica.',
    image: 'a-edgebander',
    alt: 'Coladeira de bordas industrial em operação',
  },
  {
    title: 'Organização das peças',
    text: 'Peças separadas e identificadas por projeto, para a montagem fluir sem caça ao material.',
    image: 'f-stacks',
    alt: 'Peças cortadas separadas em lotes por projeto',
  },
  {
    title: 'Embalagem para transporte',
    text: 'Material embalado e protegido, pronto para seguir para a sua marcenaria ou direto para a obra.',
    image: 'mock-box',
    alt: 'Embalagem da Kitplan para transporte das peças',
  },
]
const DURATION = 5500

export function Services() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const lb = useLightbox()

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setActive((a) => (a + 1) % services.length), DURATION)
    return () => clearTimeout(t)
  }, [active, paused])

  const s = services[active]
  const media = services.map((x) => ({ src: img(x.image), alt: x.alt, caption: x.title }))

  return (
    <section id="solucoes" className="section bg-navy text-white">
      <div className="container-x">
        <SectionTitle
          tone="dark"
          title="Do plano de corte à peça pronta"
          text="Corte, usinagem, fitagem e organização pensados para facilitar o seu trabalho. Você recebe o material pronto para a montagem."
        />

        <div
          className="mt-14 grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Foto do serviço ativo, troca sozinha */}
          <button
            onClick={() => lb.open(media, active)}
            aria-label={`Ampliar foto: ${s.title}`}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-900 lg:aspect-[5/4]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={active}
                src={img(s.image)}
                alt={s.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="kenburns absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </button>

          {/* Lista de serviços */}
          <ul className="flex flex-col">
            {services.map((item, k) => {
              const on = k === active
              return (
                <li key={item.title} className="border-b border-white/10 last:border-b-0">
                  <button onClick={() => setActive(k)} className="group flex w-full items-baseline gap-5 py-5 text-left" aria-expanded={on}>
                    <span className={`display w-7 shrink-0 text-[15px] tabular-nums transition-colors ${on ? 'text-orange' : 'text-white/35'}`}>
                      {String(k + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">
                      <span className={`display block text-[clamp(1.2rem,1.9vw,1.5rem)] transition-colors ${on ? 'text-white' : 'text-white/55 group-hover:text-white/85'}`}>
                        {item.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="block overflow-hidden"
                          >
                            <span className="block pt-2.5 text-[15.5px] leading-relaxed text-white/75">{item.text}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-16 flex flex-col items-center gap-5 rounded-2xl bg-white/[0.06] px-6 py-8 text-center sm:px-10 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <p className="display text-[20px]">Envie o projeto do seu jeito</p>
            <p className="mt-1.5 text-[15.5px] text-white/75">Plano de corte, lista de peças ou projeto pelo CorteCloud. Nossa equipe confere tudo e retorna com o orçamento.</p>
          </div>
          <Button href={whatsappLink('Olá, Kitplan! Quero enviar um projeto para orçamento.')} external className="shrink-0" icon={<WhatsAppIcon className="size-[18px]" />}>
            Enviar meu projeto
          </Button>
        </div>
      </div>
    </section>
  )
}
