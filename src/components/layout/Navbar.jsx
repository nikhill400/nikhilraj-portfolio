import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineMenu } from 'react-icons/hi'
import { navLinks } from '../../data/navLinks'
import { siteConfig } from '../../data/siteConfig'
import { useActiveSection } from '../../hooks/useActiveSection'
import ThemeToggle from '../ui/ThemeToggle'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(navLinks.map((l) => l.href))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="#home"
            className="font-display text-lg font-semibold tracking-tight text-ink"
            aria-label={`${siteConfig.name} — home`}
          >
            <span className="text-gradient-gold">N</span>ikhilraj<span className="text-gold">.</span>
          </a>

          <nav
            className={`hidden items-center gap-1 rounded-full px-2 py-2 lg:flex ${
              scrolled ? 'glass' : 'border border-transparent'
            }`}
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 font-body text-sm transition-colors duration-200 ${
                  active === link.href ? 'text-bg' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <a href="#contact" className="btn-primary hidden lg:inline-flex">
              Let&rsquo;s Talk
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
              aria-label="Open menu"
            >
              <HiOutlineMenu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  )
}
