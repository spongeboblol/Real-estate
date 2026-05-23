import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import MarqueeStrip from '@/components/sections/MarqueeStrip'
import FeaturedProperties from '@/components/sections/FeaturedProperties'
import AboutSection from '@/components/sections/AboutSection'
import Services from '@/components/sections/Services'
import Testimonials from '@/components/sections/Testimonials'
import Newsletter from '@/components/sections/Newsletter'

export const metadata: Metadata = {
  title: 'Luxury Realty — Exceptional Residences',
}

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <FeaturedProperties />
      <AboutSection />
      <Services />
      <Testimonials />
      <Newsletter />
    </>
  )
}
