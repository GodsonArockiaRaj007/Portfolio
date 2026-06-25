import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { education } from '../data/portfolioData.js'

export default function Education() {
  return (
    <section id="education" className="section-padding py-20 sm:py-28 bg-paper-200/60 dark:bg-ink-800/30">
      <div className="mx-auto max-w-5xl">
        <SectionHeading command="cat education.log" title="Education" />

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 sm:p-7 shadow-card dark:shadow-card-dark flex flex-col"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                  <GraduationCap size={20} />
                </div>
                <span className="font-mono text-xs text-ink-400 dark:text-ink-300">
                  #{item.hash}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold mt-4">{item.degree}</h3>
              <p className="text-ink-500 dark:text-ink-200 text-sm mt-1">{item.institution}</p>

              <div className="mt-4 flex items-center justify-between font-mono text-xs text-ink-400 dark:text-ink-300">
                <span>{item.period}</span>
                <span className="text-amber-600 dark:text-amber-400">{item.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
