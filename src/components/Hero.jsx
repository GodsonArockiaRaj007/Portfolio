import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download } from 'lucide-react'
import { personal } from '../data/portfolioData.js'
import profileImg from '../assets/profile.jpg'

// Typing effect cycling through the roles list, terminal-cursor style.
function useTypingEffect(words, speed = 65, pause = 1500) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero() {
  const typed = useTypingEffect(personal.rolesForTyping)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center grid-bg pt-28 pb-16 section-padding overflow-hidden"
    >
      {/* Ambient glow shapes */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-signal/10 blur-3xl" />

      <div className="mx-auto max-w-5xl w-full grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center relative z-10">
        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="eyebrow mb-4">$ whoami</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            {personal.name}
          </h1>

          <div className="mt-4 h-8 font-mono text-lg sm:text-xl text-amber-600 dark:text-amber-400">
            {typed}
            <span className="inline-block w-[2px] h-5 bg-amber-500 ml-1 animate-blink align-middle" />
          </div>

          <p className="mt-6 text-ink-500 dark:text-ink-200 text-base sm:text-lg max-w-md">
            {personal.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={personal.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 text-ink-900 font-semibold px-5 py-3 shadow-glow hover:bg-amber-400 transition-colors"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 font-semibold hover:border-amber-500/40 transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-full glass hover:text-amber-500 transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-full glass hover:text-amber-500 transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send an email"
              className="p-2.5 rounded-full glass hover:text-amber-500 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>

        {/* Photo column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative mx-auto md:mx-0"
        >
          <div className="relative w-56 sm:w-72 md:w-full max-w-sm aspect-[4/5] mx-auto">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-500/30 to-signal/20 blur-xl animate-float" />
            <div className="relative h-full w-full rounded-3xl overflow-hidden glass shadow-glow">
              <img
                src={profileImg}
                alt={`Portrait of ${personal.name}`}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Commit-style badge */}
            <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 font-mono text-xs shadow-card dark:shadow-card-dark">
              <span className="text-signal">●</span> available for hire
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
