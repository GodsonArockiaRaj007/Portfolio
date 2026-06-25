import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { personal } from '../data/portfolioData.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.email.trim()) {
      next.email = 'Email is required.'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = 'Enter a valid email address.'
    }
    if (!form.message.trim()) next.message = 'Message cannot be empty.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    // No backend is attached to this static site, so the form hands the
    // message off to the visitor's email client, addressed to Godson.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`

    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const inputClasses = (field) =>
    `w-full rounded-xl bg-white/70 dark:bg-ink-700/50 border px-4 py-3 text-sm placeholder:text-ink-400 dark:placeholder:text-ink-300 outline-none transition-colors ${
      errors[field]
        ? 'border-red-400 focus:border-red-400'
        : 'border-ink-900/10 dark:border-white/10 focus:border-amber-500'
    }`

  return (
    <section id="contact" className="section-padding py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          command="curl -X POST /contact"
          title="Let's Build Something"
          subtitle="Open to internships, junior developer roles, and collaborative projects. Drop a message and I'll get back to you."
        />

        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-8">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 sm:p-7 shadow-card dark:shadow-card-dark space-y-5"
          >
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center flex-shrink-0">
                <Mail size={17} />
              </span>
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-300 font-mono">email</p>
                <p className="text-sm font-medium group-hover:text-amber-500 transition-colors break-all">
                  {personal.email}
                </p>
              </div>
            </a>

            <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 group">
              <span className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center flex-shrink-0">
                <Phone size={17} />
              </span>
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-300 font-mono">phone</p>
                <p className="text-sm font-medium group-hover:text-amber-500 transition-colors">
                  {personal.phone}
                </p>
              </div>
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center flex-shrink-0">
                <Github size={17} />
              </span>
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-300 font-mono">github</p>
                <p className="text-sm font-medium group-hover:text-amber-500 transition-colors">
                  {personal.githubHandle}
                </p>
              </div>
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <span className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center flex-shrink-0">
                <Linkedin size={17} />
              </span>
              <div>
                <p className="text-xs text-ink-400 dark:text-ink-300 font-mono">linkedin</p>
                <p className="text-sm font-medium group-hover:text-amber-500 transition-colors">
                  {personal.linkedinHandle}
                </p>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 sm:p-7 shadow-card dark:shadow-card-dark space-y-4"
            noValidate
          >
            <div>
              <label htmlFor="name" className="text-xs font-mono text-ink-400 dark:text-ink-300">
                name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={`${inputClasses('name')} mt-1.5`}
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="text-xs font-mono text-ink-400 dark:text-ink-300">
                email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={`${inputClasses('email')} mt-1.5`}
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="text-xs font-mono text-ink-400 dark:text-ink-300">
                message
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the opportunity or project..."
                className={`${inputClasses('message')} mt-1.5 resize-none`}
              />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 text-ink-900 font-semibold px-5 py-3 shadow-glow hover:bg-amber-400 transition-colors"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={18} /> Opening your mail app…
                </>
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
