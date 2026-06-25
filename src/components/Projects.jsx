import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { projects } from '../data/portfolioData.js'

export default function Projects() {
  return (
    <section id="projects" className="section-padding py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          command="ls ./projects"
          title="Featured Projects"
          subtitle="A few builds where I turned an idea into working software."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl p-6 shadow-card dark:shadow-card-dark flex flex-col h-full transition-shadow hover:shadow-glow"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-ink-400 dark:text-ink-300">
                  #{project.hash}
                </span>
                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="p-2 rounded-full text-ink-500 dark:text-ink-200 hover:text-amber-500 hover:bg-amber-500/10 transition-colors"
                    >
                      <Github size={16} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="p-2 rounded-full text-ink-500 dark:text-ink-200 hover:text-amber-500 hover:bg-amber-500/10 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="font-display text-lg font-semibold mt-4 group-hover:text-amber-500 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-ink-500 dark:text-ink-200 mt-3 leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-signal/10 text-signal-dim dark:text-signal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
