import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi'
import { siteConfig } from '../../data/siteConfig'
import SectionHeading from '../ui/SectionHeading'
import MagneticButton from '../ui/MagneticButton'

const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Wire up your EmailJS credentials above to enable real sending.
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error('Email send failed:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          index={6}
          eyebrow="Contact"
          title="Let's build something together."
          description="Open to full-stack roles, freelance projects, and interesting collaborations."
        />

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glow-border overflow-hidden rounded-3xl">
              <img
                src={siteConfig.contactImage}
                alt="Get in touch"
                className="aspect-[4/5] w-full rounded-3xl object-cover"
                loading="lazy"
              />
            </div>

            <div className="glass-panel mt-6 flex flex-col gap-4 p-6">
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-sm text-ink-muted hover:text-gold">
                <FiMail size={16} className="text-gold" /> {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-sm text-ink-muted hover:text-gold">
                <FiPhone size={16} className="text-gold" /> {siteConfig.phone}
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-gold hover:text-gold">
                  <FiLinkedin size={16} />
                </a>
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-gold hover:text-gold">
                  <FiGithub size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="glass-panel flex flex-col gap-5 p-8 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
            </div>
            <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" required />
            <div>
              <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-line bg-surface-light px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-gold focus:outline-none"
              />
            </div>

            <MagneticButton className="mt-2 self-start">
              <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
                {status === 'sending' ? 'Sending...' : 'Send Message'} <FiSend size={15} />
              </button>
            </MagneticButton>

            {status === 'success' && (
              <p className="font-mono text-xs text-gold">Message sent — I&rsquo;ll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="font-mono text-xs text-red-400">
                Couldn&rsquo;t send right now — email me directly at {siteConfig.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', ...rest }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-xl border border-line bg-surface-light px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-gold focus:outline-none"
        {...rest}
      />
    </div>
  )
}
