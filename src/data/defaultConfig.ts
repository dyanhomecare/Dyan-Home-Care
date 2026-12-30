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

export const STAMP_CHECK_MESSAGE =
  'Halo, saya mau cek sisa stempel member atas nama [Nama].';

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
    'Tarif Rp35.000/jam (minimal order 2 jam / Rp70.000). Sudah termasuk cairan pembersih lengkap dan alat kecil.',
  promoEnabled: true,
  promoTitle: 'Minimal order 2 jam (Rp70.000) · Gratis konsultasi WA',
  promoDetail:
    'Sudah termasuk cairan pembersih lengkap (lantai, kaca, toilet, karbol) dan alat kecil. Customer cukup menyiapkan sapu dan pel saja.',
  whatsappNumber: '6289614267233',
  whatsappGreeting:
    'Halo Dyan Home Care, saya mau tanya jadwal dan booking jasa bersih-bersih / setrika panggilan.',
  bookingFormUrl: 'https://forms.gle/Ba6mbmr2XsBKkodw5',
  memberEnabled: true,
  memberTitle: 'Program Member (Kartu Stempel)',
  memberDescription:
    'Setiap order minimal 2 jam dapat 1 stempel. Kumpulkan 5 stempel untuk klaim GRATIS 1 JAM di orderan ke-6 (berlaku untuk minimal order 2 jam, jadi cukup bayar Rp35.000).',
  memberTerms:
    'Masa berlaku stempel 90 hari sejak order pertama, berlaku untuk 1 alamat rumah/kos.',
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
        'Sudah termasuk cairan pembersih lengkap (lantai, kaca, toilet, karbol) serta alat kecil (lap microfiber, spons, sikat, wiper kaca). Customer cukup menyiapkan sapu dan pel saja.',
      price: 35000,
      unit: 'jam (min. 2 jam)',
      duration: '1 jam',
      minQty: 2,
      image: HOME_DEEP_IMAGE,
      active: true,
      featured: true,
    },
    {
      id: 'jasa-setrika',
      name: 'Jasa Setrika Panggilan',
      category: 'setrika',
      description:
        'Setrika pakaian harian, seragam, hingga sprei langsung di rumah Anda. Minimal order 2 jam (Rp70.000). Hasil rapi, terlipat bersih, dan siap masuk lemari.',
      price: 35000,
      unit: 'jam (min. 2 jam)',
      duration: '1 jam',
      minQty: 2,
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
      unit: 'paket',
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
      unit: 'paket',
      duration: '4 jam',
      active: true,
    },
  ],
  gallery: [
    {
      id: 'gal-rumah',
      title: 'General Cleaning Rumah',
      caption: 'Area dapur, meja makan, dan lantai dibersihkan teliti dengan cairan pembersih lengkap.',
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
      question: 'Berapa tarif dan minimal order layanan?',
      answer:
        'Tarif utama Rp35.000/jam dengan minimal order 2 jam (Rp70.000). Setiap order minimal 2 jam juga otomatis mendapat 1 stempel member.',
    },
    {
      id: 'faq-alat',
      question: 'Apa saja yang perlu disiapkan di rumah?',
      answer:
        'Sudah termasuk cairan pembersih lengkap (lantai, kaca, toilet, karbol) serta alat kecil (lap microfiber, spons, sikat, wiper kaca). Customer cukup menyiapkan sapu dan pel saja (serta setrika untuk layanan setrika).',
    },
    {
      id: 'faq-stempel',
      question: 'Bagaimana cara kerja Kartu Stempel Member?',
      answer:
        'Setiap order minimal 2 jam dapat 1 stempel. Kumpulkan 5 stempel untuk klaim GRATIS 1 JAM di orderan ke-6 (berlaku untuk minimal order 2 jam, jadi cukup bayar Rp35.000). Masa berlaku stempel 90 hari sejak order pertama dan berlaku untuk 1 alamat rumah/kos.',
    },
    {
      id: 'faq-transport',
      question: 'Bagaimana perhitungan ongkos transport?',
      answer:
        'Ongkos transport dihitung Rp1.000/km dari titik awal Cibinong dengan maksimal Rp25.000. Jarak dan total akhir akan kami informasikan secara transparan lewat WhatsApp sebelum kami berangkat ke lokasi Anda.',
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
    title: 'Alat kecil & cairan lengkap',
    detail: 'Cairan lantai, kaca, toilet, karbol, lap microfiber, spons, sikat, dan wiper kaca sudah kami bawa.',
  },
  {
    number: '02',
    title: 'Tarif jelas sejak awal',
    detail: 'Rp35.000/jam (min. order 2 jam / Rp70.000) dengan ongkos transport Rp1.000/km, maks. Rp25.000.',
  },
  {
    number: '03',
    title: 'Bonus Kartu Stempel Member',
    detail: 'Kumpulkan 5 stempel untuk klaim gratis 1 jam pada orderan ke-6 (berlaku 90 hari, 1 alamat).',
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
    title: 'Isi booking atau chat admin',
    detail: 'Klik Booking Order / Langganan, atau hitung estimasi dulu sebelum chat WA.',
  },
  {
    number: '02',
    title: 'Konfirmasi jadwal & transport',
    detail: 'Cek slot waktu, detail pekerjaan, serta ongkos transport Rp1.000/km dari Cibinong.',
  },
  {
    number: '03',
    title: 'Pengerjaan rapi + dapat stempel',
    detail: 'Bayar setelah selesai dan dapatkan 1 stempel member untuk setiap order minimal 2 jam.',
  },
];
