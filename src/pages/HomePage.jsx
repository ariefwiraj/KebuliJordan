import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaLeaf, FaStar, FaBolt, FaWhatsapp } from 'react-icons/fa'
import AnimatedSection from '../components/AnimatedSection'
import MenuCard from '../components/MenuCard'
import SEO from '../components/SEO'
import menuData from '../data/menu'
import config from '../data/config'

const highlights = menuData.filter((item) => item.popular).slice(0, 4)

const values = [
  {
    icon: <FaLeaf className="text-3xl" />,
    title: '100% Halal',
    desc: 'Semua bahan baku halal dan berkualitas premium, diolah dengan standar kebersihan tinggi.',
  },
  {
    icon: <FaStar className="text-3xl" />,
    title: 'Rempah Autentik',
    desc: 'Bumbu rempah pilihan khas Timur Tengah yang memberikan cita rasa otentik di setiap suapan.',
  },
  {
    icon: <FaBolt className="text-3xl" />,
    title: 'Cepat & Segar',
    desc: 'Dimasak fresh setiap hari. Pesan via WhatsApp atau marketplace, langsung antar.',
  },
]

export default function HomePage() {
  return (
    <>
      <SEO
        title="Home"
        description="Kebuli Jordan — Nasi kebuli premium dengan cita rasa Timur Tengah autentik. Pesan sekarang via WhatsApp, GoFood, atau GrabFood."
      />

      {/* ===== HERO ===== */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Kebuli Jordan Hero"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
          {/* Lighter overlay to ensure text is readable but not overly dark */}
          <div className="absolute inset-0 bg-black/50" />
          {/* Gradient to transition softly to the white section below */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-accent text-sm sm:text-base font-semibold tracking-widest uppercase mb-4">
              Nasi Kebuli Premium
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6"
          >
            Cita Rasa
            <br />
            <span className="text-accent">Timur Tengah</span>
            <br />
            Autentik
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Nikmati kelezatan nasi kebuli dengan daging premium dan bumbu rempah pilihan.
            Dimasak dengan resep tradisional untuk pengalaman makan yang tak terlupakan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/menu"
              className="group px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-accent-dark transition-all duration-300 flex items-center gap-2 text-base"
            >
              Lihat Menu
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.contact.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20bd5a] shadow-lg shadow-[#25D366]/20 transition-all duration-300 flex items-center gap-2 text-base"
            >
              <FaWhatsapp className="text-xl" />
              Pesan via WA
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== HIGHLIGHT MENU ===== */}
      <section id="highlight-menu" className="py-20 sm:py-28 bg-white">
        <div className="section-padding">
          <AnimatedSection className="text-center mb-14">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Menu Unggulan
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mt-3 mb-4">
              Yang Paling <span className="text-accent">Digemari</span>
            </h2>
            <div className="red-divider mt-4 mb-5" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Pilihan menu favorit pelanggan kami. Dimasak dengan bahan premium dan rempah autentik.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent-dark transition-colors duration-300"
            >
              Lihat Semua Menu
              <FaArrowRight />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== VALUE PROPOSITION ===== */}
      <section id="values" className="py-20 sm:py-28 bg-surface">
        <div className="section-padding">
          <AnimatedSection className="text-center mb-14">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Mengapa Kami
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mt-3 mb-4">
              Beda dari yang <span className="text-accent">Lain</span>
            </h2>
            <div className="red-divider mt-4" />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="text-center p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-accent/20 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-light text-accent mb-5">
                    {val.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-primary text-xl mb-3">
                    {val.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section id="cta" className="py-20 sm:py-28 bg-white">
        <div className="section-padding">
          <AnimatedSection>
            <div className="relative bg-accent rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 text-center">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/3 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/3" />

              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-5">
                  Lapar? Pesan <span className="text-white/90">Sekarang!</span>
                </h2>
                <p className="text-white/80 max-w-xl mx-auto mb-8 text-base sm:text-lg">
                  Tersedia di GoFood, GrabFood, dan WhatsApp. Pilih cara paling nyaman untukmu.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={config.orderLinks.gofood}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-3.5 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 text-center"
                  >
                    🛵 GoFood
                  </a>
                  <a
                    href={config.orderLinks.grabfood}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-3.5 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 text-center"
                  >
                    🏍️ GrabFood
                  </a>
                  <a
                    href={`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.contact.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-3.5 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp className="text-xl text-[#25D366]" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
