import { motion } from 'framer-motion'
import { FiDownload, FiFileText } from 'react-icons/fi'
import { siteConfig } from '../../data/siteConfig'
import MagneticButton from '../ui/MagneticButton'

export default function Resume() {
  return (
    <section id="resume" className="section-pad relative">
      <div className="container-px mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glow-border relative overflow-hidden rounded-3xl bg-surface p-10 text-center sm:p-16"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ background: 'radial-gradient(600px circle at 50% 0%, rgba(245,158,11,0.15), transparent 70%)' }}
          />
          <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface-light text-gold">
            <FiFileText size={26} />
          </span>
          <h2 className="relative mt-8 font-display text-clamp-h2 font-medium text-ink">Want the full picture?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-base text-ink-muted">
            Download my resume for a complete rundown of my experience, education, and technical skills.
          </p>
          <div className="relative mt-9 flex justify-center">
            <MagneticButton>
              <a href={siteConfig.resumeUrl} download className="btn-primary">
                <FiDownload size={16} /> Download Resume (PDF)
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
