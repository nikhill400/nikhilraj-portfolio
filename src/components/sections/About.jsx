import { motion } from 'framer-motion'
import { siteConfig, journey } from '../../data/siteConfig'
import SectionHeading from '../ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading index={1} eyebrow="About Me" title={siteConfig.about.heading} />

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm lg:mx-0"
          >
            <div className="glow-border overflow-hidden rounded-3xl">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.name}
                className="aspect-[4/5] w-full rounded-3xl object-cover"
                loading="lazy"
              />
            </div>
            <div className="glass-panel absolute -bottom-6 -right-6 hidden w-48 p-5 sm:block">
              <p className="font-mono text-[11px] tracking-widest text-ink-faint">BASED IN</p>
              <p className="mt-1 font-display text-sm text-ink">{siteConfig.location}</p>
            </div>
          </motion.div>

          <div>
            {siteConfig.about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="mb-5 text-base leading-relaxed text-ink-muted"
              >
                {p}
              </motion.p>
            ))}

            <div className="relative mt-10 border-l border-line pl-8">
              {journey.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative pb-9 last:pb-0"
                >
                  <span className="absolute -left-[38px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-bg">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  <p className="font-mono text-xs tracking-widest text-gold">{step.year}</p>
                  <h3 className="mt-1 font-display text-lg text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
