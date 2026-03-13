import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ImpressumModal({ onClose }) {
  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        className="relative bg-[#0f0f1c] border border-white/[0.1] rounded-2xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-black text-xl">Impressum</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
          <div>
            <p className="text-white font-semibold mb-1">Angaben gemäß § 5 TMG</p>
            <p>Julius Michel</p>
            <p>Geschäftsführer</p>
            <p>Friedrichstraße 218</p>
            <p>10969 Berlin</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-1">Kontakt</p>
            <p>E-Mail: contact@juliusmichel.com</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-1">Verantwortlich für den Inhalt (§ 55 Abs. 2 RStV)</p>
            <p>Julius Michel, Friedrichstraße 218, 10969 Berlin</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
