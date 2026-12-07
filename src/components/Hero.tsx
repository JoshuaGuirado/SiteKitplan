import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Button, WhatsAppIcon } from './ui/Button'
import { EASE } from './ui/Fade'
import { whatsappLink } from '../lib/config'
import { img } from '../lib/img'
import { onAnchorClick } from '../lib/smooth'

// Desktop usa as fotos horizontais da fábrica; no celular, as verticais da equipe trabalhando.
const slides = [
  { desk: 'f-floor', mob: 'a-team-cnc', caption: 'Parque fabril em Paiçandu – PR' },
  { desk: 'f-cnc-area', mob: 'a-cnc-red', caption: 'Usinagem CNC' },
  { desk: 'f-racks', mob: 'a-operator-boards', caption: 'Estoque de chapas de MDF' },
  { desk: 'f-forklift', mob: 'a-edge-wide', caption: 'Produção e expedição' },
]
const DURATION = 6000

const lines = [
  { text: 'Você projeta.', accent: false },
  { text: 'A Kitplan prepara.', accent: true },
  { text: 'Você monta.', accent: false },
]

export function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), DURATION)
    return () => clearTimeout(t)
  }, [i])

  // pré-carrega a próxima foto para a troca ser limpa
  useEffect(() => {
    const next = slides[(i + 1) % slides.length]
    const im = new Image()
    im.src = img(window.innerWidth < 768 ? next.mob : next.desk)
  }, [i])

  return (
    <section id="topo" className="relative isolate flex h-[100svh] min-h-[620px] max-h-[940px] items-center overflow-hidden bg-navy-900 text-white">
      {/* Fotos em troca automática com zoom lento */}
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          className="absolute inset-0 -z-20"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={img(slides[i].mob)} />
            <img src={img(slides[i].desk)} alt="" className="kenburns h-full w-full object-cover" fetchPriority={i === 0 ? 'high' : 'auto'} />
          </picture>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-navy-900/50" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy-900/80 to-transparent" />

      <div className="container-x pt-16 text-center">
        <h1 className="display mx-auto text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.04]" aria-label="Você projeta. A Kitplan prepara. Você monta.">
          {lines.map((l, k) => (
            <span key={l.text} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${l.accent ? 'text-orange' : ''}`}
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 + k * 0.14 }}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.65 }}
          className="lead mx-auto mt-6 max-w-[600px] text-pretty text-white/85"
        >
          Receba seus materiais cortados sob medida, organizados e embalados, com a agilidade que a sua produção precisa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.8 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button href={whatsappLink()} external icon={<WhatsAppIcon className="size-[18px]" />} className="w-full max-w-[300px] sm:w-auto">
            Solicite seu orçamento
          </Button>
          <Button href="#como-funciona" onClick={onAnchorClick} variant="outline-light" className="w-full max-w-[300px] sm:w-auto">
            Como funciona
          </Button>
        </motion.div>
      </div>

      {/* Rodapé do hero: legenda da foto e seletor */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-x flex items-end justify-center gap-6 pb-6 sm:justify-between sm:pb-7">
          <div className="hidden h-5 overflow-hidden text-[13.5px] text-white/75 sm:block">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={i} initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }} transition={{ duration: 0.45, ease: EASE }}>
                {slides[i].caption}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex gap-1">
            {slides.map((s, k) => (
              <button
                key={s.desk}
                onClick={() => setI(k)}
                aria-label={`Foto ${k + 1}: ${s.caption}`}
                className={`grid h-8 min-w-8 place-items-center text-[13px] font-semibold tabular-nums transition-colors ${k === i ? 'text-white' : 'text-white/45 hover:text-white/80'}`}
              >
                {String(k + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
