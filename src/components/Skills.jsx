import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import { skills } from '../data/portfolioData.js'

export default function Skills() {
  const categories = Object.entries(skills)

  return (
    <section id="skills" className="section-padding py-20 sm:py-28 bg-paper-200/60 dark:bg-ink-800/30">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          command="cat skills.json"
          title="Skills & Tools"
          subtitle="A snapshot of the languages, web technologies, and working habits I bring to a team."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(([category, items], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: catIndex * 0.08 }}
              className="glass rounded-2xl p-6 shadow-card dark:shadow-card-dark"
            >
              <h3 className="font-mono text-xs tracking-wide text-amber-600 dark:text-amber-400 mb-5">
                // {category}
              </h3>
              <ul className="space-y-4">
                {items.map((skill, i) => (
                  <li key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{skill.name}</span>
                      <span className="font-mono text-ink-400 dark:text-ink-300">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-ink-900/10 dark:bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-signal"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
