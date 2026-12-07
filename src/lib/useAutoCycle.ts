import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'

/**
 * Destaque que avança sozinho (01 → 02 → 03...), mas só enquanto o bloco
 * está na tela. Quando o visitante chega no bloco, começa do 01; quando sai,
 * pausa; ao voltar, recomeça do 01.
 */
export function useAutoCycle(count: number, duration: number, opts: { paused?: boolean; resetOnEnter?: boolean } = {}) {
  const { paused = false, resetOnEnter = true } = opts
  const ref = useRef<HTMLElement>(null)
  // "na tela" = o bloco cruza a faixa central da janela (funciona até em blocos mais altos que a tela)
  const inView = useInView(ref, { margin: '-35% 0px -35% 0px' })
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (inView && resetOnEnter) setActive(0)
  }, [inView])

  useEffect(() => {
    if (!inView || paused) return
    const t = setTimeout(() => setActive((a) => (a + 1) % count), duration)
    return () => clearTimeout(t)
  }, [active, inView, paused, count, duration])

  return { ref, active, setActive }
}
