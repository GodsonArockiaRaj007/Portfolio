import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '../data/portfolioData.js'

export default function Footer() {
  return (
    <footer className="section-padding py-10 border-t border-ink-900/5 dark:border-white/10">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-400 dark:text-ink-300">
          © {new Date().getFullYear()} {personal.name} — built with React, Tailwind &amp; Framer Motion
        </p>
        <div className="flex items-center gap-3">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-full hover:text-amber-500 transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 rounded-full hover:text-amber-500 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send an email"
            className="p-2 rounded-full hover:text-amber-500 transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
