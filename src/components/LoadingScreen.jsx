import { AnimatePresence, motion } from 'framer-motion'

export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center gap-6"
          >
            <div className="font-display text-4xl font-medium tracking-tight text-ink">
              <span className="text-gradient-gold">N</span>J
              <motion.span
                className="ml-1 inline-block h-8 w-[2px] bg-gold align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
              />
            </div>
            <div className="relative h-[2px] w-48 overflow-hidden rounded-full bg-surface-light">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gold"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.3, ease: 'easeInOut' }}
              />
            </div>
            <p className="font-mono text-xs tracking-[0.3em] text-ink-faint">LOADING PORTFOLIO</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
