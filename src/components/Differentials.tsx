import { useRef, type MouseEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { Boxes, Crosshair, Gauge, MapPinned, PackageCheck, Ruler, Timer, Wrench } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading'
import { fadeUpChild, staggerParent } from './ui/motion'

const list = [
  { icon: Ruler, title: 'Cortado sob medida', text: 'Cada peça nas medidas do seu projeto, sem sobras para ajustar na obra.' },
  { icon: Crosshair, title: 'Precisão nos cortes', text: 'Tecnologia de fábrica para encaixe perfeito e acabamento consistente.' },
  { icon: Boxes, title: 'Organizado e embalado', text: 'Material separado e protegido, pronto para seguir para a montagem.' },
  { icon: MapPinned, title: 'Proximidade regional', text: 'Indústria em Paiçandu, atendendo Maringá e região de perto.' },
  { icon: Timer, title: 'Agilidade no fornecimento', text: 'Menos espera do que depender de fornecedores distantes.' },
  { icon: Gauge, title: 'Mais tempo de produção', text: 'Sua equipe deixa o corte de lado e ganha horas para montar e vender.' },
  { icon: Wrench, title: 'Menos estrutura própria', text: 'Sem investir em máquinas, manutenção e espaço para o corte.' },
  { icon: PackageCheck, title: 'Praticidade de ponta a ponta', text: 'Do envio do projeto ao recebimento das peças, tudo descomplicado.' },
]

function SpotCard({ icon: Icon, title, text }: (typeof list)[number]) {
  const ref = useRef<HTMLLIElement>(null)
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)
  const bg = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(247,173,80,0.18), transparent 70%)`

  const onMove = (e: MouseEvent<HTMLLIElement>) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <motion.li
      ref={ref}
      variants={fadeUpChild}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(-200)
        my.set(-200)
      }}
      className="group relative overflow-hidden rounded-3xl bg-white/[0.04] p-7 text-center ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.07]"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <span className="relative mx-auto grid size-12 place-items-center rounded-2xl bg-orange/15 text-orange transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
        <Icon className="size-6" />
      </span>
      <h3 className="display relative mt-5 text-[18px] text-white">{title}</h3>
      <p className="relative mt-2 text-[14.5px] leading-relaxed text-white/75">{text}</p>
    </motion.li>
  )
}

export function Differentials() {
  return (
    <section id="diferenciais" className="grain relative overflow-hidden bg-brand py-28 text-white sm:py-32">
      <div className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-navy/50 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 -bottom-40 size-[520px] rounded-full bg-orange/20 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          tone="dark"
          eyebrow="Diferenciais"
          title="Por que marceneiros escolhem a Kitplan"
          highlight={['Kitplan']}
          subtitle="Confiança, precisão e capacidade produtiva para você crescer sem aumentar a sua estrutura."
        />
        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-8%' }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {list.map((d) => (
            <SpotCard key={d.title} {...d} />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
