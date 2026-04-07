import { Link } from 'react-router-dom'
import { FaInstagram, FaTiktok, FaFacebookF, FaWhatsapp } from 'react-icons/fa'
import config from '../data/config'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer" className="bg-accent text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-heading font-bold mb-3">
              Kebuli Jordan
            </h3>
            <p className="text-white/90 text-sm leading-relaxed mb-4">
              {config.brand.tagline}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-accent transition-all duration-200"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={config.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-accent transition-all duration-200"
                aria-label="TikTok"
              >
                <FaTiktok />
              </a>
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-accent transition-all duration-200"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href={`https://wa.me/${config.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all duration-200"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/70 mb-4">
              Navigasi
            </h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Menu' },
                { to: '/cabang', label: 'Cabang' },
                { to: '/about', label: 'Tentang Kami' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Order */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/70 mb-4">
              Pesan Via
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={config.orderLinks.gofood}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
                >
                  GoFood
                </a>
              </li>
              <li>
                <a
                  href={config.orderLinks.grabfood}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
                >
                  GrabFood
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${config.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Jam Operasional */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/70 mb-4">
              Jam Buka
            </h4>
            <ul className="space-y-2 text-sm text-white/90">
              <li className="flex justify-between">
                <span className="text-white/80">Senin - Jumat</span>
                <span className="font-medium">10:00 - 21:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/80">Sabtu</span>
                <span className="font-medium">10:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/80">Minggu</span>
                <span className="font-medium">11:00 - 21:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/80 text-sm">
            &copy; {currentYear} Kebuli Jordan. All rights reserved.
          </p>
          <p className="text-white/60 text-xs">
            Made with <span className="text-white">❤️</span> in Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}
