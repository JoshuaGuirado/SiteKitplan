import { motion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { Selo } from './ui/brand'
import { EASE } from './ui/motion'

const rows = [
  ['Investir em seccionadora, CNC e coladeira', 'Estrutura industrial pronta, sem investimento em máquinas'],
  ['Equipe parada no corte e na fitagem', 'Equipe focada em montagem, vendas e projetos'],
  ['Sobras e desperdício de chapa', 'Corte otimizado a partir do plano de corte'],
  ['Retrabalho por erro de medida', 'Precisão de fábrica e encaixe certo'],
  ['Peças soltas e misturadas na obra', 'Peças organizadas e embaladas'],
  ['Recusar clientes na alta temporada', 'Capacidade extra para crescer com segurança'],
]

export function Comparison() {
  return (
    <section className="relative bg-white py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Comparativo"
          title="Produzir tudo sozinho ou contar com a Kitplan?"
          highlight={['Kitplan?']}
          subtitle="Terceirizar o corte não é perder controle: é ganhar tempo e previsibilidade para fazer a sua marcenaria crescer."
        />

        <div className="mx-auto mt-16 grid max-w-[980px] gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="rounded-[2rem] bg-paper p-7 ring-1 ring-black/5 sm:p-9"
          >
            <p className="display text-center text-[18px] text-navy/60">Produzindo tudo internamente</p>
            <ul className="mt-7 grid gap-4">
              {rows.map(([bad]) => (
                <li key={bad} className="flex items-start gap-3 text-[15.5px] text-muted">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-black/5">
                    <X className="size-3.5 text-muted" strokeWidth={3} />
                  </span>
                  {bad}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-[0_40px_80px_-40px_rgba(0,71,187,0.6)] ring-1 ring-white/10 sm:p-9"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-brand/50 blur-3xl" />
            <p className="display relative flex items-center justify-center gap-2.5 text-[18px]">
              <Selo className="size-6" /> Com a Kitplan
            </p>
            <ul className="relative mt-7 grid gap-4">
              {rows.map(([, good], i) => (
                <motion.li
                  key={good}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: EASE }}
                  className="flex items-start gap-3 text-[15.5px] text-white/90"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-orange">
                    <Check className="size-3.5 text-navy" strokeWidth={3} />
                  </span>
                  {good}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
