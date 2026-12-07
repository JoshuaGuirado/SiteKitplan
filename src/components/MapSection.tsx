import { useEffect, useRef, useState } from 'react'
import { Navigation } from 'lucide-react'
import { Button } from './ui/Button'
import { SITE, mapsDirectionsUrl, mapsEmbedUrl } from '../lib/config'

export function MapSection() {
  // só carrega o mapa quando a seção está chegando na tela (não pesa o início do site)
  const ref = useRef<HTMLElement>(null)
  const [load, setLoad] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLoad(true), { rootMargin: '600px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="localizacao" ref={ref} className="relative bg-paper">
      <div className="relative h-[420px] w-full sm:h-[480px]">
        {load && (
          <iframe
            title={`Mapa: Kitplan em ${SITE.city}`}
            src={mapsEmbedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 sm:top-0 sm:flex sm:items-center">
          <div className="container-x">
            <div className="pointer-events-auto m-4 rounded-2xl bg-white p-6 shadow-[0_20px_50px_-20px_rgba(10,26,63,0.45)] sm:m-0 sm:max-w-[340px] sm:p-7">
              <p className="display text-[20px] text-navy">Onde estamos</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Fábrica da Kitplan em {SITE.address}.<br />
                Atendemos {SITE.region}.
              </p>
              <Button href={mapsDirectionsUrl} external variant="blue" className="mt-5 h-11 w-full text-[14.5px]" icon={<Navigation className="size-4" />}>
                Como chegar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
