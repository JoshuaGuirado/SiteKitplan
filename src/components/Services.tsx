import { motion } from 'motion/react'
import { Cloud, FileText, MessageCircle } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { EASE } from './ui/motion'

type Item = {
  n: string
  title: string
  text: string
  img: string
  alt: string
  className: string
  pos?: string
}

const items: Item[] = [
  {
    n: '01',
    title: 'Corte sob medida',
    text: 'Chapas de MDF cortadas com precisão industrial a partir do seu plano de corte, nas medidas exatas do projeto.',
    img: '/images/cnc-red.webp',
    alt: 'Centro de usinagem CNC cortando chapa de MDF',
    className: 'lg:col-span-2 lg:row-span-2',
    pos: 'object-[50%_55%]',
  },
  {
    n: '02',
    title: 'Usinagem CNC',
    text: 'Furações, rasgos e encaixes feitos na máquina, com repetibilidade.',
    img: '/images/cnc-head.webp',
    alt: 'Cabeçote CNC em operação',
    className: '',
  },
  {
    n: '03',
    title: 'Fitagem de bordas',
    text: 'Acabamento das bordas com coladeira industrial.',
    img: '/images/edgebander.webp',
    alt: 'Coladeira de bordas industrial',
    className: '',
  },
  {
    n: '04',
    title: 'Organização das peças',
    text: 'Peças separadas e organizadas por projeto, para a montagem fluir sem caça ao material.',
    img: '/images/factory-stack.webp',
    alt: 'Peças cortadas organizadas em pallets na fábrica',
    className: 'lg:col-span-2',
  },
  {
    n: '05',
    title: 'Embalagem para o transporte',
    text: 'Material devidamente embalado, protegido e pronto para seguir para a sua marcenaria ou obra.',
    img: '/images/mock-box.webp',
    alt: 'Embalagem com a identidade visual da Kitplan',
    className: 'lg:col-span-2',
  },
]

function Card({ item, i }: { item: Item; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
      className={`group relative min-h-[280px] overflow-hidden rounded-3xl bg-navy-800 ring-1 ring-white/10 ${item.className}`}
    >
      <img
        src={item.img}
        alt={item.alt}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] ${item.pos ?? ''}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/0" />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <span className="display self-start rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/80 ring-1 ring-white/15 backdrop-blur">
          {item.n}
        </span>
        <div className="mt-auto pt-24">
          <h3 className="display text-[22px] text-white">{item.title}</h3>
          <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-white/70">{item.text}</p>
        </div>
      </div>
    </motion.article>
  )
}

export function Services() {
  return (
    <section id="solucoes" className="grain relative overflow-hidden bg-navy py-28 text-white sm:py-32">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand/30 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          eyebrow="Soluções"
          title="Do plano de corte à peça pronta, cada etapa com cuidado"
          highlight={['peça', 'pronta,']}
          subtitle="Corte, usinagem, fitagem e organização pensados para facilitar o seu trabalho depois. Você recebe o material pronto para dar sequência à produção."
        />

        <div className="mt-16 grid auto-rows-[minmax(280px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Card key={it.n} item={it} i={i} />
          ))}

          {/* card sem imagem: como enviar o projeto */}
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl bg-brand p-6 sm:col-span-2 sm:p-7"
          >
            <div className="absolute -top-20 -right-20 size-64 rounded-full bg-white/10 blur-2xl" />
            <span className="display rounded-full bg-white/15 px-3 py-1 text-[12px] text-white/90">06</span>
            <h3 className="display mt-6 text-[22px]">Envie o projeto do seu jeito</h3>
            <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-white/80">
              Mande seu plano de corte, lista de peças ou projeto. Nossa equipe confere tudo e retorna com o orçamento.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                { icon: MessageCircle, t: 'WhatsApp' },
                { icon: Cloud, t: 'CorteCloud' },
                { icon: FileText, t: 'Plano de corte / lista de peças' },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[13.5px] ring-1 ring-white/20">
                  <Icon className="size-4 text-orange" /> {t}
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
