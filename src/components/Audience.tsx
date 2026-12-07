import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE, SectionTitle } from './ui/Fade'
import { Button, WhatsAppIcon } from './ui/Button'
import { useLightbox } from './ui/Lightbox'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'

const profiles = [
  {
    tab: 'Marceneiros autônomos',
    title: 'Atenda mais clientes sem montar uma fábrica',
    text: 'Você cuida do projeto e da montagem. A Kitplan entrega as peças prontas para você ganhar escala sem investir em máquinas.',
    points: ['Sem custo com equipamentos', 'Mais obras no mesmo mês', 'Padrão de acabamento de indústria'],
    image: 'a-hands',
    msg: 'Olá, Kitplan! Sou marceneiro autônomo e quero um orçamento.',
  },
  {
    tab: 'Marcenarias',
    title: 'Mais capacidade sem aumentar a estrutura',
    text: 'Terceirize o corte e a fitagem e libere a sua equipe para montagem, acabamento e novos projetos.',
    points: ['Equipe focada no que gera valor', 'Capacidade extra na alta temporada', 'Previsibilidade de prazo'],
    image: 'a-edge-wide',
    msg: 'Olá, Kitplan! Tenho uma marcenaria e quero um orçamento.',
  },
  {
    tab: 'Lojas de planejados',
    title: 'Venda com segurança, entregue no prazo',
    text: 'Um parceiro de produção próximo, para você prometer prazos com tranquilidade e manter o padrão em cada ambiente.',
    points: ['Parceiro industrial na região', 'Peças organizadas por projeto', 'Comunicação direta com a fábrica'],
    image: 'f-racks',
    msg: 'Olá, Kitplan! Tenho uma loja de planejados e quero um orçamento.',
  },
  {
    tab: 'Empresas moveleiras',
    title: 'Fornecimento regional e constante',
    text: 'Para empresas que precisam de volume e regularidade, com a agilidade de uma indústria perto de casa.',
    points: ['Atendimento a demandas recorrentes', 'Estrutura industrial', 'Logística regional'],
    image: 'f-floor',
    msg: 'Olá, Kitplan! Represento uma empresa moveleira e quero um orçamento.',
  },
]

export function Audience() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const lb = useLightbox()

  // troca de perfil sozinha até a pessoa escolher um
  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setActive((a) => (a + 1) % profiles.length), 7000)
    return () => clearTimeout(t)
  }, [active, auto])

  const p = profiles[active]

  return (
    <section id="para-quem" className="section bg-paper">
      <div className="container-x">
        <SectionTitle title="Uma extensão da operação de quem trabalha com móveis" text="A Kitplan atende diferentes perfis do setor moveleiro, sempre com o mesmo compromisso: precisão e agilidade." />

        <div role="tablist" className="mx-auto mt-12 grid max-w-max grid-cols-2 gap-1 rounded-xl bg-white p-1.5 shadow-[0_1px_2px_rgba(10,26,63,0.06)] md:flex">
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

        <div className="mt-10 overflow-hidden rounded-2xl bg-white">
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
