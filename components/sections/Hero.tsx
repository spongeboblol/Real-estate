'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const words = ['Where', 'Architecture', 'Meets', 'Legacy']

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden bg-blue-deep"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imageY }}>
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=85"
          alt="Luxury property exterior"
          fill
          priority
          className="object-cover scale-110"
          sizes="100vw"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-deep/90 via-blue-deep/50 to-blue-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-deep/80 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col justify-center px-8 lg:px-16"
        style={{ y: textY, opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-3 mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="w-12 h-px bg-brown-soft" />
          <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
            Exceptional Residences
          </span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-4">
          <div
            className="text-cream font-black leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 10rem)' }}
          >
            {words.slice(0, 2).map((word, i) => (
              <motion.span
                key={word}
                className="inline-block mr-[0.2em]"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + i * 0.1,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div
            className="font-black leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 10rem)' }}
          >
            {words.slice(2).map((word, i) => (
              <motion.span
                key={word}
                className={`inline-block mr-[0.2em] ${i === 1 ? 'text-brown-soft' : 'text-cream'}`}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7 + i * 0.1,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Subtext */}
        <motion.p
          className="text-cream/70 text-base lg:text-lg font-normal max-w-md mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
        >
          The world's most extraordinary properties, curated for those who demand nothing less than exceptional.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex items-center gap-5 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.15 }}
        >
          <Link
            href="/properties"
            className="px-8 py-4 bg-brown-mid hover:bg-brown-soft text-cream text-sm tracking-widest uppercase font-bold transition-all duration-300"
          >
            View Properties
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 border border-cream/40 hover:border-cream text-cream text-sm tracking-widest uppercase font-bold transition-all duration-300"
          >
            Contact Us
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex items-center gap-12 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.3 }}
        >
          {[
            { value: '$2.4B+', label: 'Sold' },
            { value: '340+', label: 'Properties' },
            { value: '18+', label: 'Years' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-cream text-2xl font-black">{stat.value}</div>
              <div className="text-cream/50 text-xs tracking-[0.2em] uppercase font-semibold mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 right-8 lg:right-16 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span className="text-cream/50 text-xs tracking-[0.2em] uppercase font-semibold rotate-90 origin-center mb-4">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} className="text-cream/50" />
        </motion.div>
      </motion.div>

      {/* Property count badge */}
      <motion.div
        className="absolute bottom-8 left-8 lg:left-16 z-10 flex items-center gap-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <div className="w-8 h-8 rounded-full overflow-hidden relative">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=100&q=80"
            alt="Property"
            fill
            className="object-cover"
          />
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden relative -ml-4">
          <Image
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=100&q=80"
            alt="Property"
            fill
            className="object-cover"
          />
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden relative -ml-4">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=100&q=80"
            alt="Property"
            fill
            className="object-cover"
          />
        </div>
        <span className="text-cream/70 text-xs font-semibold ml-2">340+ Active Listings</span>
      </motion.div>
    </section>
  )
}
