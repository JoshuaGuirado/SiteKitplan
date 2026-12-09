import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE, SectionTitle } from './ui/Fade'
import { Button, WhatsAppIcon } from './ui/Button'
import { useLightbox } from './ui/Lightbox'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'
import { useAutoCycle } from '../lib/useAutoCycle'

const profiles = [
  {
    tab: 'Marceneiros autônomos',
    title: 'Aceite projetos maiores e mais elaborados',
    text: 'Com a estrutura da Kitplan, você oferece acabamentos e usinagens que exigiriam máquinas próprias e foca no projeto e na montagem.',
    points: ['Mais tipos de projeto para vender', 'Qualidade de indústria em cada peça', 'Sem investimento em maquinário'],
    image: 'a-cnc-panel',
    msg: 'Olá, Kitplan! Sou marceneiro autônomo e quero um orçamento.',
  },
  {
    tab: 'Marcenarias',
    title: 'Mais capacidade para crescer',
    text: 'Some a capacidade produtiva da Kitplan à sua e atenda mais clientes, com a equipe dedicada à montagem, ao acabamento e a novos projetos.',
    points: ['Aumento da capacidade produtiva', 'Equipe focada no que gera valor', 'Previsibilidade de prazo'],
    image: 'a-edge-wide',
    msg: 'Olá, Kitplan! Tenho uma marcenaria e quero um orçamento.',
  },
  {
    tab: 'Lojas de planejados',
    title: 'Um parceiro industrial para vender mais',
    text: 'Amplie o portfólio da loja com acabamentos e usinagens especiais, mantendo o mesmo padrão em cada ambiente.',
    points: ['Portfólio mais amplo', 'Padrão de acabamento constante', 'Contato direto com a fábrica'],
    image: 'w-racks-2',
    msg: 'Olá, Kitplan! Tenho uma loja de planejados e quero um orçamento.',
  },
  {
    tab: 'Empresas moveleiras',
    title: 'Estrutura industrial com atendimento próximo',
    text: 'Para empresas que precisam de volume, regularidade e precisão, com atendimento em Maringá e em toda a região.',
    points: ['Atendimento a demandas recorrentes', 'Precisão industrial', 'Atendimento em toda a região'],
    image: 'w-cnc',
    msg: 'Olá, Kitplan! Represento uma empresa moveleira e quero um orçamento.',
  },
]

export function Audience() {
  // troca de perfil sozinha até a pessoa escolher um
  const [auto, setAuto] = useState(true)
  const { ref, active, setActive } = useAutoCycle(profiles.length, 7000, { paused: !auto, resetOnEnter: auto })
  const lb = useLightbox()

  const p = profiles[active]

  return (
    <section id="para-quem" ref={ref} className="section bg-white">
      <div className="container-x">
        <SectionTitle title="Uma extensão da operação de quem trabalha com móveis" text="A Kitplan atende diferentes perfis do setor moveleiro, sempre com o mesmo compromisso: precisão e agilidade." />

        <div role="tablist" className="mx-auto mt-12 grid max-w-max grid-cols-2 gap-1 rounded-xl bg-mist p-1.5 md:flex">
          {profiles.map((pr, k) => (
            <button
              key={pr.tab}
              role="tab"
              aria-selected={k === active}
              onClick={() => {
                setAuto(false)
                setActive(k)
              }}
              className={`relative rounded-lg px-3 py-2.5 text-[13.5px] font-semibold transition-colors sm:px-4 sm:text-[14.5px] md:whitespace-nowrap ${k === active ? 'text-white' : 'text-navy/70 hover:text-navy'}`}
            >
              {k === active && <motion.span layoutId="aud-tab" className="absolute inset-0 rounded-lg bg-navy" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              <span className="relative">{pr.tab}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl bg-mist">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="grid md:grid-cols-2"
            >
              <button onClick={() => lb.open([{ src: img(p.image), alt: p.title }], 0)} aria-label="Ampliar foto" className="overflow-hidden">
                <img src={img(p.image)} alt="" className="kenburns h-64 w-full object-cover md:h-full md:min-h-[400px]" />
              </button>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <h3 className="display text-[clamp(1.45rem,2.4vw,1.9rem)] text-navy">{p.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15.5px] text-navy">
                      <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-orange" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <Button href={whatsappLink(p.msg)} external variant="navy" className="mt-8 self-start" icon={<WhatsAppIcon className="size-[18px]" />}>
                  Falar com a Kitplan
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
