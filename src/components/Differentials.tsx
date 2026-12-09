import { Fade } from './ui/Fade'
import { Button, WhatsAppIcon } from './ui/Button'
import { useLightbox } from './ui/Lightbox'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'

const list = [
  {
    title: 'Mais projetos e vendas',
    text: 'Ofereça móveis orgânicos, portas provençais, puxadores cava e usinagens especiais, mesmo sem ter as máquinas para isso.',
  },
  { title: 'Mais capacidade produtiva', text: 'Some a estrutura da Kitplan à da sua marcenaria e atenda mais clientes ao mesmo tempo.' },
  { title: 'Menos investimento em maquinário', text: 'Cresça sem comprar seccionadora, CNC ou coladeira e sem ampliar o espaço da marcenaria.' },
  { title: 'Qualidade e precisão industrial', text: 'Cortes e usinagens com tecnologia de fábrica e acabamento consistente em cada peça.' },
]

export function Differentials() {
  const lb = useLightbox()
  const photo = { src: img('w-racks'), alt: 'Estoque organizado de chapas de MDF na Kitplan' }

  return (
    <section id="diferenciais" className="section bg-mist">
      <div className="container-x">
        {/* Topo: bloco azul da marca + foto */}
        <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <Fade className="flex flex-col justify-center rounded-2xl bg-brand px-7 py-12 text-center text-white sm:px-12 lg:py-16 lg:text-left">
            <h2 className="h2 text-balance">O que a parceria com a Kitplan traz para a sua marcenaria</h2>
            <p className="lead mx-auto mt-5 max-w-[460px] text-white/85 lg:mx-0">
              Você amplia o que pode vender e produzir, com qualidade de indústria, sem aumentar a sua estrutura.
            </p>
            <div className="mt-8">
              <Button href={whatsappLink()} external icon={<WhatsAppIcon className="size-[18px]" />}>
                Solicite seu orçamento
              </Button>
            </div>
          </Fade>

          <Fade delay={0.08} className="h-full">
            <button
              onClick={() => lb.open([photo], 0)}
              aria-label="Ampliar foto"
              className="group relative block h-[340px] w-full overflow-hidden rounded-2xl sm:h-[420px] lg:h-full lg:min-h-[400px]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[50%_50%] transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </button>
          </Fade>
        </div>

        {/* Tópicos em cards */}
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((d, k) => (
            <li key={d.title}>
              <Fade delay={(k % 4) * 0.05} className="h-full rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(10,26,63,0.06)] sm:p-7">
                <span className="display text-[28px] leading-none text-orange-600 tabular-nums">{String(k + 1).padStart(2, '0')}</span>
                <h3 className="display mt-4 text-[18px] text-navy">{d.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d.text}</p>
              </Fade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
