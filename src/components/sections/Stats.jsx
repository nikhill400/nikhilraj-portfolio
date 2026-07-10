import { motion } from 'framer-motion'
import { stats } from '../../data/siteConfig'
import { useCountUp } from '../../hooks/useCountUp'

function StatItem({ value, suffix, label, index }) {
  const { ref, value: count } = useCountUp(value)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-panel px-6 py-10 text-center"
    >
      <p className="font-display text-4xl font-medium text-gradient-gold sm:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">{label}</p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section className="relative py-4">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
