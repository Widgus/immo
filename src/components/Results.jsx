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
    color: 'text-blue-400',
    glow: 'bg-blue-500/10',
  },
  {
    value: 60,
    suffix: '%',
    label: 'weniger Büroarbeit',
    desc: 'Das Team gewinnt Stunden zurück, jede Woche. Mehr Zeit für das, was zählt.',
    color: 'text-green-400',
    glow: 'bg-green-500/10',
  },
  {
    value: 0,
    suffix: '',
    prefix: 'Kein',
    label: 'neues Tool',
    desc: 'Keine Schulung, keine Migration, kein Widerstand im Team. Es läuft einfach.',
    color: 'text-indigo-400',
    glow: 'bg-indigo-500/10',
  },
]

export default function Results() {
  return (
    <section id="results" className="py-24 sm:py-32 bg-[#090912] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
          <span className="text-xs font-semibold text-green-400 uppercase tracking-widest">Das Ergebnis</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-4 max-w-3xl"
        >
          Mehr Zeit beim Kunden. Mehr Abschlüsse.
          <br />
          <span className="text-slate-400">Weniger Schreibtisch.</span>
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-slate-500 text-base mb-16 max-w-xl">
          Das Büro wächst, ohne dass mehr Leute eingestellt werden müssen.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16">
          {stats.map(({ value, suffix, prefix, label, desc, color, glow }, i) => (
            <motion.div
              key={label}
              {...fadeUp(0.1 + i * 0.08)}
              className={`card-glass rounded-2xl p-7 transition-all duration-300 relative overflow-hidden`}
            >
              <div className={`absolute -top-8 -right-8 w-28 h-28 ${glow} rounded-full blur-2xl`} />
              <div className={`text-5xl sm:text-6xl font-black mb-2 ${color}`}>
                {prefix
                  ? <span>{prefix}</span>
                  : <AnimatedNumber to={value} suffix={suffix} />
                }
              </div>
              <div className="text-white font-bold text-base mb-2">{label}</div>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          {...fadeUp(0.4)}
          className="text-center"
        >
          <p className="text-2xl sm:text-3xl font-black text-white mb-2">
            „Nicht mehr Leute.
            <span className="text-gradient"> Sondern mehr aus dem Team."</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
