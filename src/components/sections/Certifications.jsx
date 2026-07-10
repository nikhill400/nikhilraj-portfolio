import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { certifications } from '../../data/certifications'
import SectionHeading from '../ui/SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          index={5}
          eyebrow="Certifications"
          title="Learning, formalized."
          description="Structured training that backs up the hands-on experience."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-panel group flex flex-col gap-5 p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-light text-gold">
                <FiAward size={20} />
              </span>
              <div>
                <h3 className="font-display text-base text-ink">{cert.title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
