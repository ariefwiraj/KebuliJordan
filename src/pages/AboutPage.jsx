import { Link } from 'react-router-dom'
import { FaArrowRight, FaLeaf, FaHeart, FaUsers, FaAward, FaHandshake, FaGlobeAsia } from 'react-icons/fa'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import config from '../data/config'

const strengths = [
  {
    icon: <FaLeaf className="text-2xl" />,
    title: 'Bahan Premium',
    desc: 'Hanya menggunakan daging segar dan rempah berkualitas tinggi yang dipilih langsung.',
  },
  {
    icon: <FaGlobeAsia className="text-2xl" />,
    title: 'Resep Autentik',
    desc: 'Resep turun-temurun dari Timur Tengah, dijaga keasliannya agar rasa tetap konsisten.',
  },
  {
    icon: <FaHeart className="text-2xl" />,
    title: 'Dimasak dengan Cinta',
    desc: 'Setiap porsi dimasak dengan perhatian penuh, dari dapur kami langsung ke meja Anda.',
  },
  {
    icon: <FaAward className="text-2xl" />,
    title: 'Halal Terjamin',
    desc: 'Seluruh proses produksi memenuhi standar halal. Makan tenang tanpa ragu.',
  },
  {
    icon: <FaUsers className="text-2xl" />,
    title: 'Dipercaya Ribuan',
    desc: 'Ribuan pelanggan setia telah merasakan kelezatan Kebuli Jordan setiap harinya.',
  },
  {
    icon: <FaHandshake className="text-2xl" />,
    title: 'Layanan Terbaik',
    desc: 'Kami berkomitmen memberikan pelayanan cepat, ramah, dan berkualitas tinggi.',
  },
]

const stats = [
  { number: '3+', label: 'Cabang' },
  { number: '10K+', label: 'Pelanggan' },
  { number: '12+', label: 'Menu' },
  { number: '4.8', label: 'Rating' },
]

export default function AboutPage() {
  return (
    <>
      <SEO
        title="Tentang Kami"
        description="Kenali lebih dekat Kebuli Jordan. Cerita di balik nasi kebuli premium dengan cita rasa Timur Tengah yang autentik."
        keywords="tentang kebuli jordan, sejarah kebuli jordan, brand kebuli"
      />

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="page-header section-padding pt-32 pb-16">
          <AnimatedSection>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Tentang Kami
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mt-3 mb-4">
              Cerita <span className="text-accent">Kebuli Jordan</span>
            </h1>
            <div className="red-divider mt-4 mb-5" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Dari dapur kecil hingga jadi brand nasi kebuli yang dicintai banyak orang.
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Brand Story */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <AnimatedSection>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/images_1.png"
                    alt="Tentang Kebuli Jordan"
                    className="w-full aspect-[4/3] object-cover"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/600x450/F7F7F7/D42027?text=Kebuli+Jordan'
                    }}
                  />
                </div>
                {/* Decorative accent */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-2xl -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/5 rounded-2xl -z-10" />
              </div>
            </AnimatedSection>

            {/* Text */}
            <AnimatedSection delay={0.2}>
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                Cerita Kami
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-primary mt-3 mb-6 leading-tight">
                Bermula dari Kecintaan pada Rempah
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-primary">Kebuli Jordan</strong> lahir dari sebuah mimpi sederhana — membawa cita rasa nasi kebuli Timur Tengah yang autentik ke meja makan keluarga Indonesia.
                </p>
                <p>
                  Dengan resep yang terinspirasi dari tradisi kuliner Arab, kami memadukan rempah-rempah pilihan khas Timur Tengah dengan daging premium berkualitas tinggi. Setiap butir nasi dimasak dengan penuh kehati-hatian hingga menyerap seluruh aroma dan kelezatan bumbu.
                </p>
                <p>
                  Kini, Kebuli Jordan telah hadir di beberapa lokasi strategis dengan komitmen yang sama: <strong className="text-accent">menyajikan kebuli terbaik dengan harga yang terjangkau</strong>. Kami percaya, makanan enak seharusnya bisa dinikmati semua orang.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats — red accent band */}
      <section className="py-16 bg-accent">
        <div className="section-padding">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="text-center p-6">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-2">
                    {stat.number}
                  </p>
                  <p className="text-white/80 text-sm font-medium">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="section-padding">
          <AnimatedSection className="text-center mb-14">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Keunggulan
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mt-3 mb-4">
              Kenapa Harus <span className="text-accent">Kebuli Jordan?</span>
            </h2>
            <div className="red-divider mt-4" />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {strengths.map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 hover:border-accent/20 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    {s.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-primary text-lg mb-2">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="section-padding text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-5">
              Sudah Lapar? <span className="text-accent">Yuk Pesan!</span>
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto mb-8">
              Lihat menu kami dan pesan sekarang. Dijamin ketagihan!
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-accent-dark transition-colors duration-300"
            >
              Lihat Menu
              <FaArrowRight />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
