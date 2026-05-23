'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="bg-brown-dark py-24 lg:py-28 px-8 lg:px-16">
      <div className="max-w-4xl">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-px bg-brown-soft" />
          <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
            Stay Informed
          </span>
        </div>

        {/* Headline */}
        <motion.h2
          className="text-cream font-black leading-[0.9] tracking-tight mb-6"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)' }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          First Access.
          <br />
          <span className="text-brown-soft">Always.</span>
        </motion.h2>

        <motion.p
          className="text-cream/60 font-normal text-base lg:text-lg leading-relaxed max-w-xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          Join an exclusive circle of subscribers who receive early access to our most coveted new listings, market insights, and curated real estate intelligence.
        </motion.p>

        {/* Form */}
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-4"
          >
            <div className="w-8 h-8 rounded-full bg-brown-soft flex items-center justify-center">
              <ArrowRight size={16} className="text-brown-dark" />
            </div>
            <p className="text-cream font-bold text-lg">
              Welcome to the inner circle. We'll be in touch.
            </p>
          </motion.div>
        ) : (
          <motion.form
            className="flex flex-col sm:flex-row gap-3 max-w-xl"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-transparent border-b-2 border-cream/30 focus:border-brown-soft px-0 py-3 text-cream placeholder:text-cream/30 text-sm font-semibold outline-none transition-colors duration-300"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-brown-soft hover:bg-cream text-brown-dark text-sm tracking-widest uppercase font-black transition-colors duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </motion.form>
        )}

        <p className="text-cream/30 text-xs font-normal mt-5 max-w-md">
          By subscribing you agree to receive our newsletter. Unsubscribe at any time. No spam, ever.
        </p>
      </div>
    </section>
  )
}
