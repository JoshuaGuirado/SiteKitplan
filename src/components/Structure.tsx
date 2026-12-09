import { SectionTitle } from './ui/Fade'
import { useLightbox, type MediaItem } from './ui/Lightbox'
import { img } from '../lib/img'

const wide: MediaItem[] = [
  { src: img('w-cnc'), alt: 'Centro de usinagem CNC com chapas de MDF' },
  { src: img('w-racks'), alt: 'Porta-paletes com estoque organizado de chapas de MDF' },
  { src: img('w-saw'), alt: 'Serra esquadrejadeira no setor de corte' },
  { src: img('w-cnc-2'), alt: 'Mesa e cabeçotes da CNC' },
  { src: img('w-racks-2'), alt: 'Estoque de chapas no galpão da Kitplan' },
]

const tall: MediaItem[] = [
  { src: img('a-cnc-wide'), alt: 'Máquina CNC em operação' },
  { src: img('a-edge-man'), alt: 'Colaborador da Kitplan na coladeira de bordas' },
  { src: img('a-spindle'), alt: 'Cabeçote da CNC usinando painel de MDF' },
  { src: img('a-edge-wide'), alt: 'Colaborador da Kitplan conferindo peça na coladeira' },
  { src: img('a-cnc-panel'), alt: 'CNC usinando painel' },
  { src: img('a-team-cnc'), alt: 'Colaborador da Kitplan no painel da CNC' },
  { src: img('a-edgebander'), alt: 'Coladeira de bordas industrial' },
  { src: img('a-cnc-red'), alt: 'Centro de usinagem CNC' },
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
    <section id="estrutura" className="section overflow-hidden bg-mist">
      <div className="container-x">
        <SectionTitle
          title="Estrutura industrial perto da sua marcenaria"
          text="Capacidade produtiva para atender desde marceneiros autônomos até grandes marcenarias, com padrão de fábrica em cada pedido."
        />
      </div>

      <div className="mt-14 flex flex-col gap-3 sm:gap-4">
        <Row items={wide} offset={0} className="h-[200px] w-[300px] sm:h-[280px] sm:w-[420px]" dur="70s" />
        <Row items={tall} offset={wide.length} reverse className="h-[260px] w-[170px] sm:h-[340px] sm:w-[220px]" dur="60s" />
      </div>
    </section>
  )
}
