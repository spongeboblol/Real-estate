'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, Mail } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import type { Property } from '@/lib/data'

interface Props {
  property: Property
}

export default function PropertyDetailClient({ property }: Props) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="lg:sticky lg:top-28">
      {/* Price + Title (desktop) */}
      <div className="hidden lg:block mb-8 pb-8 border-b border-ink/10">
        <span className="text-xs tracking-widest uppercase font-bold text-brown-mid">
          {property.type} · {property.city}, {property.state}
        </span>
        <h1 className="text-ink text-3xl font-black mt-3 mb-3 leading-tight">{property.title}</h1>
        <div className="text-blue-deep text-4xl font-black">{formatPrice(property.price)}</div>
      </div>

      {/* Agent card */}
      <div className="bg-blue-deep p-6 mb-6">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full overflow-hidden relative shrink-0">
            <Image
              src={property.agent.image}
              alt={property.agent.name}
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
          <div>
            <div className="text-cream font-black text-base">{property.agent.name}</div>
            <div className="text-brown-soft text-xs tracking-widest uppercase font-semibold mt-0.5">
              {property.agent.title}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href={`tel:${property.agent.phone}`}
            className="flex items-center gap-3 text-cream/70 hover:text-cream text-sm font-semibold transition-colors"
          >
            <Phone size={15} className="text-brown-soft" />
            {property.agent.phone}
          </a>
          <a
            href={`mailto:${property.agent.email}`}
            className="flex items-center gap-3 text-cream/70 hover:text-cream text-sm font-semibold transition-colors"
          >
            <Mail size={15} className="text-brown-soft" />
            {property.agent.email}
          </a>
        </div>
      </div>

      {/* Enquiry form */}
      <div className="border border-ink/10 p-6">
        <h3 className="text-ink text-lg font-black mb-5">Schedule a Viewing</h3>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-8 text-center"
          >
            <div className="text-blue-deep text-2xl font-black mb-2">Thank you.</div>
            <p className="text-ink/60 text-sm font-normal">
              We'll be in touch within 24 hours to arrange your private viewing.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { id: 'name', label: 'Full Name', type: 'text' },
              { id: 'email', label: 'Email Address', type: 'email' },
              { id: 'phone', label: 'Phone Number', type: 'tel' },
            ].map(({ id, label, type }) => (
              <div key={id} className="floating-label-group">
                <input
                  id={id}
                  type={type}
                  placeholder=" "
                  required
                  className="w-full border border-ink/15 focus:border-blue-deep px-4 py-3 text-ink font-semibold text-sm outline-none bg-transparent transition-colors"
                  value={formData[id as keyof typeof formData]}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, [id]: e.target.value }))
                  }
                />
                <label htmlFor={id}>{label}</label>
              </div>
            ))}

            <textarea
              placeholder="Message (optional)"
              rows={3}
              className="w-full border border-ink/15 focus:border-blue-deep px-4 py-3 text-ink font-semibold text-sm outline-none bg-transparent resize-none transition-colors font-normal"
              value={formData.message}
              onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
            />

            <button
              type="submit"
              className="w-full py-4 bg-blue-deep hover:bg-blue-mid text-cream text-sm tracking-widest uppercase font-black transition-colors duration-300"
            >
              Request a Viewing
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
