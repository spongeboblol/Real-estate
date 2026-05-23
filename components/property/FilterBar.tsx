'use client'

import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const types = ['All', 'For Sale', 'For Rent', 'Sold']
const cities = ['All Cities', 'Malibu', 'Aspen', 'New York', 'Hamptons', 'Beverly Hills', 'Miami Beach', 'Palm Beach', 'Greenwich', 'Seattle', 'Chicago']

interface FilterBarProps {
  onFilterChange: (filters: { type: string; city: string; minBeds: number }) => void
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const [activeType, setActiveType] = useState('All')
  const [activeCity, setActiveCity] = useState('All Cities')
  const [minBeds, setMinBeds] = useState(0)
  const [showMore, setShowMore] = useState(false)

  const handleTypeChange = (type: string) => {
    setActiveType(type)
    onFilterChange({ type, city: activeCity, minBeds })
  }

  const handleCityChange = (city: string) => {
    setActiveCity(city)
    onFilterChange({ type: activeType, city, minBeds })
  }

  const handleBedsChange = (beds: number) => {
    setMinBeds(beds)
    onFilterChange({ type: activeType, city: activeCity, minBeds: beds })
  }

  const clearFilters = () => {
    setActiveType('All')
    setActiveCity('All Cities')
    setMinBeds(0)
    onFilterChange({ type: 'All', city: 'All Cities', minBeds: 0 })
  }

  const hasFilters = activeType !== 'All' || activeCity !== 'All Cities' || minBeds > 0

  return (
    <div className="sticky top-20 z-30 bg-cream/95 backdrop-blur-sm border-b border-ink/10 shadow-sm">
      <div className="px-8 lg:px-16 py-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Type filters */}
          <div className="flex gap-2">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                className={cn(
                  'px-4 py-2 text-xs tracking-widest uppercase font-bold transition-all duration-300',
                  activeType === type
                    ? 'bg-blue-deep text-cream'
                    : 'bg-transparent border border-ink/20 text-ink hover:border-blue-deep'
                )}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="w-px h-6 bg-ink/15 mx-1" />

          {/* City select */}
          <select
            value={activeCity}
            onChange={(e) => handleCityChange(e.target.value)}
            className="px-4 py-2 text-xs tracking-widest uppercase font-bold bg-transparent border border-ink/20 text-ink hover:border-blue-deep transition-colors outline-none appearance-none cursor-pointer min-w-[140px]"
          >
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          {/* Beds filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs tracking-widest uppercase font-bold text-ink/50">Beds</span>
            <div className="flex gap-1">
              {[0, 4, 6, 8].map((beds) => (
                <button
                  key={beds}
                  onClick={() => handleBedsChange(beds)}
                  className={cn(
                    'w-8 h-8 text-xs font-bold border transition-all duration-200',
                    minBeds === beds
                      ? 'bg-blue-deep border-blue-deep text-cream'
                      : 'border-ink/20 text-ink hover:border-blue-deep'
                  )}
                >
                  {beds === 0 ? 'Any' : `${beds}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Clear */}
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-brown-mid hover:text-brown-dark font-bold tracking-widest uppercase transition-colors ml-2"
            >
              <X size={14} />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
