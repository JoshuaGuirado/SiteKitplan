import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Fade, SectionTitle } from './ui/Fade'
import { Modal } from './ui/Modal'
import { Button, WhatsAppIcon } from './ui/Button'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'

type Item = {
  title: string
  short: string
  image: string
  pos?: string
  what: string
  opportunity: string
  gains: string[]
}

const items: Item[] = [
  {
    title: 'Elaboração do plano de corte',
    short: 'Envie o projeto e a Kitplan monta o plano de corte.',
    image: 'a-operator-mask',
    pos: '50% 40%',
    what: 'Você envia o projeto ou a lista de peças e a nossa equipe elabora o plano de corte, conferindo medidas, materiais e acabamentos antes da produção.',
    opportunity: 'Menos tempo no planejamento e mais tempo para atender clientes, fechar vendas e cuidar dos seus projetos.',
    gains: ['Aproveitamento das chapas planejado', 'Medidas conferidas antes de produzir', 'Mais tempo para vender'],
  },
  {
    title: 'Peças para móveis orgânicos',
    short: 'Curvas e formas que valorizam o projeto.',
    image: 'a-cnc-panel',
    pos: '50% 40%',
    what: 'Peças com recortes curvos e formatos orgânicos, usinadas na CNC com precisão para encaixar no seu projeto.',
    opportunity: 'Formas orgânicas agregam valor ao móvel. Com a Kitplan, a sua marcenaria pode aceitar esses projetos sem ter a máquina para executá-los.',
    gains: ['Recortes curvos precisos', 'Projetos de maior valor agregado', 'Diferencial frente à concorrência'],
  },
  {
    title: 'Portas provençais',
    short: 'Frisos e molduras usinados com precisão.',
    image: 'a-spindle',
    pos: '50% 50%',
    what: 'Portas com frisos e molduras usinados na CNC, com o mesmo padrão em todas as peças do projeto.',
    opportunity: 'Ofereça um acabamento clássico e sofisticado, que exige máquina e programação específicas, sem investir em ferramental próprio.',
    gains: ['Frisos uniformes em todas as portas', 'Mais opções de estilo para o cliente', 'Sem investir em ferramental'],
  },
  {
    title: 'Puxadores cava',
    short: 'Acabamento limpo, sem puxador aparente.',
    image: 'a-strips',
    pos: '50% 60%',
    what: 'Usinagem do puxador cava direto na peça, com medida e profundidade padronizadas.',
    opportunity: 'Um acabamento muito pedido em cozinhas e dormitórios planejados, que chega pronto para a montagem na sua marcenaria.',
    gains: ['Visual limpo e moderno', 'Padrão em todas as frentes', 'Menos trabalho manual na marcenaria'],
  },
  {
    title: 'Usinagens especiais',
    short: 'Rebaixos, canais, furações e encaixes sob medida.',
    image: 'a-cnc-red',
    pos: '50% 45%',
    what: 'Rebaixos, canais, furações e encaixes específicos do seu projeto, feitos na CNC com repetibilidade da primeira à última peça.',
    opportunity: 'Detalhes técnicos deixam de ser um limite e passam a ser um diferencial dos móveis que você vende.',
    gains: ['Encaixes precisos', 'Detalhes que valorizam o móvel', 'Repetibilidade em todas as peças'],
  },
  {
    title: 'Trabalhos de maior complexidade',
    short: 'Projetos que pedem estrutura industrial.',
    image: 'a-team-cnc',
    pos: '50% 35%',
    what: 'Pedidos com muitas peças, detalhes técnicos ou acabamentos diferenciados, executados com a estrutura e a equipe da Kitplan.',
    opportunity: 'Aceite projetos maiores e mais elaborados com a segurança de ter uma indústria trabalhando junto com a sua marcenaria.',
    gains: ['Capacidade para projetos maiores', 'Precisão industrial em cada etapa', 'Mais segurança para fechar o pedido'],
  },
]

export function Opportunities() {
  const [open, setOpen] = useState<number | null>(null)
  const p = open !== null ? items[open] : null

  return (
    <section id="possibilidades" className="section bg-mist">
      <div className="container-x">
        <SectionTitle
          title="Mais possibilidades para a sua marcenaria vender"
          text="Nossa estrutura permite que você ofereça soluções que, muitas vezes, não conseguiria executar com seus próprios recursos. Toque em cada item para saber mais."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, k) => (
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
                    Saiba mais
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

              <h4 className="mt-6 text-[13px] font-bold tracking-wide text-muted uppercase">O que é</h4>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink/85">{p.what}</p>

              <h4 className="mt-6 text-[13px] font-bold tracking-wide text-brand uppercase">A oportunidade para você</h4>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink/85">{p.opportunity}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                {p.gains.map((g) => (
                  <li key={g} className="flex items-start gap-3 text-[15px] text-navy">
                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-orange" />
                    {g}
                  </li>
                ))}
              </ul>

              <Button
                href={whatsappLink(`Olá, Kitplan! Vim pelo site e quero saber mais sobre: ${p.title}.`)}
                external
                variant="blue"
                className="mt-8 w-full sm:w-auto"
                icon={<WhatsAppIcon className="size-[18px]" />}
              >
                Quero saber mais
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
