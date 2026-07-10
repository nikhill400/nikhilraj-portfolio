import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineX } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { navLinks } from '../../data/navLinks'
import { siteConfig } from '../../data/siteConfig'

export default function MobileMenu({ open, onClose, active }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-bg/95 backdrop-blur-xl lg:hidden"
        >
          <div className="container-px flex items-center justify-between py-5">
            <span className="font-display text-lg font-semibold text-ink">
              <span className="text-gradient-gold">N</span>ikhilraj<span className="text-gold">.</span>
            </span>
            <button
              onClick={onClose}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-ink"
              aria-label="Close menu"
            >
              <HiOutlineX size={20} />
            </button>
          </div>

          <nav className="container-px mt-8 flex flex-col gap-2" aria-label="Mobile">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className={`border-b border-line/60 py-4 font-display text-3xl ${
                  active === link.href ? 'text-gold' : 'text-ink'
                }`}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <div className="container-px absolute bottom-10 flex items-center gap-5">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-ink-muted hover:text-gold" aria-label="GitHub">
              <FiGithub size={22} />
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="text-ink-muted hover:text-gold" aria-label="LinkedIn">
              <FiLinkedin size={22} />
            </a>
            <a href={`mailto:${siteConfig.email}`} className="text-ink-muted hover:text-gold" aria-label="Email">
              <FiMail size={22} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
