import { SectionTitle } from './ui/Fade'
import { useLightbox, type MediaItem } from './ui/Lightbox'
import { img } from '../lib/img'

const wide: MediaItem[] = [
  { src: img('f-floor'), alt: 'Parque fabril da Kitplan com chapas, empilhadeira e linha de produção' },
  { src: img('f-racks'), alt: 'Porta-paletes com estoque de chapas de MDF' },
  { src: img('f-cnc-area'), alt: 'Setor de corte com CNC e serra esquadrejadeira' },
  { src: img('f-stacks'), alt: 'Peças cortadas e separadas em lotes' },
  { src: img('f-machines'), alt: 'Máquinas do setor de usinagem e fitagem' },
  { src: img('f-hall'), alt: 'Galpão da Kitplan em Paiçandu' },
  { src: img('f-forklift'), alt: 'Empilhadeira movimentando material na fábrica' },
]

const tall: MediaItem[] = [
  { src: img('a-cnc-wide'), alt: 'Máquina CNC em operação' },
  { src: img('a-edge-worker'), alt: 'Colaborador operando a coladeira de bordas' },
  { src: img('a-spindle'), alt: 'Cabeçote da CNC furando painel de MDF' },
  { src: img('a-edge-man'), alt: 'Colaborador ao lado da coladeira de bordas' },
  { src: img('a-cnc-panel'), alt: 'CNC usinando painel' },
  { src: img('a-brush'), alt: 'Detalhe da CNC com escova de aspiração' },
  { src: img('a-forklift'), alt: 'Operador de empilhadeira da Kitplan' },
  { src: img('f-exterior'), alt: 'Fachada do galpão da Kitplan' },
  { src: img('a-cnc-back'), alt: 'Colaborador da Kitplan na mesa da CNC' },
]

const all = [...wide, ...tall]

function Row({ items, offset, reverse, className, dur }: { items: MediaItem[]; offset: number; reverse?: boolean; className: string; dur: string }) {
  const lb = useLightbox()
  const loop = [...items, ...items]
  return (
    <div className="marquee-wrap overflow-hidden">
      <div className={`marquee flex w-max gap-3 sm:gap-4 ${reverse ? 'reverse' : ''}`} style={{ ['--dur' as string]: dur }}>
        {loop.map((m, k) => (
          <button
            key={k}
            onClick={() => lb.open(all, offset + (k % items.length))}
            aria-label={`Ampliar foto: ${m.alt}`}
            aria-hidden={k >= items.length}
            tabIndex={k >= items.length ? -1 : 0}
            className={`group shrink-0 overflow-hidden rounded-xl ${className}`}
          >
            <img src={m.src} alt={m.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
          </button>
        ))}
      </div>
    </div>
  )
}

export function Structure() {
  return (
    <section id="estrutura" className="section overflow-hidden bg-paper">
      <div className="container-x">
        <SectionTitle
          title="Estrutura industrial perto da sua marcenaria"
          text="Capacidade produtiva para atender desde marceneiros autônomos até grandes marcenarias, com padrão de fábrica em cada pedido. Clique nas fotos para ampliar."
        />
      </div>

      <div className="mt-14 flex flex-col gap-3 sm:gap-4">
        <Row items={wide} offset={0} className="h-[200px] w-[300px] sm:h-[280px] sm:w-[420px]" dur="70s" />
        <Row items={tall} offset={wide.length} reverse className="h-[260px] w-[170px] sm:h-[340px] sm:w-[220px]" dur="60s" />
      </div>
    </section>
  )
}
