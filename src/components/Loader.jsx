import { motion, AnimatePresence } from 'framer-motion'

// A brief boot-sequence style loader — fits the developer/terminal
// theme instead of a generic spinner.
export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900"
        >
          <div className="font-mono text-amber-400 text-sm sm:text-base flex items-center gap-2">
            <span>booting portfolio.exe</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            >
              _
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
