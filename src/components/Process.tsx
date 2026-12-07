import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Fade, SectionTitle } from './ui/Fade'
import { Button, WhatsAppIcon } from './ui/Button'
import { whatsappLink } from '../lib/config'

const steps = [
  { title: 'Você envia o projeto', text: 'Plano de corte, lista de peças ou projeto, pelo WhatsApp ou pelo CorteCloud.' },
  { title: 'Recebe o orçamento', text: 'Conferimos medidas, materiais e acabamentos e passamos valor e prazo.' },
  { title: 'A Kitplan produz', text: 'Corte, usinagem CNC e fitagem de bordas com estrutura industrial.' },
  { title: 'Organizamos e embalamos', text: 'Peças separadas por projeto e protegidas para o transporte.' },
  { title: 'Você monta e entrega', text: 'Com o material pronto, você foca na montagem e no seu cliente.' },
]

export function Process() {
  // destaque que percorre as etapas sozinho
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="como-funciona" className="section bg-white">
      <div className="container-x">
        <SectionTitle title="Do clique à entrega, sem complicação" text="Um processo simples, em cinco etapas, para você terceirizar a parte pesada da produção com segurança." />

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, k) => {
            const on = k === active
            return (
              <li key={s.title} className="text-center">
                <Fade delay={k * 0.06}>
                  <motion.span
                    animate={{ scale: on ? 1.1 : 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className={`display inline-block text-[52px] leading-none ${on ? 'text-orange' : 'text-brand'}`}
                  >
                    {k + 1}
                  </motion.span>
                  <h3 className="display mt-4 text-[18px] text-navy">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-[260px] text-[15px] leading-relaxed text-muted">{s.text}</p>
                </Fade>
              </li>
            )
          })}
        </ol>

        <div className="mt-14 flex justify-center">
          <Button href={whatsappLink('Olá, Kitplan! Quero enviar um projeto para orçamento.')} external variant="blue" icon={<WhatsAppIcon className="size-[18px]" />}>
            Começar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
