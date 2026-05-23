'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface PropertyGalleryProps {
  images: string[]
  title: string
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const openLightbox = (i: number) => {
    setActiveIndex(i)
    setLightboxOpen(true)
  }

  const prev = () => setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <>
      {/* Gallery grid */}
      <div className="grid grid-cols-2 gap-2">
        {/* Main image */}
        <div
          className="col-span-2 relative aspect-[16/9] overflow-hidden cursor-pointer group"
          onClick={() => openLightbox(0)}
        >
          <Image
            src={images[0]}
            alt={`${title} - Main view`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-blue-deep/0 group-hover:bg-blue-deep/10 transition-colors duration-500" />
        </div>

        {/* Secondary images */}
        {images.slice(1, 3).map((img, i) => (
          <div
            key={i}
            className="relative aspect-[4/3] overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(i + 1)}
          >
            <Image
              src={img}
              alt={`${title} - View ${i + 2}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            {/* "Show all" on last visible */}
            {i === 1 && images.length > 3 && (
              <div className="absolute inset-0 bg-blue-deep/50 flex items-center justify-center">
                <span className="text-cream font-bold text-sm tracking-widest uppercase">
                  +{images.length - 3} Photos
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-ink/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 border border-cream/30 flex items-center justify-center text-cream hover:bg-cream/10 transition-colors"
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 text-cream/60 text-sm font-semibold">
              {activeIndex + 1} / {images.length}
            </div>

            {/* Image */}
            <div className="relative w-full max-w-5xl mx-8 aspect-[16/9]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                >
                  <Image
                    src={images[activeIndex]}
                    alt={`${title} - Photo ${activeIndex + 1}`}
                    fill
                    className="object-contain"
                    sizes="90vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Nav buttons */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-cream/30 flex items-center justify-center text-cream hover:bg-cream/10 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-cream/30 flex items-center justify-center text-cream hover:bg-cream/10 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
