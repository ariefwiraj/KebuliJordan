// ===== MENU DATA =====
// Ganti data di bawah dengan menu asli
// Harga dalam Rupiah (number)

const menuData = [
  // === NASI KEBULI ===
  {
    id: 1,
    nama: 'Nasi Kebuli Kambing',
    deskripsi: 'Nasi kebuli premium dengan daging kambing empuk pilihan, dimasak dengan rempah khas Timur Tengah.',
    harga: 45000,
    kategori: 'Nasi Kebuli',
    image: '/images/menu/kebuli-kambing.jpg',
    popular: true,
  },
  {
    id: 2,
    nama: 'Nasi Kebuli Ayam',
    deskripsi: 'Nasi kebuli dengan ayam bakar berbumbu rempah, disajikan dengan acar dan sambal.',
    harga: 35000,
    kategori: 'Nasi Kebuli',
    image: '/images/menu/kebuli-ayam.jpg',
    popular: true,
  },
  {
    id: 3,
    nama: 'Nasi Kebuli Sapi',
    deskripsi: 'Nasi kebuli dengan daging sapi yang dimasak hingga lembut, kaya bumbu dan aroma rempah.',
    harga: 42000,
    kategori: 'Nasi Kebuli',
    image: '/images/menu/kebuli-sapi.jpg',
    popular: false,
  },
  {
    id: 4,
    nama: 'Nasi Kebuli Iga',
    deskripsi: 'Nasi kebuli spesial dengan iga sapi yang dimasak slow-cook hingga empuk. Signature dish kami.',
    harga: 55000,
    kategori: 'Nasi Kebuli',
    image: '/images/menu/kebuli-iga.jpg',
    popular: true,
  },

  // === LAUK ===
  {
    id: 5,
    nama: 'Kambing Bakar',
    deskripsi: 'Potongan daging kambing pilihan, dibakar dengan bumbu rempah khas Middle Eastern.',
    harga: 30000,
    kategori: 'Lauk',
    image: '/images/menu/kambing-bakar.jpg',
    popular: false,
  },
  {
    id: 6,
    nama: 'Ayam Crispy Rempah',
    deskripsi: 'Ayam goreng crispy dengan balutan bumbu rempah oriental yang gurih dan renyah.',
    harga: 22000,
    kategori: 'Lauk',
    image: '/images/menu/ayam-crispy.jpg',
    popular: false,
  },
  {
    id: 7,
    nama: 'Kebab Daging Sapi',
    deskripsi: 'Kebab daging sapi cincang premium dengan bumbu khas, disajikan dengan saus yogurt.',
    harga: 25000,
    kategori: 'Lauk',
    image: '/images/menu/kebab-sapi.jpg',
    popular: true,
  },

  // === PAKET ===
  {
    id: 8,
    nama: 'Paket Hemat Ayam',
    deskripsi: 'Nasi kebuli ayam + es teh manis. Cocok untuk makan siang yang mengenyangkan.',
    harga: 40000,
    kategori: 'Paket',
    image: '/images/menu/paket-ayam.jpg',
    popular: false,
  },
  {
    id: 9,
    nama: 'Paket Sultan Kambing',
    deskripsi: 'Nasi kebuli kambing + kurma + es teh. Paket premium untuk pengalaman makan istimewa.',
    harga: 55000,
    kategori: 'Paket',
    image: '/images/menu/paket-sultan.jpg',
    popular: true,
  },

  // === MINUMAN ===
  {
    id: 10,
    nama: 'Teh Tarik',
    deskripsi: 'Teh tarik khas dengan busa lembut dan rasa manis yang pas.',
    harga: 12000,
    kategori: 'Minuman',
    image: '/images/menu/teh-tarik.jpg',
    popular: false,
  },
  {
    id: 11,
    nama: 'Lassi Yogurt',
    deskripsi: 'Minuman yogurt segar khas India-Pakistan, cocok menemani kebuli yang kaya rempah.',
    harga: 15000,
    kategori: 'Minuman',
    image: '/images/menu/lassi.jpg',
    popular: false,
  },
  {
    id: 12,
    nama: 'Kopi Arab',
    deskripsi: 'Kopi ala Arab dengan rempah cardamom, diseduh tradisional. Bold dan aromatic.',
    harga: 18000,
    kategori: 'Minuman',
    image: '/images/menu/kopi-arab.jpg',
    popular: false,
  },
]

export const categories = ['Semua', 'Nasi Kebuli', 'Lauk', 'Paket', 'Minuman']

export default menuData
