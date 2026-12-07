import { useEffect, useRef } from 'react'
import { Fade, SectionTitle } from './ui/Fade'
import { useLightbox, type MediaItem } from './ui/Lightbox'
import { img, vid } from '../lib/img'

const items: MediaItem[] = [
  { src: img('r-closet'), video: vid('v-closet'), alt: 'Closet com nichos iluminados', caption: 'Closet com nichos iluminados' },
  { src: img('r-arches'), alt: 'Estante com nichos em arco', caption: 'Nichos em arco' },
  { src: img('r-bookcase'), video: vid('v-bookcase'), alt: 'Estante planejada para sala', caption: 'Estante planejada' },
  { src: img('r-kitchen'), alt: 'Bancada e armários sob medida', caption: 'Bancada e armários' },
  { src: img('r-shelves'), video: vid('v-shelves'), alt: 'Prateleiras e divisórias em MDF', caption: 'Prateleiras sob medida' },
]

/** Vídeo que toca sozinho (sem som) só enquanto está visível na tela. */
function AutoVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className="h-full w-full object-cover" />
}

export function Results() {
  const lb = useLightbox()
  return (
    <section className="section bg-navy-900">
      <div className="container-x">
        <SectionTitle
          tone="dark"
          title="Peças precisas viram ambientes completos"
          text="Quando a medida sai certa desde o início, todo o resto flui melhor: encaixe, acabamento e montagem no cliente final."
        />
      </div>

      <Fade className="mt-14">
        <div className="hide-scrollbar mx-auto flex max-w-[1180px] snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:gap-4 sm:px-8 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {items.map((m, k) => (
            <figure key={m.src} className="w-[62vw] max-w-[260px] shrink-0 snap-center lg:w-auto lg:max-w-none">
              <button
                onClick={() => lb.open(items, k)}
                aria-label={`Ampliar: ${m.caption}`}
                className="group relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-navy"
              >
                {m.video ? (
                  <AutoVideo src={m.video} poster={m.src} />
                ) : (
                  <img src={m.src} alt={m.alt} loading="lazy" className="kenburns h-full w-full object-cover [animation-direction:alternate] [animation-iteration-count:infinite]" />
                )}
              </button>
              <figcaption className="mt-3 text-center text-[14.5px] font-medium text-white/80">{m.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Fade>
    </section>
  )
}
