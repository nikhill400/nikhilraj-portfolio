import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { projects } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group glass-panel overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent opacity-90" />
        <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-center gap-3 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-bg"
          >
            Live Demo <FiArrowUpRight size={13} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-ink/30 bg-bg/60 px-4 py-2 text-xs font-semibold text-ink backdrop-blur-sm"
          >
            <FiGithub size={13} /> Code
          </a>
        </div>
      </div>

      <div className="p-7">
        <h3 className="font-display text-lg text-ink sm:text-xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-gold">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          index={4}
          eyebrow="Selected Work"
          title="Featured projects"
          description="A few products I've built end-to-end — from data model to deployed UI."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
