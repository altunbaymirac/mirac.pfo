import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { motion } from 'framer-motion'
import { Mail, Send, Github, Linkedin, Instagram, Copy, MessageSquare, Clock } from 'lucide-react'

const EMAIL = 'mirac.altunbay@agu.edu.tr'

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  const [formData, setFormData] = useState({ name: '', subject: '', message: '', type: 0 })
  const [opened, setOpened] = useState(false)
  const [copyState, setCopyState] = useState('copy')

  const update = (field, value) => {
    setFormData({ ...formData, [field]: value })
    setOpened(false)
    setCopyState('copy')
  }

  const subject = `[${c.types[formData.type]}] ${formData.subject}`
  const body = `${formData.message}\n\n${formData.name}`

  // There is no backend: the visitor sends the message from their own email app.
  const handleSubmit = (e) => {
    e.preventDefault()
    const encodedBody = encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`
    setOpened(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`)
      setCopyState('copied')
    } catch {
      setCopyState('copyFailed')
    }
  }

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold text-terminal-text neon-glow mb-3 flex items-center gap-3">
            <MessageSquare size={28} aria-hidden="true" />
            <span>{c.title}</span>
          </h1>
          <p className="text-gray-400">
            {c.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-terminal-darker border-2 border-terminal-text p-6"
          >
            <h2 className="text-xl font-bold text-terminal-secondary mb-6">
              {c.send}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Contact Type */}
              <div>
                <label htmlFor="contact-type" className="block text-xs font-mono text-gray-400 mb-2">
                  {c.contactType}
                </label>
                <select
                  id="contact-type"
                  value={formData.type}
                  onChange={(e) => update('type', Number(e.target.value))}
                  className="w-full bg-terminal-bg border-2 border-terminal-border p-3 text-terminal-text font-mono focus:border-terminal-text outline-none"
                >
                  {c.types.map((label, i) => <option key={label} value={i}>{label}</option>)}
                </select>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-gray-400 mb-2">
                  {c.name}
                </label>
                <input
                  type="text"
                  id="contact-name"
                  value={formData.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                  className="w-full bg-terminal-bg border-2 border-terminal-border p-3 text-terminal-text font-mono focus:border-terminal-text outline-none"
                  placeholder={c.namePlaceholder}
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono text-gray-400 mb-2">
                  {c.subject}
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  required
                  className="w-full bg-terminal-bg border-2 border-terminal-border p-3 text-terminal-text font-mono focus:border-terminal-text outline-none"
                  placeholder={c.subjectPlaceholder}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-gray-400 mb-2">
                  {c.message}
                </label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => update('message', e.target.value)}
                  required
                  rows={6}
                  className="w-full bg-terminal-bg border-2 border-terminal-border p-3 text-terminal-text font-mono focus:border-terminal-text outline-none resize-none"
                  placeholder={c.messagePlaceholder}
                />
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 font-bold font-mono flex items-center justify-center space-x-2 transition-all bg-terminal-text border-2 border-terminal-text text-terminal-bg hover:bg-transparent hover:text-terminal-text"
              >
                <Send size={20} aria-hidden="true" />
                <span>{c.submit}</span>
              </motion.button>

              <div role="status" className="text-sm text-gray-400">
                {opened ? (
                  <>
                    {c.opened} <span className="text-terminal-secondary font-mono break-all">{EMAIL}</span>
                  </>
                ) : c.hint}
              </div>
              {opened && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-2 border-2 border-terminal-border px-4 py-2 text-sm font-mono text-terminal-text hover:border-terminal-text transition-colors"
                >
                  <Copy size={16} aria-hidden="true" />
                  <span aria-live="polite">{c[copyState]}</span>
                </button>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Direct Contact */}
            <div className="bg-terminal-darker border-2 border-terminal-secondary p-6">
              <h2 className="text-xl font-bold text-terminal-secondary mb-4">
                {c.direct}
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-terminal-text" />
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-terminal-secondary hover:underline font-mono"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-terminal-darker border-2 border-terminal-text p-6">
              <h2 className="text-xl font-bold text-terminal-text mb-4">
                {c.social}
              </h2>
              <div className="space-y-3">
                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://github.com/altunbaymirac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 border-2 border-terminal-border hover:border-terminal-text transition-colors"
                >
                  <Github size={20} className="text-terminal-text" />
                  <span className="text-terminal-text font-mono text-sm">
                    github.com/altunbaymirac
                  </span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://www.linkedin.com/in/miraç-altunbay-104537280/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 border-2 border-terminal-border hover:border-terminal-text transition-colors"
                >
                  <Linkedin size={20} className="text-terminal-secondary" />
                  <span className="text-terminal-text font-mono text-sm">
                    linkedin.com/in/miraç-altunbay-104537280
                  </span>
                </motion.a>

                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://www.instagram.com/altunbay.mirac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 border-2 border-terminal-border hover:border-terminal-text transition-colors"
                >
                  <Instagram size={20} className="text-terminal-accent" />
                  <span className="text-terminal-text font-mono text-sm">
                    instagram.com/altunbay.mirac
                  </span>
                </motion.a>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-terminal-bg border-2 border-terminal-border p-4">
              <p className="text-xs text-gray-500 font-mono flex items-center gap-2">
                <Clock size={18} aria-hidden="true" />
                <span><strong className="text-terminal-text">{c.responseLabel}</strong> {c.response}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
