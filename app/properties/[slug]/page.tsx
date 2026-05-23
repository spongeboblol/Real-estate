import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { properties } from '@/lib/data'
import { formatPrice } from '@/lib/utils'
import PropertyGallery from '@/components/property/PropertyGallery'
import PropertyDetailClient from './PropertyDetailClient'
import { Bed, Bath, Maximize2, Calendar, Car, MapPin, Phone, Mail, ArrowLeft, Check } from 'lucide-react'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const property = properties.find((p) => p.slug === slug)
  if (!property) return {}
  return {
    title: `${property.title} — ${formatPrice(property.price)}`,
    description: property.description.slice(0, 160),
  }
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params
  const property = properties.find((p) => p.slug === slug)
  if (!property) notFound()

  return (
    <div className="bg-cream min-h-screen">
      {/* Back nav */}
      <div className="pt-28 pb-0 px-8 lg:px-16">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-ink/50 hover:text-ink text-sm font-bold tracking-widest uppercase transition-colors"
        >
          <ArrowLeft size={16} />
          All Properties
        </Link>
      </div>

      {/* Main layout */}
      <div className="px-8 lg:px-16 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-start">
          {/* Left: Gallery + Details */}
          <div>
            {/* Gallery */}
            <PropertyGallery images={property.images} title={property.title} />

            {/* Title + Price (mobile) */}
            <div className="lg:hidden mt-8 pb-8 border-b border-ink/10">
              <span className="text-xs tracking-widest uppercase font-bold text-brown-mid">
                {property.type} · {property.city}, {property.state}
              </span>
              <h1 className="text-ink text-3xl font-black mt-2 mb-3">{property.title}</h1>
              <div className="text-blue-deep text-3xl font-black">{formatPrice(property.price)}</div>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 py-8 border-y border-ink/10">
              {[
                { icon: Bed, label: 'Bedrooms', value: property.beds },
                { icon: Bath, label: 'Bathrooms', value: property.baths },
                { icon: Maximize2, label: 'Square Feet', value: property.sqft.toLocaleString() },
                { icon: Car, label: 'Parking', value: `${property.parking} Cars` },
                { icon: Calendar, label: 'Year Built', value: property.yearBuilt },
                { icon: MapPin, label: 'Location', value: `${property.city}, ${property.state}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-ink/40">
                    <Icon size={14} />
                    <span className="text-xs tracking-widest uppercase font-bold">{label}</span>
                  </div>
                  <div className="text-ink font-black text-lg">{value}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mt-10">
              <h2 className="text-ink text-2xl font-black mb-4">About This Property</h2>
              <p className="text-ink/70 font-normal leading-relaxed text-base">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div className="mt-10">
              <h2 className="text-ink text-2xl font-black mb-6">Key Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-deep flex items-center justify-center shrink-0">
                      <Check size={11} className="text-cream" />
                    </div>
                    <span className="text-ink/80 text-sm font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky sidebar */}
          <PropertyDetailClient property={property} />
        </div>
      </div>
    </div>
  )
}
