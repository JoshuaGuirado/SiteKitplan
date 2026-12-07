import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { WhatsAppIcon } from './ui/Button'
import { whatsappLink } from '../lib/config'

export function WhatsAppFloat() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [atContact, setAtContact] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 700))

  // Esconde o botão quando o formulário de contato está na tela (já tem CTA próprio)
  useEffect(() => {
    const el = document.getElementById('contato')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const show = scrolled && !atContact

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Kitplan no WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="group fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_15px_40px_-10px_rgba(37,211,102,0.7)] sm:right-6 sm:bottom-6"
        >
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
          <WhatsAppIcon className="size-6" />
          <span className="max-w-0 overflow-hidden text-[14px] font-semibold whitespace-nowrap transition-all duration-500 group-hover:max-w-[160px] group-hover:pr-1">
            Solicitar orçamento
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
