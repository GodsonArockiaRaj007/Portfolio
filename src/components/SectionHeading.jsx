import { motion } from 'framer-motion'

/**
 * Consistent section header used across the page.
 * The `command` prop renders a terminal-flavored eyebrow label
 * (e.g. "$ cat skills.json") — a nod to the developer's own world
 * rather than a generic numbered marker.
 */
export default function SectionHeading({ command, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-10 sm:mb-14 ${align === 'center' ? 'text-center mx-auto' : ''}`}
    >
      <p className="eyebrow mb-3">
        <span className="text-signal dark:text-signal">$</span> {command}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-ink-500 dark:text-ink-200 max-w-2xl text-base sm:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
