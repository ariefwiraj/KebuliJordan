import { FaWhatsapp } from 'react-icons/fa'
import config from '../data/config'

export default function WhatsAppButton() {
  const waUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.contact.whatsappMessage)}`

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      id="whatsapp-float"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#1ebe5d] transition-all duration-300 hover:scale-110 wa-pulse"
      aria-label="Chat via WhatsApp"
    >
      <FaWhatsapp className="text-2xl" />
    </a>
  )
}
