'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations'

const offices = [
  { city: 'Beverly Hills', address: '455 N Rodeo Dr, Suite 200', phone: '+1 (310) 555-0100', email: 'bh@luxuryrealty.com' },
  { city: 'Aspen', address: '610 E Hyman Ave, Suite 12', phone: '+1 (970) 555-0200', email: 'aspen@luxuryrealty.com' },
  { city: 'New York', address: '432 Park Ave, Floor 48', phone: '+1 (212) 555-0300', email: 'ny@luxuryrealty.com' },
  { city: 'East Hampton', address: '2 Main St, Suite A', phone: '+1 (631) 555-0400', email: 'hamptons@luxuryrealty.com' },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    interest: 'Buy',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))

  return (
    <div className="bg-cream">
      {/* Hero */}
      <div className="bg-blue-deep pt-36 pb-20 px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-brown-soft" />
            <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
              Get In Touch
            </span>
          </div>
          <h1
            className="text-cream font-black leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 8vw, 9rem)' }}
          >
            Let's
            <br />
            <span className="text-brown-soft">Connect</span>
          </h1>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="px-8 lg:px-16 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-16 lg:gap-20 items-start">
          {/* Left: Office info */}
          <div>
            <motion.p
              className="text-ink/70 font-normal leading-relaxed text-base lg:text-lg max-w-lg mb-14"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              Whether you're searching for your next extraordinary home, preparing to sell, or simply exploring the market, our specialists are ready to listen and guide you.
            </motion.p>

            {/* Offices */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {offices.map((office) => (
                <motion.div
                  key={office.city}
                  variants={staggerItem}
                  className="border-t border-ink/10 pt-6"
                >
                  <h3 className="text-ink font-black text-lg mb-4">{office.city}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 text-ink/60 text-sm font-normal">
                      <MapPin size={14} className="mt-0.5 shrink-0 text-brown-mid" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-ink/60 text-sm font-normal">
                      <Phone size={14} className="shrink-0 text-brown-mid" />
                      <a href={`tel:${office.phone}`} className="hover:text-ink transition-colors">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-ink/60 text-sm font-normal">
                      <Mail size={14} className="shrink-0 text-brown-mid" />
                      <a href={`mailto:${office.email}`} className="hover:text-ink transition-colors">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-12 flex items-center gap-3 text-ink/50">
              <Clock size={16} className="text-brown-mid" />
              <span className="text-sm font-semibold">Mon–Fri 9am–6pm, Sat 10am–4pm</span>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            className="bg-blue-deep p-8 lg:p-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {submitted ? (
              <motion.div
                className="py-16 text-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-cream text-4xl font-black mb-4">Thank You.</div>
                <p className="text-cream/60 font-normal text-base">
                  A member of our team will reach out within one business day.
                </p>
              </motion.div>
            ) : (
              <>
                <h2 className="text-cream text-2xl font-black mb-8">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alexandra"
                        className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none transition-colors placeholder:text-cream/20"
                        value={formData.firstName}
                        onChange={update('firstName')}
                      />
                    </div>
                    <div>
                      <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Pemberton"
                        className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none transition-colors placeholder:text-cream/20"
                        value={formData.lastName}
                        onChange={update('lastName')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none transition-colors placeholder:text-cream/20"
                      value={formData.email}
                      onChange={update('email')}
                    />
                  </div>

                  <div>
                    <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (310) 000-0000"
                      className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none transition-colors placeholder:text-cream/20"
                      value={formData.phone}
                      onChange={update('phone')}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                        I'm Looking To
                      </label>
                      <select
                        className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none transition-colors appearance-none"
                        value={formData.interest}
                        onChange={update('interest')}
                      >
                        {['Buy', 'Sell', 'Rent', 'Invest'].map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                        Budget
                      </label>
                      <select
                        className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none transition-colors appearance-none"
                        value={formData.budget}
                        onChange={update('budget')}
                      >
                        <option value="">Select range</option>
                        <option>$5M – $10M</option>
                        <option>$10M – $20M</option>
                        <option>$20M – $50M</option>
                        <option>$50M+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-cream/40 text-xs tracking-widest uppercase font-bold block mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us what you're looking for..."
                      className="w-full bg-blue-mid border border-cream/10 focus:border-brown-soft px-4 py-3 text-cream font-semibold text-sm outline-none resize-none transition-colors placeholder:text-cream/20 font-normal"
                      value={formData.message}
                      onChange={update('message')}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brown-mid hover:bg-brown-soft text-cream text-sm tracking-widest uppercase font-black transition-colors duration-300"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
