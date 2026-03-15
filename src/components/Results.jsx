import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
})

function AnimatedNumber({ to, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * to))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, to])

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  )
}

const stats = [
  {
    value: 10,
    suffix: 'x',
    label: 'schneller',
    desc: 'Routineaufgaben, die heute Stunden dauern, gehen morgen in Minuten.',
    color: 'text-signal-orange',
    border: 'border-signal-orange/20',
    glow: 'bg-signal-orange/[0.06]',
  },
  {
    value: 60,
    suffix: '%',
    label: 'weniger Büroarbeit',
    desc: 'Das Team gewinnt Stunden zurück, jede Woche. Mehr Zeit für das, was zählt.',
    color: 'text-signal-sage',
    border: 'border-signal-sage/20',
    glow: 'bg-signal-sage/[0.06]',
  },
  {
    value: 0,
    suffix: '',
    prefix: 'Kein',
    label: 'neues Tool',
    desc: 'Keine Schulung, keine Migration, kein Widerstand im Team. Es läuft einfach.',
    color: 'text-signal-teal',
    border: 'border-signal-teal/20',
    glow: 'bg-signal-teal/[0.06]',
  },
]

export default function Results() {
  return (
    <section id="results" className="py-24 sm:py-32 bg-parchment relative overflow-hidden" style={{ borderTop: '1px solid rgba(20,20,19,0.07)' }}>
      {/* Subtle warm glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(217,119,87,0.06) 0%, transparent 60%)' }}
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-signal-sage">Das Ergebnis</span>
          <div className="flex-1 h-px bg-ink/[0.07]" />
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-brand font-extrabold text-[clamp(36px,5.5vw,72px)] leading-[0.97] tracking-[-0.022em] text-ink mb-6 max-w-3xl"
        >
          Mehr Zeit beim Kunden.
          <br />
          <span className="text-ink/35">Mehr Abschlüsse.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-ink/50 text-lg mb-16 max-w-xl leading-relaxed">
          Das Büro wächst, ohne dass mehr Leute eingestellt werden müssen.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
          {stats.map(({ value, suffix, prefix, label, desc, color, border, glow }, i) => (
            <motion.div
              key={label}
              {...fadeUp(0.1 + i * 0.08)}
              className={`card-light rounded-2xl p-7 relative overflow-hidden border ${border}`}
            >
              <div className={`absolute -top-8 -right-8 w-28 h-28 ${glow} rounded-full blur-2xl`} />
              <div className={`text-5xl sm:text-6xl font-black mb-2 font-brand ${color}`}>
                {prefix
                  ? <span>{prefix}</span>
                  : <AnimatedNumber to={value} suffix={suffix} />
                }
              </div>
              <div className="text-ink font-bold text-base mb-2">{label}</div>
              <p className="text-ink/45 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div {...fadeUp(0.4)} className="text-center">
          <p className="font-brand font-extrabold text-[clamp(22px,3.5vw,40px)] leading-tight tracking-[-0.02em] text-ink mb-2">
            „Nicht mehr Leute.
            <span className="text-ink/35"> Sondern mehr aus dem Team."</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
