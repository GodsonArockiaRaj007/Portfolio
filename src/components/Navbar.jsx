import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'
import useActiveSection from '../hooks/useActiveSection.js'

const LINKS = [
  { id: 'home', label: 'home' },
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const activeId = useActiveSection(LINKS.map((l) => l.id))

  const handleNavClick = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav className="mx-auto mt-4 max-w-5xl px-4">
        <div className="glass rounded-2xl shadow-card dark:shadow-card-dark flex items-center justify-between px-5 py-3">
          {/* Logo / mark, git-commit styled */}
          <button
            onClick={() => handleNavClick('home')}
            className="font-mono text-sm font-semibold tracking-tight flex items-center gap-2"
          >
            <span className="text-amber-500">{'<'}</span>
            <span>godson</span>
            <span className="text-amber-500">{'/>'}</span>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 font-mono text-sm">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3 py-1.5 rounded-lg transition-colors ${
                    activeId === link.id
                      ? 'text-amber-500'
                      : 'text-ink-500 dark:text-ink-200 hover:text-ink-900 dark:hover:text-white'
                  }`}
                >
                  {activeId === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-amber-500/10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
              className="p-1.5 rounded-lg text-ink-700 dark:text-paper-100"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-2 glass rounded-2xl overflow-hidden shadow-card dark:shadow-card-dark"
            >
              <ul className="flex flex-col p-3 font-mono text-sm">
                {LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => handleNavClick(link.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg ${
                        activeId === link.id
                          ? 'text-amber-500 bg-amber-500/10'
                          : 'text-ink-600 dark:text-ink-200'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
