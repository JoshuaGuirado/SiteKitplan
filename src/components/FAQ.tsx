import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { EASE, Fade, SectionTitle } from './ui/Fade'

const faqs = [
  {
    q: 'Preciso ter máquinas ou estrutura de corte para trabalhar com a Kitplan?',
    a: 'Não. Essa é justamente a proposta: a Kitplan faz o corte, a usinagem, a fitagem e a organização das peças. Você recebe o material pronto para dar sequência à montagem.',
  },
  {
    q: 'Como envio o meu projeto?',
    a: 'Você pode mandar o plano de corte, a lista de peças ou o projeto pelo WhatsApp ou pelo CorteCloud. Nossa equipe confere as informações e retorna com o orçamento.',
  },
  {
    q: 'Quais serviços estão incluídos?',
    a: 'Corte sob medida, usinagem CNC, fitagem de bordas, organização das peças por projeto e embalagem para transporte.',
  },
  {
    q: 'Vocês atendem marceneiros autônomos e pedidos menores?',
    a: 'Sim. Atendemos desde marceneiros autônomos até marcenarias, lojas de planejados e empresas moveleiras. Fale com a gente pelo WhatsApp e conte o tamanho do seu projeto.',
  },
  {
    q: 'Qual é o prazo de produção?',
    a: 'O prazo depende do volume e dos acabamentos do projeto. Ele é informado junto com o orçamento, antes de qualquer peça entrar em produção.',
  },
  {
    q: 'Onde a Kitplan fica e qual região vocês atendem?',
    a: 'Nossa fábrica fica em Paiçandu (PR), ao lado de Maringá, e atendemos Maringá e região.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="section bg-white">
      <div className="container-x">
        <SectionTitle title="Perguntas frequentes" />
        <Fade className="mx-auto mt-12 max-w-[820px] divide-y divide-line rounded-2xl border border-line bg-white px-6 sm:px-9">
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
