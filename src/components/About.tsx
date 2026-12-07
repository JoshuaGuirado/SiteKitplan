import { Fade } from './ui/Fade'
import { useLightbox, type MediaItem } from './ui/Lightbox'
import { img } from '../lib/img'

const photos: MediaItem[] = [
  { src: img('a-team-cnc'), alt: 'Colaborador da Kitplan operando a máquina CNC' },
  { src: img('a-operator-boards'), alt: 'Colaborador conferindo peças de MDF cortadas' },
  { src: img('a-edge-hand'), alt: 'Peça passando pela coladeira de bordas' },
]

const points = [
  { title: 'Extensão da sua operação', text: 'Atuamos como o braço industrial da sua marcenaria ou loja, sem você precisar investir em máquinas ou espaço.' },
  { title: 'Foco no que gera valor', text: 'Enquanto preparamos as peças, você concentra energia nas vendas, nos projetos e na montagem.' },
  { title: 'Perto de você', text: 'Fábrica em Paiçandu, ao lado de Maringá: menos espera, menos frete e contato direto com quem produz.' },
]

export function About() {
  const lb = useLightbox()
  return (
    <section id="sobre" className="section bg-white">
      <div className="container-x">
        <Fade className="mx-auto max-w-[820px] text-center">
          <h2 className="h2 text-balance text-navy">
            A Kitplan não vende apenas materiais.{' '}
            <span className="text-brand">Entrega praticidade, produtividade e agilidade</span> para quem trabalha com móveis.
          </h2>
          <p className="lead mx-auto mt-6 max-w-[640px] text-pretty text-muted">
            Somos uma indústria do setor moveleiro em Paiçandu (PR), especializada no fornecimento de materiais para marceneiros, lojistas e
            empresas de móveis. Seu projeto chega até nós e volta em peças cortadas nas medidas certas, organizadas e embaladas, prontas para seguir
            para a montagem.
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
