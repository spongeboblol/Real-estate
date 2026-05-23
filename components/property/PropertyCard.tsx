'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Bed, Bath, Maximize2, MapPin } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import type { Property } from '@/lib/data'

interface PropertyCardProps {
  property: Property
  variant?: 'default' | 'horizontal' | 'large'
  index?: number
}

export default function PropertyCard({ property, variant = 'default', index = 0 }: PropertyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative"
    >
      <Link href={`/properties/${property.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden bg-blue-mid aspect-[4/5]">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-blue-deep/0 group-hover:bg-blue-deep/30 transition-all duration-500" />

          {/* Type badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1.5 bg-brown-mid text-cream text-xs tracking-widest uppercase font-bold">
              {property.type}
            </span>
          </div>

          {/* Price on hover */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"
          >
            <div className="text-cream text-xl font-black">
              {formatPrice(property.price)}
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="pt-5 pb-2">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="text-ink text-lg font-bold leading-snug group-hover:text-blue-soft transition-colors duration-300">
              {property.title}
            </h3>
            <span className="text-ink font-black text-lg whitespace-nowrap">
              {formatPrice(property.price)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-brown-mid mb-4">
            <MapPin size={13} />
            <span className="text-xs font-semibold tracking-wide">
              {property.city}, {property.state}
            </span>
          </div>

          <div className="flex items-center gap-5 pt-4 border-t border-ink/10">
            <div className="flex items-center gap-2 text-ink/60">
              <Bed size={14} />
              <span className="text-xs font-semibold">{property.beds} Beds</span>
            </div>
            <div className="flex items-center gap-2 text-ink/60">
              <Bath size={14} />
              <span className="text-xs font-semibold">{property.baths} Baths</span>
            </div>
            <div className="flex items-center gap-2 text-ink/60">
              <Maximize2 size={14} />
              <span className="text-xs font-semibold">{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
