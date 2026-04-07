import { motion } from 'framer-motion'
import config from '../data/config'

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export default function MenuCard({ item, index }) {
  const waUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
    `Halo Kebuli Jordan! Saya ingin pesan ${item.nama} (${formatPrice(item.harga)})`
  )}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-10" />
        <img
          src={item.image}
          alt={item.nama}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x300/F7F7F7/D42027?text=${encodeURIComponent(item.nama)}`
          }}
        />
        {item.popular && (
          <span className="absolute top-3 left-3 z-20 bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
            ⭐ Favorit
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading font-semibold text-primary text-lg leading-tight">
            {item.nama}
          </h3>
          <span className="text-accent font-bold text-lg whitespace-nowrap">
            {formatPrice(item.harga)}
          </span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">
          {item.deskripsi}
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full py-2.5 bg-accent text-white text-sm font-medium rounded-xl hover:bg-accent-dark transition-colors duration-200"
        >
          Pesan Sekarang
        </a>
      </div>
    </motion.div>
  )
}
