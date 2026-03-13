import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CookieBanner({ onDatenschutz }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50"
        >
          <div className="bg-[#0f0f1c] border border-white/[0.1] rounded-2xl p-5 shadow-2xl">
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Wir verwenden Cookies für Analyse und Performance.{' '}
              <button onClick={onDatenschutz} className="text-blue-400 hover:underline">
                Datenschutzerklärung
              </button>
            </p>
            <div className="flex gap-2">
              <button
                onClick={decline}
                className="flex-1 text-xs font-semibold text-slate-400 hover:text-white border border-white/[0.1] hover:border-white/20 px-3 py-2 rounded-lg transition-colors"
              >
                Ablehnen
              </button>
              <button
                onClick={accept}
                className="flex-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 px-3 py-2 rounded-lg transition-colors"
              >
                Akzeptieren
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
