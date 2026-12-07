import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { destroyLenis, getLenis, initLenis } from './lib/smooth'
import { BrandClipDefs } from './components/ui/brand'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { About } from './components/About'
import { Pains } from './components/Pains'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { Structure } from './components/Structure'
import { Results } from './components/Results'
import { Differentials } from './components/Differentials'
import { Audience } from './components/Audience'
import { Comparison } from './components/Comparison'
import { FAQ } from './components/FAQ'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  const [ready, setReady] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useEffect(() => {
    const lenis = initLenis()
    lenis.stop()
    window.scrollTo(0, 0)
    return () => destroyLenis()
  }, [])

  useEffect(() => {
    if (ready) getLenis()?.start()
  }, [ready])

  return (
    <>
      <BrandClipDefs />
      <AnimatePresence>{!ready && <Intro onDone={() => setReady(true)} />}</AnimatePresence>

      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-orange"
        style={{ scaleX: progress }}
      />

      <Navbar />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Pains />
        <Services />
        <Process />
        <Structure />
        <Results />
        <Differentials />
        <Audience />
        <Comparison />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
