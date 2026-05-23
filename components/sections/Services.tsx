'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home, TrendingUp, Key, BarChart3, ArrowRight } from 'lucide-react'
import { services } from '@/lib/data'
import { cn } from '@/lib/utils'

const iconMap = { Home, TrendingUp, Key, BarChart3 }

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="bg-cream py-24 lg:py-36 px-8 lg:px-16">
      {/* Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-px bg-brown-mid" />
          <span className="text-brown-mid text-xs tracking-[0.25em] uppercase font-semibold">
            What We Do
          </span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2
            className="text-ink font-black leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)' }}
          >
            Our <span className="text-blue-soft">Services</span>
          </h2>
          <p className="text-ink/60 font-normal text-sm max-w-xs leading-relaxed">
            Every service is delivered with the same commitment to excellence that defines everything we do.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap]
          const isActive = activeIndex === i

          return (
            <motion.div
              key={service.id}
              className={cn(
                'relative p-8 lg:p-10 cursor-pointer transition-colors duration-500 group',
                isActive ? 'bg-blue-deep' : 'bg-cream hover:bg-blue-deep'
              )}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Number */}
              <div
                className={cn(
                  'text-xs tracking-widest font-bold mb-8 transition-colors duration-500',
                  isActive ? 'text-brown-soft/60' : 'text-ink/20 group-hover:text-brown-soft/60'
                )}
              >
                0{i + 1}
              </div>

              {/* Icon */}
              <div
                className={cn(
                  'w-12 h-12 flex items-center justify-center mb-6 transition-colors duration-500',
                  isActive
                    ? 'bg-brown-mid text-cream'
                    : 'bg-ink/5 text-blue-deep group-hover:bg-brown-mid group-hover:text-cream'
                )}
              >
                <Icon size={22} />
              </div>

              {/* Label */}
              <h3
                className={cn(
                  'text-2xl font-black mb-4 transition-colors duration-500',
                  isActive ? 'text-cream' : 'text-ink group-hover:text-cream'
                )}
              >
                {service.label}
              </h3>

              {/* Description */}
              <p
                className={cn(
                  'text-sm font-normal leading-relaxed transition-colors duration-500',
                  isActive ? 'text-cream/70' : 'text-ink/60 group-hover:text-cream/70'
                )}
              >
                {service.description}
              </p>

              {/* Arrow */}
              <div
                className={cn(
                  'flex items-center gap-2 mt-8 text-xs tracking-widest uppercase font-bold transition-colors duration-500',
                  isActive ? 'text-brown-soft' : 'text-ink/30 group-hover:text-brown-soft'
                )}
              >
                Learn more
                <ArrowRight size={14} />
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
