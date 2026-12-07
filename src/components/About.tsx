import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Clock3, Handshake, Layers } from 'lucide-react'
import { Reveal, fadeUpChild, staggerParent } from './ui/motion'
import { Selo } from './ui/brand'

const statement =
  'A Kitplan não vende apenas materiais. Entrega praticidade, produtividade e agilidade para quem trabalha com móveis.'
const strong = ['praticidade,', 'produtividade', 'agilidade']

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  const isStrong = strong.includes(word)
  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span style={{ opacity }} className={isStrong ? 'text-brand' : undefined}>
        {word}
      </motion.span>
    </span>
  )
}

const pillars = [
  {
    icon: Handshake,
    title: 'Extensão da sua operação',
    text: 'Atuamos como o braço industrial da sua marcenaria ou loja, sem você precisar investir em máquinas ou espaço.',
  },
  {
    icon: Layers,
    title: 'Foco no que gera valor',
    text: 'Enquanto preparamos as peças, você concentra energia nas vendas, nos projetos e na montagem.',
  },
  {
    icon: Clock3,
    title: 'Agilidade regional',
    text: 'Fábrica em Paiçandu, perto de Maringá: menos espera, menos frete e um fornecedor que você conhece.',
  },
]

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = statement.split(' ')

  return (
    <section id="sobre" className="relative overflow-hidden bg-paper py-28 sm:py-36">
      <div className="container-x">
        <Reveal className="flex justify-center">
          <span className="eyebrow text-brand">
            <span className="h-px w-6 bg-brand" /> Quem é a Kitplan <span className="h-px w-6 bg-brand" />
          </span>
        </Reveal>

        <p
          ref={ref}
          className="display mx-auto mt-8 max-w-[960px] text-center text-[clamp(1.7rem,3.6vw,3rem)] leading-[1.15] text-navy"
        >
          {words.map((w, i) => {
            const start = i / words.length
            return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 1 / words.length]} />
          })}
        </p>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-[640px] text-center text-[17px] leading-relaxed text-muted">
            Somos uma indústria do setor moveleiro, localizada em Paiçandu (PR), especializada no fornecimento de materiais para
            marceneiros, lojistas e empresas de móveis. Seu projeto chega até nós e volta em peças cortadas nas medidas certas,
            organizadas e embaladas, prontas para seguir para a montagem.
          </p>
        </Reveal>

        <div className="mt-20 grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          {/* imagem no formato do selo da marca */}
          <Reveal className="relative mx-auto w-full max-w-[480px]">
            <div className="relative aspect-[477/412] [clip-path:url(#clip-selo)]">
              <img src="/images/team-cnc.webp" alt="Colaborador da Kitplan operando máquina CNC" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand/40 to-transparent" />
            </div>
            <motion.div
              initial={{ rotate: -20, scale: 0.6, opacity: 0 }}
              whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
              className="absolute -right-2 -bottom-4 sm:-right-6"
            >
              <Selo className="size-24 drop-shadow-xl sm:size-28" />
            </motion.div>
          </Reveal>

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-10%' }}
            className="grid gap-4"
          >
            {pillars.map(({ icon: Icon, title, text }) => (
              <motion.li
                key={title}
                variants={fadeUpChild}
                className="group flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_20px_50px_-25px_rgba(10,26,63,0.35)] sm:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/8 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <span>
                  <span className="display block text-[19px] text-navy">{title}</span>
                  <span className="mt-1.5 block text-[15.5px] leading-relaxed text-muted">{text}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
