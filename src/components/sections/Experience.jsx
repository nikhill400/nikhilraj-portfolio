import { motion } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'
import { experience } from '../../data/experience'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          index={3}
          eyebrow="Experience"
          title="Where I've put the stack to work."
          description="Two internships, real production codebases, and a lot of debugging at odd hours."
        />

        <div className="relative border-l border-line pl-8 sm:pl-12">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pb-16 last:pb-0"
            >
              <span className="absolute -left-[52px] top-0 flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-surface text-gold sm:-left-[60px]">
                <FiBriefcase size={14} />
              </span>

              <div className="glass-panel p-7 sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl text-ink sm:text-2xl">{job.company}</h3>
                  <span className="font-mono text-xs tracking-widest text-gold">{job.period}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-ink-muted">{job.role}</p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
