import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
})

const CALENDLY_URL = 'https://www.cal.eu/juliusmichel/30min?user=juliusmichel'

export default function CTA() {
  return (
    <section id="cta" className="py-24 sm:py-32 bg-[#0c0c18] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none grid-bg opacity-50" aria-hidden />
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.h2
          {...fadeUp(0)}
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5"
        >
          Bereit, das Büro
          <br />
          <span className="text-gradient">schneller zu machen?</span>
        </motion.h2>

        <motion.p {...fadeUp(0.08)} className="text-slate-400 text-lg mb-10 leading-relaxed">
          30 Minuten. Unverbindlich. Wir schauen uns die Prozesse an und
          zeigen, was möglich ist.
        </motion.p>

        {/* CTA Button */}
        <motion.div {...fadeUp(0.18)} className="mb-6">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold px-10 py-5 rounded-xl text-lg btn-glow transition-colors"
          >
            Kostenfreies Erstgespräch buchen
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Sub info */}
        <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
          {[
            { icon: '✓', text: 'Kostenlos' },
            { icon: '✓', text: 'Unverbindlich' },
            { icon: '✓', text: '30 Minuten' },
            { icon: '✓', text: 'Kein Verkaufsgespräch' },
          ].map(({ icon, text }) => (
            <span key={text} className="flex items-center gap-1.5">
              <span className="text-blue-500">{icon}</span>
              {text}
            </span>
          ))}
        </motion.div>

        {/* Calendly embed placeholder */}
        {/* To embed Calendly inline, uncomment and replace with your link:
        <motion.div {...fadeUp(0.3)} className="mt-16">
          <div
            className="calendly-inline-widget rounded-2xl overflow-hidden"
            data-url="https://calendly.com/your-link"
            style={{ minWidth: '320px', height: '700px' }}
          />
        </motion.div>
        */}
      </div>
    </section>
  )
}
