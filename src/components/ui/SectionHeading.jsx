import { motion } from 'framer-motion'

/**
 * A consistent section header used across the site.
 * `index` renders a two-digit code-comment style label (// 01) which
 * doubles as the site's visual signature for a developer portfolio.
 */
export default function SectionHeading({ index, eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`mb-16 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="eyebrow mb-4"
      >
        {typeof index === 'number' && (
          <span className="text-ink-faint">{'// '}{String(index).padStart(2, '0')} — </span>
        )}
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="font-display text-clamp-h2 font-medium leading-[1.1] text-ink"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-5 text-base leading-relaxed text-ink-muted"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
