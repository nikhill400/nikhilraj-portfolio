import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          index={2}
          eyebrow="Capabilities"
          title="A toolkit built for shipping full-stack products."
          description="From markup to machine learning integrations — the languages, frameworks, and tools I reach for every day."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <TiltCard key={group.title} className="group p-7" maxTilt={5}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gi * 0.05 }}
              >
                <h3 className="font-display text-base text-ink">{group.title}</h3>
                <div className="mt-6 flex flex-col gap-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm text-ink-muted">
                          <skill.icon className="text-gold" size={16} />
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-ink-faint">{skill.level}%</span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-light">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-gold-deep to-gold"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
