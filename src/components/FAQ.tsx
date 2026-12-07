import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { EASE, Reveal } from './ui/motion'
import { SITE } from '../lib/config'

const faqs = [
  {
    q: 'Preciso ter máquinas ou estrutura de corte para trabalhar com a Kitplan?',
    a: 'Não. Essa é justamente a proposta: a Kitplan faz o corte, a usinagem, a fitagem e a organização das peças. Você recebe o material pronto para dar sequência à montagem.',
  },
  {
    q: 'Como envio o meu projeto?',
    a: 'Você pode enviar o plano de corte, a lista de peças ou o projeto pelo WhatsApp, ou organizar as peças pelo CorteCloud. Nossa equipe confere as informações e retorna com o orçamento.',
  },
  {
    q: 'Quais serviços estão incluídos?',
    a: 'Corte sob medida em MDF, usinagem CNC, fitagem de bordas, organização das peças por projeto e embalagem. No orçamento, detalhamos exatamente o que entra no seu pedido.',
  },
  {
    q: 'Vocês atendem marceneiros autônomos e pedidos menores?',
    a: 'Sim. Atendemos de marceneiros autônomos a marcenarias de grande porte, além de lojas de planejados e empresas do setor moveleiro.',
  },
  {
    q: 'Qual é o prazo de produção?',
    a: 'O prazo varia conforme o volume e a complexidade do pedido, e é informado de forma clara já no orçamento, antes de qualquer peça ir para a máquina.',
  },
  {
    q: 'Onde a Kitplan fica e qual região vocês atendem?',
    a: `Nossa fábrica fica em ${SITE.city}, com foco comercial em ${SITE.region}. Fale com a gente para consultar as condições de entrega ou retirada para a sua cidade.`,
  },
]

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <li className={`rounded-2xl bg-white ring-1 transition-shadow duration-500 ${open ? 'shadow-[0_20px_50px_-30px_rgba(10,26,63,0.4)] ring-brand/20' : 'ring-black/5'}`}>
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7">
        <span className="display text-[16.5px] leading-snug text-navy">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0, backgroundColor: open ? '#0047BB' : '#F6F5F1', color: open ? '#fff' : '#0A1A3F' }}
          transition={{ duration: 0.35 }}
          className="grid size-9 shrink-0 place-items-center rounded-full"
        >
          <Plus className="size-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[15.5px] leading-relaxed text-muted sm:px-7">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="relative bg-paper py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas que todo marceneiro faz" highlight={['marceneiro']} />
        <Reveal>
          <ul className="mx-auto mt-14 grid max-w-[820px] gap-3">
            {faqs.map((f, i) => (
              <Item key={f.q} {...f} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
