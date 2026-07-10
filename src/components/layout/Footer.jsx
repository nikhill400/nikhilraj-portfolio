import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { siteConfig } from '../../data/siteConfig'
import { navLinks } from '../../data/navLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line/60">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <a href="#home" className="font-display text-xl font-semibold text-ink">
              <span className="text-gradient-gold">N</span>ikhilraj<span className="text-gold">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-ink-muted">{siteConfig.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-ink-muted transition-colors hover:text-gold">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass-panel flex h-10 w-10 items-center justify-center text-ink-muted transition-colors hover:text-gold">
              <FiGithub size={17} />
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass-panel flex h-10 w-10 items-center justify-center text-ink-muted transition-colors hover:text-gold">
              <FiLinkedin size={17} />
            </a>
            <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="glass-panel flex h-10 w-10 items-center justify-center text-ink-muted transition-colors hover:text-gold">
              <FiMail size={17} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-line/60 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-ink-faint">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-gold"
          >
            Back to top <FiArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
