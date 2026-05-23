'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <section ref={sectionRef} className="bg-blue-deep overflow-hidden py-24 lg:py-0 lg:min-h-screen flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Image */}
        <div className="relative overflow-hidden min-h-[50vh] lg:min-h-full">
          <motion.div className="absolute inset-0 scale-110" style={{ y: imageY }}>
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80"
              alt="Luxury interior"
              fill
              className="object-cover"
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-blue-deep/20" />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            className="absolute bottom-8 right-8 bg-brown-mid p-6 max-w-[200px]"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-cream text-4xl font-black leading-none">18+</div>
            <div className="text-cream/80 text-xs tracking-[0.15em] uppercase font-semibold mt-1">
              Years of Excellence
            </div>
          </motion.div>
        </div>

        {/* Text */}
        <motion.div
          className="flex flex-col justify-center px-8 lg:px-20 py-16 lg:py-24"
          style={{ y: textY }}
        >
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-px bg-brown-soft" />
            <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
              About Us
            </span>
          </motion.div>

          <div className="overflow-hidden mb-8">
            <motion.h2
              className="text-cream font-black leading-[0.9] tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 6rem)' }}
              initial={{ y: '110%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              Crafting
              <br />
              <span className="text-brown-soft">Remarkable</span>
              <br />
              Stories
            </motion.h2>
          </div>

          <motion.p
            className="text-cream/70 font-normal leading-relaxed text-base lg:text-lg max-w-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            For over eighteen years, Luxury Realty has been the trusted partner of the world's most discerning buyers, sellers, and investors. We don't simply sell properties — we curate experiences, architect legacies, and build relationships that last a lifetime.
          </motion.p>

          <motion.p
            className="text-cream/50 font-normal leading-relaxed text-sm max-w-lg mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Our team of globally connected specialists brings an unparalleled depth of market knowledge, an obsessive attention to detail, and a genuine passion for extraordinary real estate.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-4 text-brown-soft hover:text-cream font-bold text-sm tracking-widest uppercase transition-colors duration-300 group"
            >
              Our Story
              <span className="w-10 h-10 border border-brown-soft group-hover:border-cream flex items-center justify-center transition-colors duration-300">
                <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-cream/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {[
              { value: '$2.4B+', label: 'In Sales' },
              { value: '340+', label: 'Listings' },
              { value: '98%', label: 'Satisfaction' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-cream text-2xl lg:text-3xl font-black">{stat.value}</div>
                <div className="text-cream/40 text-xs tracking-[0.15em] uppercase font-semibold mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
