import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { EASE, Fade, SectionTitle } from './ui/Fade'

const faqs = [
  {
    q: 'Preciso ter máquinas para trabalhar com a Kitplan?',
    a: 'Não. A Kitplan faz o corte, a usinagem e a fitagem, e entrega as peças organizadas e embaladas para você seguir com a montagem.',
  },
  {
    q: 'Vocês elaboram o plano de corte?',
    a: 'Sim. Você pode enviar o plano de corte pronto ou mandar o projeto e a lista de peças, e a nossa equipe elabora o plano para você.',
  },
  {
    q: 'Quais serviços e trabalhos vocês fazem?',
    a: 'Corte sob medida, usinagem CNC, fitagem de bordas, organização e embalagem, além de peças para móveis orgânicos, portas provençais, puxadores cava, usinagens especiais e trabalhos de maior complexidade.',
  },
  {
    q: 'Vocês atendem marceneiros autônomos e pedidos menores?',
    a: 'Sim. Atendemos desde marceneiros autônomos até marcenarias, lojas de planejados e empresas moveleiras. Fale com a gente pelo WhatsApp e conte sobre o seu projeto.',
  },
  {
    q: 'Qual é o prazo de produção?',
    a: 'O prazo depende do volume e dos acabamentos do projeto. Ele é informado junto com o orçamento, antes de qualquer peça entrar em produção.',
  },
  {
    q: 'Onde a Kitplan fica e quais cidades vocês atendem?',
    a: 'Nossa fábrica fica em Paiçandu (PR), ao lado de Maringá, e atendemos marcenarias de Maringá e de diversas cidades da região.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="section bg-mist">
      <div className="container-x">
        <SectionTitle title="Perguntas frequentes" />
        <Fade className="mx-auto mt-12 max-w-[820px] divide-y divide-line rounded-2xl bg-white px-6 sm:px-9">
          {faqs.map((f, k) => {
            const on = open === k
            return (
              <div key={f.q}>
                <button onClick={() => setOpen(on ? null : k)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="display text-[16.5px] text-navy sm:text-[17.5px]">{f.q}</span>
                  <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.3 }} className="shrink-0 text-brand">
                    <Plus className="size-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Fade>
      </div>
    </section>
  )
}
