import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './ui/brand'
import { Button, WhatsAppIcon } from './ui/Button'
import { EASE } from './ui/Fade'
import { whatsappLink } from '../lib/config'
import { getLenis, onAnchorClick } from '../lib/smooth'

export const NAV = [
  { href: '#sobre', label: 'A Kitplan' },
  { href: '#possibilidades', label: 'Diferenciais' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#para-quem', label: 'Para quem é' },
  { href: '#contato', label: 'Contato' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))

  useEffect(() => {
    if (open) getLenis()?.stop()
    else getLenis()?.start()
  }, [open])

  const light = solid || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        light ? 'bg-white shadow-[0_1px_0_rgba(10,26,63,0.08)]' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <a href="#topo" onClick={onAnchorClick} aria-label="Kitplan, início" className="shrink-0">
          <Logo variant={light ? 'azul' : 'branco'} className="h-9 w-auto" />
        </a>

        <nav className="hidden lg:block" aria-label="Principal">
          <ul className="flex items-center gap-8">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={onAnchorClick}
                  className={`text-[14.5px] font-medium transition-colors ${light ? 'text-navy/80 hover:text-brand' : 'text-white/85 hover:text-white'}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href={whatsappLink()} external variant="orange" className="h-11 px-5 text-[14px]" icon={<WhatsAppIcon className="size-[18px]" />}>
              Solicitar orçamento
            </Button>
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            className={`grid size-11 place-items-center rounded-xl lg:hidden ${light ? 'text-navy' : 'text-white'}`}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="border-t border-line bg-white lg:hidden"
            aria-label="Menu"
          >
            <ul className="container-x flex flex-col py-4">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={(e) => {
                      setOpen(false)
                      onAnchorClick(e)
                    }}
                    className="display block border-b border-line py-4 text-[20px] text-navy"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="pt-5 pb-2">
                <Button href={whatsappLink()} external className="w-full" icon={<WhatsAppIcon className="size-[18px]" />}>
                  Solicitar orçamento
                </Button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
