'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { properties } from '@/lib/data'
import PropertyCard from '@/components/property/PropertyCard'
import FilterBar from '@/components/property/FilterBar'
import { staggerContainer, staggerItem } from '@/lib/animations'

export default function PropertiesPage() {
  const [filters, setFilters] = useState({
    type: 'All',
    city: 'All Cities',
    minBeds: 0,
  })
  const [visibleCount, setVisibleCount] = useState(6)

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.type !== 'All' && p.type !== filters.type) return false
      if (filters.city !== 'All Cities' && p.city !== filters.city) return false
      if (filters.minBeds > 0 && p.beds < filters.minBeds) return false
      return true
    })
  }, [filters])

  const visible = filtered.slice(0, visibleCount)

  return (
    <>
      {/* Hero banner */}
      <div className="bg-blue-deep pt-32 pb-16 px-8 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-brown-soft" />
            <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
              {filtered.length} Properties
            </span>
          </div>
          <h1
            className="text-cream font-black leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 8vw, 9rem)' }}
          >
            Our
            <br />
            <span className="text-brown-soft">Portfolio</span>
          </h1>
        </motion.div>
      </div>

      {/* Filter bar */}
      <FilterBar onFilterChange={setFilters} />

      {/* Grid */}
      <div className="bg-cream px-8 lg:px-16 py-16">
        {filtered.length === 0 ? (
          <motion.div
            className="text-center py-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-ink/50 text-lg font-semibold">No properties match your criteria.</p>
            <button
              className="mt-4 text-brown-mid text-sm font-bold tracking-widest uppercase underline"
              onClick={() => setFilters({ type: 'All', city: 'All Cities', minBeds: 0 })}
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              key={`${filters.type}-${filters.city}-${filters.minBeds}`}
            >
              {visible.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </motion.div>

            {/* Load more */}
            {visibleCount < filtered.length && (
              <div className="flex justify-center mt-16">
                <button
                  onClick={() => setVisibleCount((c) => c + 6)}
                  className="px-10 py-4 border border-blue-deep text-blue-deep text-sm tracking-widest uppercase font-bold hover:bg-blue-deep hover:text-cream transition-all duration-300"
                >
                  Load More ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
