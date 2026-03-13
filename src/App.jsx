import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Process from './components/Process'
import Results from './components/Results'
import CTA from './components/CTA'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import ImpressumModal from './components/ImpressumModal'
import DatenschutzModal from './components/DatenschutzModal'

export default function App() {
  const [showImpressum, setShowImpressum] = useState(false)
  const [showDatenschutz, setShowDatenschutz] = useState(false)

  return (
    <div className="min-h-screen bg-[#090912]">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Process />
        <Results />
        <CTA />
      </main>
      <Footer
        onImpressum={() => setShowImpressum(true)}
        onDatenschutz={() => setShowDatenschutz(true)}
      />
      <CookieBanner onDatenschutz={() => setShowDatenschutz(true)} />
      {showImpressum && <ImpressumModal onClose={() => setShowImpressum(false)} />}
      {showDatenschutz && <DatenschutzModal onClose={() => setShowDatenschutz(false)} />}
    </div>
  )
}
