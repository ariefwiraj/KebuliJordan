import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, keywords }) {
  const siteName = 'Kebuli Jordan'
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — Nasi Kebuli Premium`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || 'Kebuli Jordan menyajikan nasi kebuli premium dengan bumbu rempah pilihan dan daging berkualitas tinggi. Pesan sekarang via WhatsApp, GoFood, atau GrabFood.'} />
      <meta name="keywords" content={keywords || 'kebuli, nasi kebuli, kebuli jordan, makanan arab, timur tengah, halal, jakarta'} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || 'Nasi kebuli premium dengan cita rasa Timur Tengah autentik.'} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="id_ID" />
      <meta name="robots" content="index, follow" />
    </Helmet>
  )
}
