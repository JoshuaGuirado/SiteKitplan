import { Fade } from './ui/Fade'
import { Button, WhatsAppIcon } from './ui/Button'
import { useLightbox } from './ui/Lightbox'
import { img } from '../lib/img'
import { whatsappLink } from '../lib/config'

const list = [
  { title: 'Cortado sob medida', text: 'Cada peça nas medidas do seu projeto, sem sobras para ajustar na obra.' },
  { title: 'Precisão nos cortes', text: 'Tecnologia de fábrica para encaixe perfeito e acabamento consistente.' },
  { title: 'Organizado e embalado', text: 'Material separado e protegido, pronto para seguir para a montagem.' },
  { title: 'Proximidade regional', text: 'Indústria em Paiçandu, atendendo Maringá e região de perto.' },
  { title: 'Agilidade no fornecimento', text: 'Menos espera do que depender de fornecedores distantes.' },
  { title: 'Mais tempo de produção', text: 'Sua equipe deixa o corte de lado e ganha horas para montar e vender.' },
  { title: 'Menos estrutura própria', text: 'Sem investir em máquinas, manutenção e espaço para o corte.' },
  { title: 'Praticidade de ponta a ponta', text: 'Do envio do projeto ao recebimento das peças, tudo descomplicado.' },
]

export function Differentials() {
  const lb = useLightbox()
  const photo = { src: img('a-operator-mask'), alt: 'Colaborador da Kitplan no painel de controle da máquina' }

  return (
    <section id="diferenciais" className="bg-white">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Bloco azul da marca */}
        <div className="flex flex-col bg-brand text-white">
          <div className="px-6 pt-20 pb-10 sm:px-10 lg:pt-28 lg:pr-12 lg:pl-[max(2rem,calc((100vw-1180px)/2+2rem))]">
            <Fade>
              <h2 className="h2 text-balance">Por que marceneiros escolhem a Kitplan</h2>
              <p className="lead mt-5 max-w-[440px] text-white/85">
                Confiança, precisão e capacidade produtiva para você crescer sem aumentar a sua estrutura.
              </p>
              <Button href={whatsappLink()} external className="mt-8" icon={<WhatsAppIcon className="size-[18px]" />}>
                Solicite seu orçamento
              </Button>
            </Fade>
          </div>
          <button onClick={() => lb.open([photo], 0)} aria-label="Ampliar foto" className="relative mt-auto block min-h-[280px] flex-1 overflow-hidden">
            <img src={photo.src} alt={photo.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
          </button>
        </div>

        {/* Lista */}
        <div className="px-6 py-16 sm:px-10 lg:py-28 lg:pr-[max(2rem,calc((100vw-1180px)/2+2rem))] lg:pl-16">
          <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {list.map((d, k) => (
              <li key={d.title}>
                <Fade delay={(k % 2) * 0.06}>
                  <span className="display text-[15px] text-orange-600 tabular-nums">{String(k + 1).padStart(2, '0')}</span>
                  <h3 className="display mt-2 text-[19px] text-navy">{d.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{d.text}</p>
                </Fade>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
