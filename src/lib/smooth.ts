import Lenis from 'lenis'

let lenis: Lenis | null = null

export function initLenis() {
  if (lenis) return lenis
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  lenis = new Lenis({
    duration: reduce ? 0 : 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reduce,
    autoRaf: true,
  })
  return lenis
}

export function destroyLenis() {
  lenis?.destroy()
  lenis = null
}

export function getLenis() {
  return lenis
}

/** Rolagem suave até uma âncora (#id), compensando a navbar fixa. */
export function scrollToHash(hash: string) {
  const target = document.querySelector(hash) as HTMLElement | null
  if (!target) return
  if (lenis) lenis.scrollTo(target, { offset: -72 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

export function onAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (href && href.startsWith('#')) {
    e.preventDefault()
    scrollToHash(href)
    history.replaceState(null, '', href)
  }
}
