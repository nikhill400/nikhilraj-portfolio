import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload } from 'react-icons/fi'
import { siteConfig } from '../../data/siteConfig'
import { useMousePosition } from '../../hooks/useMousePosition'
import GridBackground from '../effects/GridBackground'
import ParticlesField from '../effects/ParticlesField'
import TechOrbit from '../effects/TechOrbit'
import MagneticButton from '../ui/MagneticButton'

function RoleRotator() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % siteConfig.roles.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="h-8 overflow-hidden font-mono text-sm text-gold sm:text-base">
      <motion.div
        animate={{ y: -index * 32 }}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      >
        {siteConfig.roles.map((role) => (
          <div key={role} className="flex h-8 items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-blink" />
            {role}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const frameRef = useRef(null)
  const mouse = useMousePosition(frameRef)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <GridBackground />
      <ParticlesField count={18} />

      <div className="container-px relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            ~/{siteConfig.name.toLowerCase().replace(' ', '-')} — hello, I&rsquo;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-clamp-hero font-medium leading-[1.02] tracking-tight text-ink"
          >
            {siteConfig.name.split(' ')[0]}
            <br />
            <span className="text-gradient-gold">{siteConfig.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6"
          >
            <RoleRotator />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a href={siteConfig.resumeUrl} download className="btn-primary">
                <FiDownload size={16} /> Download Resume
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="#projects" className="btn-ghost">
                View Projects
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          ref={frameRef}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            transform: `perspective(1000px) rotateY(${mouse.x * 8}deg) rotateX(${-mouse.y * 8}deg)`,
          }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm transition-transform duration-200 ease-out"
        >
          <div className="glow-border absolute inset-6 rounded-[28px]">
            <img
              src={siteConfig.heroImage}
              alt={`${siteConfig.name} — ${siteConfig.role}`}
              className="h-full w-full rounded-[28px] object-cover"
              width={800}
              height={1000}
            />
            <div className="absolute inset-0 rounded-[28px] bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          </div>
          <TechOrbit radius={190} />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-ink-faint"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <FiArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  )
}
