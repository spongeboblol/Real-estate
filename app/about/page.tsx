'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { staggerContainer, staggerItem, fadeUp } from '@/lib/animations'

const team = [
  {
    name: 'Aaron Mitchell',
    title: 'Founder & Principal Broker',
    location: 'Beverly Hills, CA',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
    bio: 'With over 18 years shaping the ultra-luxury market, Aaron has personally brokered more than $900M in residential transactions.',
  },
  {
    name: 'Sophia Langley',
    title: 'Mountain & Resort Director',
    location: 'Aspen, CO',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
    bio: 'Sophia leads our resort property division, bringing deep expertise in Aspen, Vail, and Sun Valley markets.',
  },
  {
    name: 'James Whitmore',
    title: 'Head of Urban Residences',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
    bio: 'James oversees our Manhattan, Greenwich, and Chicago offices, with $400M+ in urban penthouse transactions.',
  },
  {
    name: 'Claire Ashford',
    title: 'Coastal Markets Specialist',
    location: 'East Hampton, NY',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80',
    bio: 'Claire commands the Hamptons and Palm Beach markets with an intimate knowledge of estate sales and beach communities.',
  },
]

const values = [
  { label: 'Discretion', description: 'Your privacy is our highest obligation. Every transaction is conducted with absolute confidentiality.' },
  { label: 'Expertise', description: 'Our advisors hold deep, local knowledge in every market we serve — no generalists, only specialists.' },
  { label: 'Access', description: 'Many of our finest properties never appear publicly. Our network opens doors that simply don\'t exist elsewhere.' },
  { label: 'Integrity', description: 'We will tell you the truth about a property, a market, and a price — always, even when it\'s difficult.' },
]

export default function AboutPage() {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <div className="relative min-h-[70vh] bg-blue-deep overflow-hidden flex items-end pb-20 px-8 lg:px-16 pt-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=80"
            alt="Luxury interior"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-deep via-blue-deep/60 to-blue-deep/20" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-px bg-brown-soft" />
            <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
              Our Story
            </span>
          </motion.div>

          <motion.h1
            className="text-cream font-black leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(3rem, 8vw, 9rem)' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Built on
            <br />
            <span className="text-brown-soft">Trust.</span>
          </motion.h1>
        </div>
      </div>

      {/* Mission */}
      <div className="px-8 lg:px-16 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p
              className="text-ink font-black leading-[1.15] tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}
            >
              "We believe that a truly exceptional home is one of the most meaningful investments a person can make — and that finding it deserves nothing short of excellence."
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80"
                  alt="Aaron Mitchell"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-ink font-black text-sm">Aaron Mitchell</div>
                <div className="text-ink/50 text-xs tracking-widest uppercase font-semibold">Founder & Principal</div>
              </div>
            </div>
          </motion.div>

          <motion.p
            className="text-ink/60 font-normal leading-relaxed text-base lg:text-lg"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Luxury Realty was founded in 2007 with a singular conviction: the ultra-luxury residential market deserved better. Better advisors. Better marketing. Better client experience. In the years since, we've built a firm defined by the depth of our expertise, the reach of our network, and the caliber of the properties we represent. Today, with offices in Beverly Hills, Aspen, New York, and the Hamptons, we are one of the most trusted names in extraordinary real estate.
          </motion.p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-blue-deep px-8 lg:px-16 py-24 lg:py-32">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-brown-soft" />
            <span className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold">
              What We Stand For
            </span>
          </div>
          <h2
            className="text-cream font-black leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)' }}
          >
            Our Values
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-cream/5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((value, i) => (
            <motion.div
              key={value.label}
              variants={staggerItem}
              className="p-10 bg-blue-deep hover:bg-blue-mid transition-colors duration-500 group"
            >
              <div className="text-xs tracking-widest font-bold text-brown-soft/50 mb-6">0{i + 1}</div>
              <h3 className="text-cream text-3xl font-black mb-4 group-hover:text-brown-soft transition-colors duration-300">
                {value.label}
              </h3>
              <p className="text-cream/60 font-normal text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Team */}
      <div className="px-8 lg:px-16 py-24 lg:py-32">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-brown-mid" />
            <span className="text-brown-mid text-xs tracking-[0.25em] uppercase font-semibold">
              The People
            </span>
          </div>
          <h2
            className="text-ink font-black leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 7rem)' }}
          >
            Our <span className="text-blue-soft">Team</span>
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={staggerItem} className="group">
              <div className="relative aspect-[3/4] overflow-hidden mb-5 bg-blue-mid">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-blue-deep/0 group-hover:bg-blue-deep/40 transition-all duration-500 flex items-end p-6">
                  <p className="text-cream text-xs font-normal leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {member.bio}
                  </p>
                </div>
              </div>
              <h3 className="text-ink text-lg font-black mb-1">{member.name}</h3>
              <div className="text-brown-mid text-xs tracking-widest uppercase font-bold mb-1">{member.title}</div>
              <div className="text-ink/40 text-xs font-semibold">{member.location}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
