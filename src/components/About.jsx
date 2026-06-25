import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { personal } from '../data/portfolioData.js'

export default function About() {
  return (
    <section id="about" className="section-padding py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading command="cat about.md" title="About Me" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="glass rounded-3xl p-7 sm:p-10 shadow-card dark:shadow-card-dark"
        >
          <p className="text-base sm:text-lg leading-relaxed text-ink-600 dark:text-ink-100">
            {personal.about}
          </p>

          <div className="mt-6 flex items-center gap-2 font-mono text-sm text-ink-400 dark:text-ink-300">
            <MapPin size={16} className="text-amber-500" />
            {personal.location}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
