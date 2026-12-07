import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Building2, CheckCircle2, Hammer, Store, Users } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Button, WhatsAppIcon } from './ui/Button'
import { EASE, Reveal } from './ui/motion'
import { whatsappLink } from '../lib/config'

const tabs = [
  {
    id: 'autonomo',
    icon: Hammer,
    label: 'Marceneiros autônomos',
    title: 'Atenda mais clientes sem montar uma fábrica',
    text: 'Você cuida do projeto e da montagem. A Kitplan entrega as peças prontas para você ganhar escala sem investir em máquinas.',
    points: ['Sem custo com equipamentos', 'Mais obras no mesmo mês', 'Padrão de acabamento de indústria'],
    img: '/images/operator-cut.webp',
  },
  {
    id: 'marcenaria',
    icon: Users,
    label: 'Marcenarias',
    title: 'Capacidade extra quando a demanda aperta',
    text: 'De pequeno a grande porte: absorva picos de pedidos, reduza gargalos no corte e mantenha os prazos com seus clientes.',
    points: ['Libera sua equipe para montagem', 'Menos desperdício de chapa', 'Prazo combinado no orçamento'],
    img: '/images/cut-strips.webp',
  },
  {
    id: 'lojas',
    icon: Store,
    label: 'Lojas de planejados',
    title: 'Venda planejados com um parceiro industrial',
    text: 'Concentre esforço no showroom e nas vendas. A produção das peças fica com quem tem estrutura para isso.',
    points: ['Fornecedor próximo e confiável', 'Qualidade consistente por pedido', 'Mais margem com corte otimizado'],
    img: '/images/result-closet.webp',
  },
  {
    id: 'empresas',
    icon: Building2,
    label: 'Empresas moveleiras',
    title: 'Terceirize etapas e ganhe eficiência',
    text: 'Use a estrutura da Kitplan para etapas de corte, usinagem e fitagem, e foque a sua operação no que é estratégico.',
    points: ['Corte, usinagem e fitagem', 'Organização por projeto', 'Atendimento direto com a fábrica'],
    img: '/images/factory-line.webp',
  },
]

export function Audience() {
  const [active, setActive] = useState(tabs[0].id)
  const tab = tabs.find((t) => t.id === active)!

  return (
    <section id="para-quem" className="relative bg-paper py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Para quem é"
          title="Uma extensão da operação de quem trabalha com móveis"
          highlight={['extensão']}
          subtitle="A Kitplan atende diferentes perfis do setor moveleiro, sempre com o mesmo compromisso: precisão e agilidade."
        />

        <Reveal className="mt-12 flex justify-center">
          <div role="tablist" aria-label="Perfis de clientes" className="flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-white p-1.5 ring-1 ring-black/5 [scrollbar-width:none]">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={active === id}
                onClick={() => setActive(id)}
                className={`relative flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-medium transition-colors duration-300 ${
                  active === id ? 'text-white' : 'text-navy/70 hover:text-navy'
                }`}
              >
                {active === id && (
                  <motion.span layoutId="aud-pill" className="absolute inset-0 rounded-xl bg-navy" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <Icon className="relative size-4" />
                <span className="relative whitespace-nowrap">{label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid md:grid-cols-[1fr_1.15fr]"
            >
              <div className="relative min-h-[280px] overflow-hidden md:min-h-[440px]">
                <motion.img
                  src={tab.img}
                  alt={tab.label}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.1, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col items-center justify-center p-8 text-center sm:p-12">
                <h3 className="display text-[clamp(1.4rem,2.4vw,1.9rem)] text-navy">{tab.title}</h3>
                <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-muted">{tab.text}</p>
                <ul className="mt-7 grid gap-3 text-left">
                  {tab.points.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: EASE }}
                      className="flex items-center gap-3 text-[15.5px] text-ink/85"
                    >
                      <CheckCircle2 className="size-5 shrink-0 text-brand" /> {p}
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-9">
                  <Button
                    href={whatsappLink(`Olá, Kitplan! Sou do perfil "${tab.label}" e gostaria de um orçamento.`)}
                    external
                    variant="dark"
                    icon={<WhatsAppIcon className="size-[18px]" />}
                  >
                    Falar com a Kitplan
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
