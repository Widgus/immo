import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
})

const steps = [
  {
    number: '01',
    title: 'Erstgespräch',
    desc: 'Kurzes Kennenlernen: Wir hören zu, was das Büro macht und wo es hakt. Kein Briefing, keine Präsentation. Einfach 30 Minuten reden.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    tag: '30 Min. Unverbindlich',
    color: 'text-signal-orange',
    iconBg: 'bg-signal-orange/10 border-signal-orange/20',
    tagDot: 'bg-signal-orange/50',
    badge: 'bg-signal-orange',
  },
  {
    number: '02',
    title: 'Prozessanalyse',
    desc: 'Wir steigen tief in die bestehenden Abläufe ein. Welche Tools, welche Schritte, wo verliert das Team Zeit. Das ist die Grundlage für alles.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    tag: 'Tiefer Einblick in die Praxis',
    color: 'text-signal-teal',
    iconBg: 'bg-signal-teal/10 border-signal-teal/20',
    tagDot: 'bg-signal-teal/50',
    badge: 'bg-signal-teal',
  },
  {
    number: '03',
    title: 'Setup',
    desc: 'Wir bauen maßgeschneiderte Automatisierungen, direkt in die bestehenden Prozesse eingebettet. Keine Umstellung, keine Schulungen.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    tag: 'Wir übernehmen alles',
    color: 'text-signal-sage',
    iconBg: 'bg-signal-sage/10 border-signal-sage/20',
    tagDot: 'bg-signal-sage/50',
    badge: 'bg-signal-sage',
  },
  {
    number: '04',
    title: 'Live',
    desc: 'Das Team arbeitet genau wie gewohnt. Nur alles geht 10x schneller. Keine Eingewöhnung. Sofort spürbar.',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    tag: 'Sofort merkbar',
    color: 'text-signal-orange',
    iconBg: 'bg-signal-orange/10 border-signal-orange/20',
    tagDot: 'bg-signal-orange/50',
    badge: 'bg-signal-orange',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 sm:py-32 bg-ink">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-signal-orange">Der Prozess</span>
          <div className="flex-1 h-px bg-parchment/[0.07]" />
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-brand font-extrabold text-[clamp(36px,5.5vw,72px)] leading-[0.97] tracking-[-0.022em] text-parchment mb-6 max-w-3xl"
        >
          4 Schritte zu einem
          <br />
          <span className="text-parchment/40">schnelleren Büro.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-parchment/50 text-lg mb-16 max-w-xl leading-relaxed">
          Kein Consulting, kein Umkrempeln. Wir lernen die Prozesse kennen und machen sie schneller.
        </motion.p>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(({ number, title, desc, icon, tag, color, iconBg, tagDot, badge }, i) => (
            <motion.div
              key={number}
              {...fadeUp(0.1 + i * 0.1)}
              className="relative card-glass rounded-2xl p-6"
            >
              {/* Step number + icon */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`relative w-11 h-11 rounded-xl border flex items-center justify-center ${color} ${iconBg}`}>
                  {icon}
                  <span className={`absolute -top-2 -right-2 w-5 h-5 rounded-full ${badge} text-parchment text-[10px] font-black flex items-center justify-center`}>
                    {i + 1}
                  </span>
                </div>
                <span className="text-parchment/[0.12] font-black text-3xl">{number}</span>
              </div>

              <h3 className="text-parchment font-bold text-lg mb-2">{title}</h3>
              <p className="text-parchment/40 text-sm leading-relaxed mb-4">{desc}</p>

              <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${color}/70`}>
                <span className={`w-1 h-1 rounded-full ${tagDot}`} />
                {tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
