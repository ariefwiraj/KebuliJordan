import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MenuCard from '../components/MenuCard'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import menuData, { categories } from '../data/menu'

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('Semua')

  const filteredMenu =
    activeCategory === 'Semua'
      ? menuData
      : menuData.filter((item) => item.kategori === activeCategory)

  return (
    <>
      <SEO
        title="Menu"
        description="Lihat menu lengkap Kebuli Jordan. Nasi kebuli kambing, ayam, sapi, dan berbagai lauk premium dengan harga terjangkau."
        keywords="menu kebuli jordan, nasi kebuli, harga kebuli, menu makanan arab"
      />

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="page-header section-padding pt-32 pb-16">
          <AnimatedSection>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Menu Kami
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mt-3 mb-4">
              Pilih <span className="text-accent">Kebulimu</span>
            </h1>
            <div className="red-divider mt-4 mb-5" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Semua menu dimasak fresh setiap hari dengan bahan premium dan rempah autentik Timur Tengah.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Layout with Sidebar */}
      <section className="py-12 sm:py-16 bg-surface min-h-[60vh]">
        <div className="section-padding">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Sidebar for Desktop / Top scroll for Mobile */}
            <div className="w-full lg:w-64 flex-shrink-0">
              <div className="sticky top-24 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm z-30">
                <h3 className="font-heading font-semibold text-primary mb-4 hidden lg:block">
                  Kategori Menu
                </h3>
                {/* Categories container: horizontal scroll on mobile, vertical stack on desktop */}
                <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-5 py-2.5 rounded-full lg:rounded-xl text-sm font-medium whitespace-nowrap text-left transition-all duration-200 ${
                        activeCategory === cat
                          ? 'bg-accent text-white shadow-md shadow-accent/25'
                          : 'bg-surface lg:bg-transparent text-gray-600 hover:bg-gray-100 hover:text-primary lg:border-none border border-gray-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Menu Feed */}
            <div className="flex-1">
              {/* Category Info Text */}
              {/* Wrapped in AnimatePresence with mode='wait' to prevent duplication bug, or simply removed the key so it just updates text natively */}
              <p className="text-sm text-gray-400 mb-6">
                Menampilkan <span className="text-primary font-medium">{filteredMenu.length}</span> menu
                {activeCategory !== 'Semua' && (
                  <> dalam kategori <span className="text-accent font-medium">{activeCategory}</span></>
                )}
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {filteredMenu.map((item, i) => (
                    <MenuCard key={item.id} item={item} index={i} />
                  ))}
                </motion.div>
              </AnimatePresence>

              {filteredMenu.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 mt-6">
                  <p className="text-gray-400 text-lg">Tidak ada menu di kategori ini.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
