'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Bed, Bath, Maximize2 } from 'lucide-react'
import { properties } from '@/lib/data'
import { formatPrice } from '@/lib/utils'

const featured = properties.filter((p) => p.featured)

export default function FeaturedProperties() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const headlineX = useTransform(scrollYProgress, [0, 1], ['0%', '-3%'])

  return (
    <section ref={sectionRef} className="bg-cream py-24 lg:py-36 overflow-hidden">
      {/* Section header */}
      <div className="px-8 lg:px-16 mb-14">
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-px bg-brown-mid" />
              <span className="text-brown-mid text-xs tracking-[0.25em] uppercase font-semibold">
                Exclusive Listings
              </span>
            </div>
            <motion.div style={{ x: headlineX }}>
              <h2
                className="text-ink font-black leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 7rem)' }}
              >
                Featured
                <br />
                <span className="text-blue-soft">Properties</span>
              </h2>
            </motion.div>
          </div>
          <Link
            href="/properties"
            className="hidden lg:flex items-center gap-3 text-blue-deep font-bold text-sm tracking-widest uppercase group"
          >
            View All
            <span className="w-10 h-10 border border-blue-deep flex items-center justify-center group-hover:bg-blue-deep group-hover:text-cream transition-all duration-300">
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pl-8 lg:pl-16 pr-8 lg:pr-16 pb-4"
      >
        {featured.map((property, i) => (
          <motion.article
            key={property.id}
            className="shrink-0 w-[min(85vw,420px)] group"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
          >
            <Link href={`/properties/${property.slug}`} className="block">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-blue-mid mb-5">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="420px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-deep/70 via-transparent to-transparent" />

                {/* Overlay info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-cream text-2xl font-black mb-1">
                    {formatPrice(property.price)}
                  </div>
                  <div className="text-cream/70 text-sm font-semibold">
                    {property.city}, {property.state}
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-brown-mid text-cream text-xs tracking-widest uppercase font-bold">
                    {property.type}
                  </span>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-ink text-xl font-black mb-3 group-hover:text-blue-soft transition-colors duration-300">
                {property.title}
              </h3>
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2 text-ink/50">
                  <Bed size={14} />
                  <span className="text-xs font-semibold">{property.beds}</span>
                </div>
                <div className="flex items-center gap-2 text-ink/50">
                  <Bath size={14} />
                  <span className="text-xs font-semibold">{property.baths}</span>
                </div>
                <div className="flex items-center gap-2 text-ink/50">
                  <Maximize2 size={14} />
                  <span className="text-xs font-semibold">{property.sqft.toLocaleString()} sqft</span>
                </div>
              </div>
            </Link>
          </motion.article>
        ))}

        {/* View all card */}
        <div className="shrink-0 w-[min(85vw,420px)] flex items-center justify-center">
          <Link
            href="/properties"
            className="flex flex-col items-center gap-4 text-blue-deep hover:text-brown-mid transition-colors duration-300 group"
          >
            <div className="w-16 h-16 border-2 border-current rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <ArrowRight size={24} />
            </div>
            <span className="text-sm tracking-widest uppercase font-bold">View All Properties</span>
          </Link>
        </div>
      </div>

      {/* Mobile CTA */}
      <div className="px-8 mt-8 lg:hidden">
        <Link
          href="/properties"
          className="flex items-center justify-center gap-3 w-full py-4 border border-blue-deep text-blue-deep text-sm tracking-widest uppercase font-bold"
        >
          View All Properties
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
