import Link from 'next/link'
import { Share2, MessageCircle, Rss, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-blue-deep text-cream">
      <div className="px-8 lg:px-16 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 lg:gap-8 mb-20">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="text-cream text-3xl font-black tracking-tight uppercase leading-none">
                Luxury
              </div>
              <div className="text-brown-soft text-xs tracking-[0.25em] uppercase font-semibold mt-1">
                Realty
              </div>
            </div>
            <p className="text-cream/60 text-sm font-normal leading-relaxed max-w-xs">
              The world's finest residential properties, presented with discretion and uncompromising expertise.
            </p>
            <div className="flex gap-5 mt-8">
              {[Share2, MessageCircle, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-cream/20 flex items-center justify-center text-cream/60 hover:text-cream hover:border-brown-soft transition-all duration-300"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase font-bold text-brown-soft mb-6">
              Navigation
            </h3>
            <ul className="space-y-4">
              {['Home', 'Properties', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-cream/60 hover:text-cream text-sm font-semibold tracking-wide transition-colors duration-300"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase font-bold text-brown-soft mb-6">
              Services
            </h3>
            <ul className="space-y-4">
              {['Buy', 'Sell', 'Rent', 'Invest', 'Advisory'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-cream/60 hover:text-cream text-sm font-semibold tracking-wide transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase font-bold text-brown-soft mb-6">
              Get In Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-cream/60 text-sm font-normal">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brown-soft" />
                <span>455 N Rodeo Dr, Suite 200<br />Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-cream/60 text-sm font-normal">
                <Phone size={16} className="shrink-0 text-brown-soft" />
                <a href="tel:+13105550100" className="hover:text-cream transition-colors">
                  +1 (310) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-3 text-cream/60 text-sm font-normal">
                <Mail size={16} className="shrink-0 text-brown-soft" />
                <a href="mailto:hello@luxuryrealty.com" className="hover:text-cream transition-colors">
                  hello@luxuryrealty.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream/40 text-xs font-normal tracking-wide">
            © {new Date().getFullYear()} Luxury Realty. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Fair Housing'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-cream/40 hover:text-cream/70 text-xs font-normal tracking-wide transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
