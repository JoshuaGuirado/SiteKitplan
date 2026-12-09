import { Fade } from './ui/Fade'
import { useLightbox, type MediaItem } from './ui/Lightbox'
import { img } from '../lib/img'

const photos: MediaItem[] = [
  { src: img('a-cnc-back'), alt: 'Colaborador da Kitplan na mesa da máquina CNC' },
  { src: img('a-edge-man'), alt: 'Colaborador da Kitplan na coladeira de bordas' },
  { src: img('a-cnc-wide'), alt: 'Máquina CNC da Kitplan em operação' },
]

const points = [
  { title: 'Extensão da sua produção', text: 'Nossa estrutura trabalha junto com a sua marcenaria, como se fosse parte dela.' },
  { title: 'Mais possibilidades de venda', text: 'Você amplia o que pode oferecer aos seus clientes sem ampliar a sua estrutura.' },
  { title: 'Precisão industrial', text: 'Corte e usinagem com tecnologia de fábrica, com o mesmo padrão do primeiro ao último pedido.' },
]

export function About() {
  const lb = useLightbox()
  return (
    <section id="sobre" className="section bg-white">
      <div className="container-x">
        <Fade className="mx-auto max-w-[820px] text-center">
          <h2 className="h2 text-balance text-navy">
            A Kitplan vai além do fornecimento de materiais e do corte.{' '}
            <span className="text-brand">Somos uma extensão da capacidade produtiva do marceneiro.</span>
          </h2>
          <p className="lead mx-auto mt-6 max-w-[640px] text-pretty text-muted">
            Somos uma indústria do setor moveleiro em Paiçandu (PR). Nossa estrutura permite que marceneiros, lojas e empresas de móveis ofereçam
            soluções que, muitas vezes, não conseguiriam executar com seus próprios recursos, e recebam tudo cortado sob medida, organizado e embalado.
          </p>
        </Fade>

        <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5">
          {photos.map((p, k) => (
            <Fade key={p.src} delay={k * 0.08}>
              <button
                onClick={() => lb.open(photos, k)}
                className="group block w-full overflow-hidden rounded-xl sm:rounded-2xl"
                aria-label={`Ampliar foto: ${p.alt}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </button>
            </Fade>
          ))}
        </div>

        <div className="mt-14 grid gap-10 text-center sm:grid-cols-3 sm:gap-8">
          {points.map((p, k) => (
            <Fade key={p.title} delay={k * 0.08}>
              <h3 className="display text-[19px] text-navy">{p.title}</h3>
              <p className="mx-auto mt-2.5 max-w-[320px] text-[15.5px] leading-relaxed text-muted">{p.text}</p>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
