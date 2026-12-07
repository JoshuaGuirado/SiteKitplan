import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './ui/brand'
import { WhatsAppIcon } from './ui/Button'
import { EASE } from './ui/motion'
import { whatsappLink } from '../lib/config'
import { getLenis, onAnchorClick } from '../lib/smooth'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#faq', label: 'Dúvidas' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 600 && y > prev && !open)
  })

  useEffect(() => {
    const l = getLenis()
    if (open) l?.stop()
    else l?.start()
  }, [open])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <nav
          className={`mx-auto flex h-16 max-w-[1200px] items-center justify-between rounded-2xl pr-2 pl-5 transition-all duration-500 ${
            scrolled ? 'bg-navy/80 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] ring-1 ring-white/10 backdrop-blur-xl' : 'bg-transparent'
          }`}
        >
          <a href="#topo" onClick={onAnchorClick} className="shrink-0" aria-label="Kitplan – início">
            <Logo variant="azul" className="h-8 w-auto" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={onAnchorClick}
                  className="relative rounded-full px-4 py-2 text-[14px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-[14px] font-semibold text-navy transition-colors hover:bg-[#ffbd66] sm:inline-flex"
            >
              <WhatsAppIcon className="size-4" />
              Solicitar orçamento
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-xl text-white ring-1 ring-white/15 lg:hidden"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-navy/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.ul
              className="flex h-full flex-col items-center justify-center gap-2"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
            >
              {links.map((l) => (
                <motion.li key={l.href} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      setOpen(false)
                      onAnchorClick(e)
                    }}
                    className="display block px-6 py-3 text-3xl text-white"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} className="mt-6">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-semibold text-navy"
                >
                  <WhatsAppIcon className="size-5" /> Solicitar orçamento
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
