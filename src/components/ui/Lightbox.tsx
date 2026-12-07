import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getLenis } from '../../lib/smooth'
import { EASE } from './Fade'

export type MediaItem = { src: string; alt: string; video?: string; caption?: string }

type Ctx = { open: (items: MediaItem[], index: number) => void }
const LightboxCtx = createContext<Ctx>({ open: () => {} })

export const useLightbox = () => useContext(LightboxCtx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MediaItem[]>([])
  const [index, setIndex] = useState<number | null>(null)
  const [dir, setDir] = useState(0)

  const open = useCallback((list: MediaItem[], i: number) => {
    setItems(list)
    setDir(0)
    setIndex(i)
  }, [])
  const close = useCallback(() => setIndex(null), [])
  const go = useCallback(
    (d: number) => {
      setDir(d)
      setIndex((i) => (i === null ? i : (i + d + items.length) % items.length))
    },
    [items.length],
  )

  useEffect(() => {
    if (index === null) return
    getLenis()?.stop()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      getLenis()?.start()
    }
  }, [index, close, go])

  const item = index !== null ? items[index] : null

  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Visualizar imagem"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#050b1c]/95"
            onClick={close}
          >
            <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6" onClick={(e) => e.stopPropagation()}>
              <span className="text-[14px] text-white/70 tabular-nums">
                {index! + 1} / {items.length}
              </span>
              <button onClick={close} aria-label="Fechar" className="grid size-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10">
                <X className="size-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.div
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  drag={items.length > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.3}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) go(1)
                    else if (info.offset.x > 70) go(-1)
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-full max-h-full items-center justify-center"
                >
                  {item.video ? (
                    <video src={item.video} poster={item.src} autoPlay muted loop playsInline controls className="max-h-[78vh] max-w-full rounded-lg" />
                  ) : (
                    <img src={item.src} alt={item.alt} className="max-h-[78vh] max-w-full rounded-lg object-contain" draggable={false} />
                  )}
                </motion.div>
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      go(-1)
                    }}
                    aria-label="Anterior"
                    className="absolute left-2 hidden size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6 sm:grid"
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      go(1)
                    }}
                    aria-label="Próxima"
                    className="absolute right-2 hidden size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:grid"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}
            </div>

            <p className="px-6 py-5 text-center text-[15px] text-white/80" onClick={(e) => e.stopPropagation()}>
              {item.caption ?? item.alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  )
}
