'use client'

import { motion } from 'framer-motion'
import { locations } from '@/lib/data'

const items = [...locations, ...locations]

export default function MarqueeStrip() {
  return (
    <div className="relative bg-blue-deep py-5 overflow-hidden border-y border-cream/5">
      <div className="flex">
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className="flex items-center gap-0 shrink-0"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: 'linear',
              delay: i * -14,
            }}
          >
            {items.map((location, j) => (
              <span key={`${i}-${j}`} className="flex items-center">
                <span className="text-cream/80 text-sm tracking-[0.2em] uppercase font-semibold whitespace-nowrap px-8">
                  {location}
                </span>
                <span className="text-brown-soft text-xl leading-none">·</span>
              </span>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
