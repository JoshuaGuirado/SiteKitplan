import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Fade, SectionTitle } from './ui/Fade'
import { Modal } from './ui/Modal'
import { Button, WhatsAppIcon } from './ui/Button'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'

type Pain = {
  title: string
  short: string
  image: string
  pos?: string
  problem: string
  solution: string
  gains: string[]
}

const pains: Pain[] = [
  {
    title: 'Produção no limite',
    short: 'Vende bem, mas a oficina não dá conta de tudo.',
    image: 'a-cnc-back',
    pos: '50% 32%',
    problem:
      'O cliente aprova o projeto, mas a fila de produção já está cheia. Cada novo pedido vira hora extra, atraso ou um orçamento que você deixa de fechar.',
    solution:
      'A Kitplan assume a parte pesada da fabricação: corte, usinagem e fitagem. Você continua dono do cliente e do projeto, e passa a entregar mais sem aumentar a equipe.',
    gains: ['Mais pedidos atendidos no mês', 'Equipe focada em montagem e acabamento', 'Prazo mais previsível para o cliente final'],
  },
  {
    title: 'Máquina cara e falta de espaço',
    short: 'Seccionadora, CNC e coladeira custam caro e ocupam a oficina.',
    image: 'f-cnc-area',
    problem:
      'Montar um parque de máquinas exige investimento alto, manutenção constante, energia e um galpão maior. Para muitas marcenarias, a conta não fecha.',
    solution:
      'Você usa a estrutura industrial da Kitplan como se fosse sua. Sem comprar máquina, sem manutenção e sem ampliar o espaço, recebe peças com padrão de fábrica.',
    gains: ['Nenhum investimento em equipamentos', 'Sem custo de manutenção e operador', 'Oficina livre para montagem'],
  },
  {
    title: 'Fornecedor distante e prazo longo',
    short: 'Esperar semanas pelas peças trava a obra.',
    image: 'f-forklift',
    problem:
      'Depender de fornecedores de outras cidades significa frete caro, comunicação difícil e prazos longos. Qualquer ajuste vira uma nova espera.',
    solution:
      'A Kitplan fica em Paiçandu, ao lado de Maringá. Você fala direto com quem produz, resolve dúvidas rápido e recebe as peças com mais agilidade.',
    gains: ['Atendimento próximo e direto', 'Menos tempo de espera', 'Frete menor para Maringá e região'],
  },
  {
    title: 'Erro de medida e retrabalho',
    short: 'Uma peça errada atrasa a montagem inteira.',
    image: 'a-spindle',
    pos: '50% 45%',
    problem:
      'Corte manual e máquinas desreguladas geram peças fora de medida. O resultado é desperdício de chapa, retrabalho e montagem que não encaixa.',
    solution:
      'O corte é feito a partir do seu plano, com tecnologia de fábrica e conferência das medidas. A peça sai certa desde o início, e o resto do processo flui.',
    gains: ['Encaixe preciso na montagem', 'Menos desperdício de chapa', 'Acabamento consistente em todas as peças'],
  },
  {
    title: 'Peças misturadas na obra',
    short: 'Perder tempo procurando peça é prejuízo.',
    image: 'f-stacks',
    problem:
      'Quando as peças chegam soltas e sem identificação, a montagem começa com uma caça ao tesouro, e o risco de avaria no transporte aumenta.',
    solution:
      'Separamos, organizamos e embalamos o material por projeto. Ele chega protegido e na sequência certa para a montagem começar sem perder tempo.',
    gains: ['Peças identificadas por projeto', 'Material protegido no transporte', 'Montagem mais rápida e organizada'],
  },
  {
    title: 'Agenda lotada no fim de ano',
    short: 'Recusar cliente na alta temporada dói.',
    image: 'a-operator-boards',
    pos: '50% 20%',
    problem:
      'No fim de ano e nas datas de maior procura, a demanda passa da capacidade da oficina. Sem estrutura extra, o jeito é recusar pedidos.',
    solution:
      'Conte com a Kitplan para absorver a demanda extra. Você aceita os pedidos da alta temporada e mantém a qualidade e os prazos.',
    gains: ['Capacidade extra quando precisar', 'Nenhum cliente perdido por falta de estrutura', 'Crescimento sem contratar às pressas'],
  },
]

export function Pains() {
  const [open, setOpen] = useState<number | null>(null)
  const p = open !== null ? pains[open] : null

  return (
    <section id="para-marceneiros" className="section bg-mist">
      <div className="container-x">
        <SectionTitle
          title="Você vende. O cliente aprova. Mas a produção já está no limite?"
          text="Vender mais não precisa significar produzir tudo sozinho. Toque em cada situação para ver como a Kitplan resolve."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((item, k) => (
            <Fade key={item.title} delay={(k % 3) * 0.07}>
              <motion.button
                onClick={() => setOpen(k)}
                whileTap={{ scale: 0.985 }}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white text-left shadow-[0_1px_2px_rgba(10,26,63,0.06)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(10,26,63,0.35)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={img(item.image)}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: item.pos }}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="display text-[19px] text-navy">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-brand">
                    Ver como a Kitplan resolve
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.button>
            </Fade>
          ))}
        </div>
      </div>

      <Modal open={p !== null} onClose={() => setOpen(null)} label={p?.title ?? ''}>
        {p && (
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            <img src={img(p.image)} alt="" style={{ objectPosition: p.pos }} className="h-56 w-full object-cover md:h-full md:max-h-[620px]" />
            <div className="p-6 sm:p-9">
              <h3 className="display pr-10 text-[clamp(1.5rem,2.6vw,2rem)] text-navy">{p.title}</h3>

              <h4 className="mt-6 text-[13px] font-bold tracking-wide text-muted uppercase">O problema</h4>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink/85">{p.problem}</p>

              <h4 className="mt-6 text-[13px] font-bold tracking-wide text-brand uppercase">Como a Kitplan resolve</h4>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink/85">{p.solution}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                {p.gains.map((g) => (
                  <li key={g} className="flex items-start gap-3 text-[15px] text-navy">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-orange" />
                    {g}
                  </li>
                ))}
              </ul>

              <Button
                href={whatsappLink(`Olá, Kitplan! Vim pelo site. Tenho o desafio "${p.title}" e quero entender como vocês podem ajudar.`)}
                external
                variant="blue"
                className="mt-8 w-full sm:w-auto"
                icon={<WhatsAppIcon className="size-[18px]" />}
              >
                Falar com a Kitplan sobre isso
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
