'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '@/lib/data'

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
  ])
  const [current, setCurrent] = useState(0)

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return
    emblaApi.scrollPrev()
    setCurrent(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (!emblaApi) return
    emblaApi.scrollNext()
    // Update after transition
    setTimeout(() => {
      if (emblaApi) setCurrent(emblaApi.selectedScrollSnap())
    }, 100)
  }, [emblaApi])

  return (
    <section className="bg-cream py-24 lg:py-36 px-8 lg:px-16 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-12 h-px bg-brown-mid" />
          <span className="text-brown-mid text-xs tracking-[0.25em] uppercase font-semibold">
            Client Stories
          </span>
        </div>

        {/* Large quote mark */}
        <div
          className="text-blue-deep/10 font-black leading-none select-none mb-4"
          style={{ fontSize: 'clamp(6rem, 15vw, 16rem)', lineHeight: 0.8 }}
          aria-hidden
        >
          "
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div key={t.id} className="flex-[0_0_100%] min-w-0">
                <blockquote className="mb-10">
                  <p
                    className="text-ink font-bold leading-[1.3] tracking-tight"
                    style={{ fontSize: 'clamp(1.25rem, 3vw, 2.25rem)' }}
                  >
                    {t.quote}
                  </p>
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative shrink-0">
                    <Image
                      src={t.image}
                      alt={t.author}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <div className="text-ink text-base font-black">{t.author}</div>
                    <div className="text-brown-mid text-xs tracking-widest uppercase font-semibold mt-0.5">
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-12">
          <div className="flex gap-3">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`transition-all duration-300 rounded-full ${
                  i === current ? 'w-8 h-2 bg-blue-deep' : 'w-2 h-2 bg-ink/20'
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 border border-ink/20 hover:border-blue-deep hover:bg-blue-deep hover:text-cream text-ink flex items-center justify-center transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 border border-ink/20 hover:border-blue-deep hover:bg-blue-deep hover:text-cream text-ink flex items-center justify-center transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
