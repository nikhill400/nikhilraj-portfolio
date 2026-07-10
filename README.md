# Nikhilraj J — Developer Portfolio

A premium, production-ready developer portfolio built with **React 19**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Dark theme with gold accents, glassmorphism, smooth scroll, and section-by-section motion design.

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS 3
- Framer Motion (all animations)
- React Icons
- Lenis (smooth scroll)
- EmailJS (contact form)
- GSAP (installed, available for extra motion work)
- React Router (installed, ready if you add more pages)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    layout/        Navbar, MobileMenu, Footer
    ui/             SectionHeading, MagneticButton, TiltCard, ThemeToggle
    effects/        GridBackground, ParticlesField, TechOrbit
    sections/       Hero, About, Stats, Skills, Experience, Projects,
                     Certifications, Resume, Contact
    LoadingScreen.jsx
  data/             All editable content lives here (see below)
  hooks/            useLenis, useCountUp, useMousePosition, useActiveSection, useTheme
  App.jsx
  index.css         Tailwind + design-system utility classes
public/
  images/           SVG placeholders — swap for your real photos/screenshots
  resume.pdf        Placeholder resume — replace with your real PDF
```

## Customizing Content

Everything editable lives in `src/data/`:

| File | Controls |
|---|---|
| `siteConfig.js` | Name, role, bio, contact info, social links, journey timeline, stats |
| `navLinks.js` | Navbar / mobile menu links |
| `skills.js` | Skill categories, icons, proficiency bars |
| `experience.js` | Work experience timeline |
| `projects.js` | Featured project cards |
| `certifications.js` | Certification cards |

No JSX edits needed for standard content changes — just update the data files.

## Replacing Images

Drop your own files into `public/images/` and update the paths in `siteConfig.js` / `projects.js`:

- `profile.svg` → hero photo (`heroImage`)
- `about.svg` → about section photo
- `contact.svg` → contact section photo
- `project-*.svg` → project screenshots

Also replace `public/resume.pdf` with your real resume — the Hero and Resume section buttons link to `/resume.pdf`.

## Contact Form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com/). Open `src/components/sections/Contact.jsx` and set:

```js
const EMAILJS_SERVICE_ID = 'your_service_id'
const EMAILJS_TEMPLATE_ID = 'your_template_id'
const EMAILJS_PUBLIC_KEY = 'your_public_key'
```

Create a free EmailJS account, connect an email service, and create a template with `name`, `email`, `subject`, and `message` fields to match the form.

## Theme

The design uses CSS variables for background/surface/text so the navbar's dark/light toggle can swap palettes without touching component code. Colors are defined in `src/index.css` (`:root` and `html.light`) and mapped in `tailwind.config.js`. The gold accent (`#F59E0B`) stays constant across both modes.

## SEO

`index.html` includes meta tags, Open Graph, Twitter Card, and JSON-LD structured data. `public/robots.txt` and `public/sitemap.xml` are included — update the domain if it changes. Replace `public/images/og-cover.jpg.svg` with a real 1200×630 social preview image for best results on platforms that don't render SVG previews.

## Performance & Accessibility

- Route-level code isn't split (single page), but vendor/animation libraries are chunked separately in `vite.config.js`.
- Images use `loading="lazy"` outside the hero.
- `prefers-reduced-motion` is respected globally (see `index.css` and `useLenis`).
- Keyboard focus states are visible (`:focus-visible` in `index.css`).
- Semantic landmarks (`header`, `main`, `nav`, `footer`) and ARIA labels are used throughout.

## License

Personal project template — customize freely for your own portfolio.
