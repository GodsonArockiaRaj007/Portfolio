import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { achievements } from '../data/portfolioData.js'

export default function Achievements() {
  return (
    <section className="section-padding py-20 sm:py-28 bg-paper-200/60 dark:bg-ink-800/30">
      <div className="mx-auto max-w-5xl">
        <SectionHeading command="cat achievements.txt" title="Achievements" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="glass rounded-2xl p-5 shadow-card dark:shadow-card-dark text-center"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                <Trophy size={18} />
              </div>
              <h3 className="font-semibold mt-3 text-sm sm:text-base">{item.title}</h3>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-200 mt-1">{item.org}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
