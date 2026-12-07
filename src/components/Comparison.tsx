import { Fade, SectionTitle } from './ui/Fade'

const rows = [
  ['Investir em seccionadora, CNC e coladeira', 'Estrutura industrial pronta, sem investimento em máquinas'],
  ['Equipe parada no corte e na fitagem', 'Equipe focada em montagem, vendas e projetos'],
  ['Sobras e desperdício de chapa', 'Corte otimizado a partir do plano de corte'],
  ['Retrabalho por erro de medida', 'Precisão de fábrica e encaixe certo'],
  ['Peças soltas e misturadas na obra', 'Peças organizadas e embaladas por projeto'],
  ['Recusar clientes na alta temporada', 'Capacidade extra para crescer com segurança'],
]

export function Comparison() {
  return (
    <section className="section bg-mist">
      <div className="container-x">
        <SectionTitle
          title="Produzir tudo sozinho ou contar com a Kitplan?"
          text="Terceirizar o corte não é perder controle: é ganhar tempo e previsibilidade para fazer a sua marcenaria crescer."
        />

        <Fade className="mx-auto mt-12 max-w-[920px] overflow-hidden rounded-2xl border border-line bg-white">
          <div className="grid grid-cols-2 text-[13px] font-bold tracking-wide uppercase sm:text-[14px]">
            <div className="bg-paper px-4 py-4 text-muted sm:px-7">Produzindo internamente</div>
            <div className="bg-navy px-4 py-4 text-orange sm:px-7">Com a Kitplan</div>
          </div>
          {rows.map(([a, b]) => (
            <div key={a} className="grid grid-cols-2 border-t border-line text-[14.5px] leading-snug sm:text-[15.5px]">
              <div className="px-4 py-4 text-muted sm:px-7 sm:py-5">{a}</div>
              <div className="border-l border-line bg-[#f7f9fd] px-4 py-4 font-medium text-navy sm:px-7 sm:py-5">{b}</div>
            </div>
          ))}
        </Fade>
      </div>
    </section>
  )
}
