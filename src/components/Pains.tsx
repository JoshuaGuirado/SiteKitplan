import { motion } from 'motion/react'
import { CalendarClock, Factory, Hammer, PackageX, Ruler, Truck } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { fadeUpChild, staggerParent } from './ui/motion'

const pains = [
  {
    icon: Factory,
    pain: 'Produção no limite',
    fix: 'Você vende mais sem precisar fabricar tudo sozinho. A Kitplan entra na fabricação e você mantém o seu cliente.',
  },
  {
    icon: Hammer,
    pain: 'Máquina cara e falta de espaço',
    fix: 'Use nosso parque industrial em vez de investir em seccionadora, CNC e coladeira de bordas.',
  },
  {
    icon: Truck,
    pain: 'Fornecedor distante e prazo longo',
    fix: 'Fábrica na região de Maringá, com comunicação direta e agilidade no fornecimento.',
  },
  {
    icon: Ruler,
    pain: 'Erro de medida e retrabalho',
    fix: 'Corte com tecnologia de fábrica: a medida certa desde o início, e o resto do processo flui melhor.',
  },
  {
    icon: PackageX,
    pain: 'Peças misturadas na obra',
    fix: 'Materiais organizados e embalados, prontos para dar sequência à montagem sem perder tempo.',
  },
  {
    icon: CalendarClock,
    pain: 'Agenda lotada no fim de ano',
    fix: 'Antes de recusar um cliente, conte com a Kitplan para absorver a demanda da sua marcenaria.',
  },
]

export function Pains() {
  return (
    <section className="relative bg-white py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Para marceneiros e lojistas"
          title="Você vende. O cliente aprova. Mas a produção já está no limite?"
          highlight={['limite?']}
          subtitle="Vender mais não precisa significar produzir tudo sozinho. Veja os gargalos que a Kitplan resolve na sua rotina."
        />

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-8%' }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {pains.map(({ icon: Icon, pain, fix }) => (
            <motion.li
              key={pain}
              variants={fadeUpChild}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group relative overflow-hidden rounded-3xl bg-paper p-7 text-center ring-1 ring-black/5"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-orange transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-white text-navy shadow-sm ring-1 ring-black/5 transition-all duration-500 group-hover:bg-navy group-hover:text-orange">
                <Icon className="size-6" />
              </span>
              <h3 className="display mt-5 text-[18px] text-navy">{pain}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                <span className="font-semibold text-brand">Com a Kitplan: </span>
                {fix}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
