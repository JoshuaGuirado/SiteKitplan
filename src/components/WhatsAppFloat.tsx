import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { WhatsAppIcon } from './ui/Button'
import { whatsappLink } from '../lib/config'

export function WhatsAppFloat() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [atContact, setAtContact] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 600))

  // some na seção de contato, que já tem o formulário
  useEffect(() => {
    const el = document.getElementById('contato')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {scrolled && !atContact && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Kitplan no WhatsApp"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon className="size-7" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
