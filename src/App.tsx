import { useEffect } from 'react'
import { destroyLenis, initLenis } from './lib/smooth'
import { LightboxProvider } from './components/ui/Lightbox'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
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
import { MapSection } from './components/MapSection'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  useEffect(() => {
    initLenis()
    return () => destroyLenis()
  }, [])

  return (
    <LightboxProvider>
      <Navbar />
      <main>
        <Hero />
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
        <MapSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </LightboxProvider>
  )
}
