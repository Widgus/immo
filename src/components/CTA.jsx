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
    <section id="cta" className="py-24 sm:py-32 signal-bg relative overflow-hidden">
      {/* Subtle ink overlay at bottom for visual grounding */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(20,20,19,0.08), transparent)' }}
        aria-hidden
      />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.h2
          {...fadeUp(0)}
          className="font-brand font-extrabold text-[clamp(36px,6vw,80px)] leading-[0.97] tracking-[-0.025em] text-ink mb-5"
        >
          Bereit, das Büro
          <br />
          <span className="text-ink/40">schneller zu machen?</span>
        </motion.h2>

        <motion.p {...fadeUp(0.08)} className="text-ink/60 text-lg mb-10 leading-relaxed">
          30 Minuten. Unverbindlich. Wir schauen uns die Prozesse an und
          zeigen, was möglich ist.
        </motion.p>

        {/* CTA Button */}
        <motion.div {...fadeUp(0.18)} className="mb-8">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-signal-orange hover:bg-signal-orange-hover text-parchment font-brand font-bold px-10 py-5 rounded-xl text-lg btn-glow transition-colors"
          >
            Kostenfreies Erstgespräch buchen
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Sub info */}
        <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center justify-center gap-6 text-sm text-ink/50">
          {[
            { text: 'Kostenlos' },
            { text: 'Unverbindlich' },
            { text: '30 Minuten' },
            { text: 'Kein Verkaufsgespräch' },
          ].map(({ text }) => (
            <span key={text} className="flex items-center gap-1.5">
              <span className="text-signal-orange font-bold">✓</span>
              {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
