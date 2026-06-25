import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import { experience } from '../data/portfolioData.js'

export default function Experience() {
  return (
    <section id="experience" className="section-padding py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          command="git log --oneline experience"
          title="Experience"
          subtitle="Real-world work, one commit at a time."
        />

        <div className="relative pl-8 sm:pl-10">
          {/* Timeline rail */}
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-500 via-ink-300/40 to-transparent dark:via-ink-600/60" />

          {experience.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Commit dot */}
              <span className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-paper dark:ring-ink-900 shadow-glow" />

              <div className="glass rounded-2xl p-6 sm:p-7 shadow-card dark:shadow-card-dark">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                  <span className="font-mono text-xs text-ink-400 dark:text-ink-300">
                    #{job.hash}
                  </span>
                </div>
                <p className="text-amber-600 dark:text-amber-400 font-medium mt-1">
                  {job.company}
                </p>
                <p className="font-mono text-xs text-ink-400 dark:text-ink-300 mt-1">
                  {job.period}
                </p>

                <ul className="mt-4 space-y-2 text-sm sm:text-base text-ink-600 dark:text-ink-100">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="text-signal mt-1.5 flex-shrink-0">▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
