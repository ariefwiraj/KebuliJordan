import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaExternalLinkAlt } from 'react-icons/fa'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import branchData from '../data/branches'

export default function CabangPage() {
  return (
    <>
      <SEO
        title="Cabang"
        description="Temukan lokasi cabang Kebuli Jordan terdekat. Tersedia di beberapa lokasi strategis di Jakarta dan sekitarnya."
        keywords="lokasi kebuli jordan, cabang kebuli jordan, alamat kebuli jordan"
      />

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="page-header section-padding pt-32 pb-16">
          <AnimatedSection>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Lokasi Kami
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mt-3 mb-4">
              Cabang <span className="text-accent">Kebuli Jordan</span>
            </h1>
            <div className="red-divider mt-4 mb-5" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Kunjungi cabang terdekat kami atau pesan langsung untuk diantar ke lokasimu.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Branches */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="section-padding space-y-10">
          {branchData.map((branch, i) => (
            <AnimatedSection key={branch.id} delay={i * 0.1}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Map */}
                  <div className="aspect-video lg:aspect-auto lg:min-h-[320px] bg-gray-50">
                    <iframe
                      src={branch.mapsEmbed}
                      width="100%"
                      height="100%"
                      style={{ border: 0, minHeight: '280px' }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Map ${branch.nama}`}
                    />
                  </div>

                  {/* Info */}
                  <div className="p-6 sm:p-8 flex flex-col justify-center">
                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-primary mb-5">
                      {branch.nama}
                    </h2>

                    <div className="space-y-4">
                      {/* Address */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FaMapMarkerAlt className="text-accent" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-400 mb-0.5">Alamat</p>
                          <p className="text-primary text-sm">{branch.alamat}</p>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FaClock className="text-accent" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-400 mb-0.5">Jam Buka</p>
                          <div className="text-sm space-y-0.5">
                            <p className="text-primary">
                              <span className="text-gray-500">Senin-Jumat:</span> {branch.jamOperasional.seninjumat}
                            </p>
                            <p className="text-primary">
                              <span className="text-gray-500">Sabtu:</span> {branch.jamOperasional.sabtu}
                            </p>
                            <p className="text-primary">
                              <span className="text-gray-500">Minggu:</span> {branch.jamOperasional.minggu}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FaPhoneAlt className="text-accent text-sm" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-400 mb-0.5">Telepon</p>
                          <p className="text-primary text-sm">{branch.telepon}</p>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href={branch.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white text-sm font-medium rounded-xl hover:bg-accent-dark transition-colors duration-200"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      Buka di Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  )
}
