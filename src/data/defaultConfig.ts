import type {BioLinkConfig, ServiceCategory, ThemeAccent} from '../types/biolink';

export const HERO_IMAGE = '/src/assets/images/hero_living_room_1798539840092.jpg';
export const AVATAR_IMAGE = '/assets/aistudio/Gemini_Generated_Image_430560fdc105ce49_9196c637.jpeg';
export const HOME_DEEP_IMAGE = '/src/assets/images/service_home_deep_1798539843815.jpg';
export const IRONING_IMAGE = '/src/assets/images/service_ironing_clean_1798543024092.jpg';
export const COMBO_IMAGE = '/src/assets/images/service_combo_clean_1798543024443.jpg';

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  semua: 'Semua',
  bersih: 'Bersih-Bersih',
  setrika: 'Setrika',
  paket: 'Paket Hemat',
};

export const THEME_PRESETS: Array<{
  id: ThemeAccent;
  name: string;
  swatch: string;
}> = [
  {id: 'teal', name: 'Eucalyptus Teal', swatch: '#0f766e'},
  {id: 'ocean', name: 'Biru Bersih', swatch: '#1d4ed8'},
  {id: 'forest', name: 'Hijau Daun', swatch: '#166534'},
];

export const DEFAULT_CONFIG: BioLinkConfig = {
  brandName: 'Dyan Home Care',
  tagline: 'Jasa bersih-bersih dan setrika panggilan Cibinong Sekitarnya',
  description:
    'Layanan general cleaning rumah dan setrika panggilan langsung ke lokasi Anda. Pengerjaan teliti, rapi, dan wangi. Cocok untuk harian, akhir pekan, maupun langganan rutin.',
  locationLabel: 'Cibinong & Sekitarnya (Bogor)',
  operatingHours: 'Buka setiap hari 08.00–22.00 WIB',
  avatarUrl: AVATAR_IMAGE,
  heroImageUrl: HERO_IMAGE,
  heroHeadline: 'Rumah bersih, cucian rapi dan wangi tanpa ribet.',
  heroSubheadline:
    'Panggilan harian, akhir pekan, maupun langganan rutin untuk area Cibinong dan sekitarnya dengan tarif jelas sejak awal.',
  promoEnabled: true,
  promoTitle: 'Gratis konsultasi jadwal, pekerjaan & tarif lewat WhatsApp',
  promoDetail:
    'Ceritakan kebutuhan bersih-bersih atau setrika Anda untuk cek slot jadwal, rincian pekerjaan, dan estimasi tarif sebelum kami berangkat.',
  whatsappNumber: '6289614267233',
  whatsappGreeting:
    'Halo Dyan Home Care, saya mau tanya jadwal dan booking jasa bersih-bersih / setrika panggilan.',
  instagramHandle: '@dyanhomecare.id',
  instagramUrl: 'https://www.instagram.com/dyanhomecare.id/',
  facebookLabel: 'Dian Mustofa',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597995156401',
  mapsLabel: 'Titik Awal Cibinong & Sekitarnya',
  mapsUrl: 'https://maps.app.goo.gl/Uir9KK1UnuwDagix5',
  email: 'dmcleanbogor@gmail.com',
  accent: 'teal',
  serviceAreas: [
    'Cibinong',
    'Pakansari',
    'Bojonggede',
    'Citeureup',
    'Sukaraja',
    'Sentul',
    'Cilodong',
    'Depok',
    'Tanah Sereal',
    'Bogor Utara',
    'Bogor Tengah',
    'Bogor Timur',
    'Bogor Barat',
    'Bogor Selatan',
  ],
  services: [
    {
      id: 'bersih-reguler',
      name: 'Bersih-Bersih Reguler',
      category: 'bersih',
      description:
        'Sapu, pel, lap debu furnitur, rapikan ruangan, bersihkan dapur ringan, dan kamar mandi sesuai kebutuhan rumah Anda.',
      price: 30000,
      unit: 'jam',
      duration: '1 jam',
      image: HOME_DEEP_IMAGE,
      active: true,
      featured: true,
    },
    {
      id: 'jasa-setrika',
      name: 'Jasa Setrika Panggilan',
      category: 'setrika',
      description:
        'Setrika pakaian harian, seragam, hingga sprei langsung di rumah Anda. Hasil rapi, terlipat bersih, dan siap masuk lemari.',
      price: 30000,
      unit: 'jam',
      duration: '1 jam',
      image: IRONING_IMAGE,
      active: true,
      featured: true,
    },
    {
      id: 'paket-kombo',
      name: 'Paket Hemat 3 Jam (Bersih / Setrika)',
      category: 'paket',
      description:
        'Cocok untuk bersih-bersih rumah, setrika pakaian, atau gabungan keduanya dalam satu kali kunjungan yang lebih hemat.',
      price: 80000,
      unit: 'paket (hemat Rp10.000)',
      duration: '3 jam',
      image: COMBO_IMAGE,
      active: true,
      featured: true,
    },
    {
      id: 'paket-hemat-4jam',
      name: 'Paket Hemat 4 Jam (Bersih / Setrika / Campur)',
      category: 'paket',
      description:
        'Durasi lebih lega untuk rumah yang butuh pengerjaan menyeluruh, tumpukan setrika banyak, atau kombinasi keduanya sesuai prioritas.',
      price: 105000,
      unit: 'paket (hemat Rp15.000)',
      duration: '4 jam',
      active: true,
    },
  ],
  gallery: [
    {
      id: 'gal-rumah',
      title: 'General Cleaning Rumah',
      caption: 'Area dapur, meja makan, dan lantai dibersihkan teliti hingga kembali segar.',
      image: HOME_DEEP_IMAGE,
    },
    {
      id: 'gal-setrika',
      title: 'Setrika & Lipat Rapi',
      caption: 'Pakaian disetrika rapi, dilipat seragam, dan siap langsung ditata ke dalam lemari.',
      image: IRONING_IMAGE,
    },
    {
      id: 'gal-kombo',
      title: 'Paket Hemat 3 Jam',
      caption: 'Kamar tidur rapi, lantai bersih, dan cucian sudah selesai disetrika dalam sekali jalan.',
      image: COMBO_IMAGE,
    },
  ],
  faqs: [
    {
      id: 'faq-durasi',
      question: 'Bagaimana pilihan durasi pemesanan?',
      answer:
        'Untuk Bersih-Bersih Reguler dan Jasa Setrika Panggilan bisa dipesan mulai dari 1 jam (Rp30.000). Jika butuh waktu lebih panjang, Anda bisa pilih Paket Hemat 3 jam atau Paket Hemat 4 jam agar lebih hemat.',
    },
    {
      id: 'faq-transport',
      question: 'Bagaimana perhitungan ongkos transport?',
      answer:
        'Ongkos transport dihitung Rp1.000/km dari titik awal Cibinong dengan maksimal Rp25.000. Jarak dan total akhir akan kami informasikan secara transparan lewat WhatsApp sebelum kami berangkat ke lokasi Anda.',
    },
    {
      id: 'faq-alat',
      question: 'Apa saja yang perlu disiapkan di rumah?',
      answer:
        'Cukup siapkan akses listrik, air, serta peralatan dasar rumah seperti sapu, pel, ember, atau setrika yang biasa dipakai di rumah. Jika ada kebutuhan cairan atau perlengkapan tertentu, bisa didiskusikan saat chat WA.',
    },
    {
      id: 'faq-campur',
      question: 'Boleh tidak kalau Paket 4 Jam dibagi untuk bersih-bersih dan setrika?',
      answer:
        'Boleh sekali. Pada Paket Hemat 3 Jam maupun Paket Hemat 4 Jam, Anda bebas menentukan porsi waktu dan prioritas pekerjaan sesuai kondisi rumah hari itu.',
    },
    {
      id: 'faq-bayar',
      question: 'Bagaimana sistem pembayaran dan penjadwalannya?',
      answer:
        'Pembayaran dilakukan setelah pekerjaan selesai melalui tunai atau transfer. Slot tersedia setiap hari pukul 08.00–22.00 WIB, baik untuk panggilan sekali datang maupun langganan rutin.',
    },
  ],
};

export const STANDARDS = [
  {
    number: '01',
    title: 'Tarif jelas sejak awal',
    detail: 'Rincian layanan, durasi, dan ongkos transport Rp1.000/km (maks. Rp25.000) disepakati dulu via WhatsApp.',
  },
  {
    number: '02',
    title: 'Pengerjaan teliti & rapi',
    detail: 'Fokus pada detail kebersihan ruangan dan kerapian lipatan setrika sesuai prioritas Anda.',
  },
  {
    number: '03',
    title: 'Jadwal fleksibel',
    detail: 'Melayani harian, akhir pekan, hingga langganan rutin pukul 08.00–22.00 WIB.',
  },
  {
    number: '04',
    title: 'Bayar setelah selesai',
    detail: 'Anda cek hasilnya terlebih dahulu, lalu bayar di tempat via tunai atau transfer.',
  },
];

export const ORDER_STEPS = [
  {
    number: '01',
    title: 'Pilih layanan atau paket',
    detail: 'Tentukan jasa per jam atau paket hemat lewat daftar harga dan estimator cepat.',
  },
  {
    number: '02',
    title: 'Konfirmasi jadwal via WA',
    detail: 'Ceritakan detail pekerjaan, patokan alamat, dan cek ongkos transport dari Cibinong.',
  },
  {
    number: '03',
    title: 'Datang & kerjakan rapi',
    detail: 'Pengerjaan dilakukan sesuai jadwal dan pembayaran dilakukan setelah selesai.',
  },
];
