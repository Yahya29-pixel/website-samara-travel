export const WHATSAPP_NUMBER = '628131369767';
export const WHATSAPP_DISPLAY = '08131369767';

export interface WhatsAppContact {
  id: string;
  region: string;
  label: string;
  display: string;
  waNumber: string;
  isPrimary?: boolean;
}

export const WHATSAPP_CONTACTS: WhatsAppContact[] = [
  {
    id: 'utama',
    region: 'Nomor Utama',
    label: 'Pusat Layanan Samara Travel',
    display: '08131369767',
    waNumber: '628131369767',
    isPrimary: true,
  },
  {
    id: 'bekasi',
    region: 'Mitra Bekasi',
    label: 'Layanan Wilayah Bekasi',
    display: '082142493279',
    waNumber: '6282142493279',
  },
  {
    id: 'jakarta-1',
    region: 'Mitra Jakarta',
    label: 'Layanan Wilayah Jakarta 1',
    display: '087862958978',
    waNumber: '6287862958978',
  },
  {
    id: 'jakarta-2',
    region: 'Mitra Jakarta',
    label: 'Layanan Wilayah Jakarta 2',
    display: '085775885375',
    waNumber: '6285775885375',
  },
  {
    id: 'tangerang',
    region: 'Mitra Tangerang',
    label: 'Layanan Wilayah Tangerang',
    display: '081281819370',
    waNumber: '6281281819370',
  },
];

export const SAMARA_LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.40.00_d8c7f32e.jpeg';
export const OFFICE_ADDRESS =
  'Jl. H.Damanhuri, Blok Ringin 5, Jl. Cibubur II No.111, RT.7/RW.3, Cibubur, Kec. Ciracas, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13720';
export const NEM_TOUR_LOGO_URL = '/assets/aistudio/logo_nem_tour_5f9c2cba.jpeg';
export const SK_PPIU_PDF_URL = '/assets/aistudio/SK_IZIN_PPIU_NEM_TOUR_2025_bba10dba.pdf';

export const KETUA_SAMARA_INFO = {
  name: 'H. Abdul Kholik',
  role: 'Ketua Samara Travel',
  photoUrl: '/assets/aistudio/cff121e3-1840-4ebc-bd47-e3291204f7a3_6453aacc.jfif',
} as const;

export const LEGAL_PARTNER_INFO = {
  partnerBrand: 'NEM Tour',
  companyName: 'PT. NURANI EL MISBAH TOUR & TRAVEL',
  permitNumber: '02201024805340003',
  nib: '0220102480534',
  kbli: '79122 — Aktivitas Biro Perjalanan Ibadah Umroh dan Haji Khusus',
  pinNumber: '5401',
  director: 'Nandang Suhendar',
  issuedDate: '15 Maret 2025',
  previousPermit: 'Kemenag RI No. U.406 Tahun 2020 (08 Nopember 2020)',
  partnerOfficeAddress:
    'Jl. DR Semeru Gg. Kelor Nomor 4A RT. 001 RW. 009, Kel. Menteng, Kec. Bogor Barat, Kota Bogor, Jawa Barat 16111',
  verificationStatus: 'Telah memenuhi persyaratan (Terverifikasi Kementerian Agama RI)',
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Assalamu'alaikum Samara Travel. Saya ingin mendapatkan informasi mengenai paket perjalanan Haji dan Umroh. Mohon informasi lebih lanjut. Terima kasih.";

export function buildWhatsAppUrl(
  customMessage?: string,
  targetWaNumber: string = WHATSAPP_NUMBER
): string {
  const message = customMessage ?? DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${targetWaNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPackageWhatsAppUrl(
  packageName: string,
  targetWaNumber: string = WHATSAPP_NUMBER
): string {
  const message = `Assalamu'alaikum Samara Travel. Saya ingin mendapatkan informasi mengenai paket ${packageName}, termasuk jadwal, fasilitas, dan rincian biaya resmi. Mohon informasi lebih lanjut. Terima kasih.`;
  return buildWhatsAppUrl(message, targetWaNumber);
}

export function buildHajjWhatsAppUrl(
  programName: string,
  targetWaNumber: string = WHATSAPP_NUMBER
): string {
  const message = `Assalamu'alaikum Samara Travel. Saya ingin berkonsultasi mengenai program ${programName}, persyaratan dokumen, serta informasi jadwal dan estimasi biaya resmi. Terima kasih.`;
  return buildWhatsAppUrl(message, targetWaNumber);
}

export const GENERATED_IMAGES = {
  heroMasjidilHaram: '/src/assets/images/hero_masjidil_haram_1796107740072.jpg',
  masjidNabawi: '/src/assets/images/dest_masjid_nabawi_1796107740886.jpg',
  kaabaSanctuary: '/src/assets/images/dest_kaaba_sanctuary_1796107742066.jpg',
  istanbulHeritage: '/src/assets/images/dest_istanbul_heritage_1796107742799.jpg',
  alAqsaJerusalem: '/src/assets/images/dest_alaqsa_jerusalem_1796107742391.jpg',
  luxuryHospitality: '/src/assets/images/dest_luxury_hospitality_1796107742484.jpg',
} as const;

export interface HeroBanner {
  id: string;
  imageUrl: string;
  alt: string;
}

export const HERO_BANNERS: HeroBanner[] = [
  {
    id: 'banner-pintu-rumah-baitullah',
    imageUrl: '/assets/aistudio/banner_website_676feff5.png',
    alt: 'Samara Tour & Travel — Mengantarkan Anda dari Pintu Rumah ke Pintu Baitullah',
  },
  {
    id: 'banner-umroh-bahagia',
    imageUrl: '/assets/aistudio/banner_website_2_80d373ed.png',
    alt: 'Samara Tour & Travel — Umroh Bahagia bersama Samara Travel menuju Baitullah dengan tenang, nyaman, dan penuh kebahagiaan',
  },
];

export const UMRAH_REGULER_COVER_URL = '/assets/aistudio/poster_website_e48bad05.png';
export const UMRAH_REGULER_POSTER_URL = '/assets/aistudio/poster_umroh_16d62e60.jpeg';

export type UmrahCategory =
  | 'Semua'
  | 'Umroh Reguler'
  | 'Umroh Ramadhan'
  | 'Umroh Plus Turki';

export interface UmrahPackage {
  id: string;
  category: Exclude<UmrahCategory, 'Semua'>;
  name: string;
  subtitle?: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  posterUrl?: string;
  posterAlt?: string;
  departure?: string;
  duration: string;
  airline: string;
  hotel: string;
  hotelMakkah?: string;
  hotelMadinah?: string;
  startingPrice: string;
  promoHighlight?: string;
  mentorName?: string;
  mentorRole?: string;
  posterContact?: string;
  mainFacilities: string[];
  guidanceNote: string;
  availabilityStatus: string;
}

export const UMRAH_CATEGORIES: UmrahCategory[] = [
  'Semua',
  'Umroh Reguler',
  'Umroh Ramadhan',
  'Umroh Plus Turki',
];

/**
 * Skema data katalog Umroh yang siap dihubungkan ke CMS / Dashboard Admin.
 * Data jadwal, maskapai, hotel, dan harga resmi akan diperbarui sesuai rilis resmi Samara Travel.
 */
export const UMRAH_PACKAGES: UmrahPackage[] = [
  {
    id: 'umroh-reguler',
    category: 'Umroh Reguler',
    name: 'Umrah Mabrur — Umroh Reguler',
    subtitle: 'Umrah Bersama Kami, Meraih Keberkahan di Tanah Suci',
    summary:
      'Wujudkan impian berkunjung ke Baitullah, melihat Ka’bah secara langsung, dan berziarah ke makam Rasulullah SAW dengan pelayanan ramah, fasilitas hotel bintang 5, serta bimbingan ibadah agar semakin khusyuk dan tenang.',
    imageUrl: UMRAH_REGULER_COVER_URL,
    imageAlt: 'Cover resmi Umrah Mabrur Bersama Samara Tour & Travel keberangkatan Juni 2027',
    posterUrl: UMRAH_REGULER_POSTER_URL,
    posterAlt: 'Poster Program Umroh Reguler Juni 2027 Samara Tour & Travel',
    departure: 'Juni 2027',
    duration: '9 Hari (Keberangkatan Juni 2027)',
    airline: 'Saudia Airlines',
    hotel: 'Waha Ajyad ★5 (Makkah) & Al Anshar Platinum ★5 (Madinah)',
    hotelMakkah: 'Waha Ajyad (Bintang 5)',
    hotelMadinah: 'Al Anshar Platinum (Bintang 5)',
    startingPrice: 'Rp. 30.900.000,- / Jamaah',
    promoHighlight: 'Promo Spesial: Diskon Rp 1.000.000,- khusus pendaftaran bulan November (sesuai ketentuan promo)',
    mentorName: 'H. Muhammad Kholik',
    mentorRole: 'Pimpinan Samara Tour & Travel',
    posterContact: '0813-1369-767',
    mainFacilities: [
      'Keberangkatan Juni 2027 · Program perjalanan 9 Hari',
      'Penerbangan Saudia Airlines',
      'Hotel Makkah: Waha Ajyad (Bintang 5) & Madinah: Al Anshar Platinum (Bintang 5)',
      'Pendampingan & bimbingan ibadah oleh H. Muhammad Kholik',
      'Promo diskon Rp1.000.000,- khusus pendaftaran bulan November',
    ],
    guidanceNote:
      'Promo diskon Rp 1.000.000,- berlaku khusus untuk pendaftaran bulan November sesuai ketentuan promo. Hubungi kami untuk informasi lengkap mengenai persyaratan, fasilitas, dan proses pendaftaran.',
    availabilityStatus: 'Keberangkatan Juni 2027',
  },
  {
    id: 'umroh-ramadhan',
    category: 'Umroh Ramadhan',
    name: 'Umroh Ramadhan',
    summary:
      'Perjalanan ibadah istimewa di bulan suci Ramadhan dengan pengaturan ritme ibadah dan istirahat yang terjaga di dua Tanah Suci.',
    imageUrl: GENERATED_IMAGES.masjidNabawi,
    imageAlt: 'Pelataran Masjid Nabawi di Madinah saat senja untuk program Umroh Ramadhan',
    duration: 'Hubungi Kami untuk Informasi',
    airline: 'Hubungi Kami untuk Informasi',
    hotel: 'Hubungi Kami untuk Informasi',
    startingPrice: 'Hubungi Kami untuk Informasi',
    mainFacilities: [
      'Perencanaan jadwal ibadah awal, pertengahan, atau akhir Ramadhan',
      'Pendampingan jamaah selama rangkaian ibadah di Tanah Suci',
      'Informasi hotel, sahur/berbuka, dan maskapai resmi via konsultasi',
    ],
    guidanceNote:
      'Kuota dan jadwal periode Ramadhan menyesuaikan ketersediaan resmi musim berjalan. Hubungi kami untuk pembaruan jadwal terbaru.',
    availabilityStatus: 'Informasi Jadwal via WhatsApp',
  },
  {
    id: 'umroh-plus-turki',
    category: 'Umroh Plus Turki',
    name: 'Umroh Plus Turki',
    summary:
      'Perpaduan perjalanan ibadah Umroh ke Tanah Suci dengan wisata sejarah peradaban Islam di Istanbul dan sekitarnya secara terencana.',
    imageUrl: GENERATED_IMAGES.istanbulHeritage,
    imageAlt: 'Panorama arsitektur masjid bersejarah dan Selat Bosphorus di Istanbul, Turki',
    duration: 'Hubungi Kami untuk Informasi',
    airline: 'Hubungi Kami untuk Informasi',
    hotel: 'Hubungi Kami untuk Informasi',
    startingPrice: 'Hubungi Kami untuk Informasi',
    mainFacilities: [
      'Rangkaian ibadah Umroh di Makkah & ziarah Madinah',
      'Kunjungan destinasi sejarah Islam di Turki',
      'Detail rute, maskapai, dan akomodasi resmi tersedia saat konsultasi',
    ],
    guidanceNote:
      'Rute kunjungan Turki, pilihan hotel, dan jadwal penerbangan resmi akan dikonfirmasi langsung sesuai periode keberangkatan yang dipilih.',
    availabilityStatus: 'Konsultasi Program Tersedia',
  },
];

export interface HajjProgram {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  officialDataNotice: string;
  highlights: string[];
  ctaLabel: string;
}

export const HAJJ_PROGRAMS: HajjProgram[] = [
  {
    id: 'haji-reguler',
    title: 'Haji Reguler',
    subtitle: 'Pendampingan & Informasi Terarah',
    description:
      'Informasi dan konsultasi persiapan Haji Reguler sesuai ketentuan resmi pemerintah Republik Indonesia, mencakup pemahaman alur pendaftaran, persiapan dokumen, hingga kesiapan manasik.',
    officialDataNotice:
      'Persyaratan resmi, estimasi biaya, dan jadwal keberangkatan mengikuti ketentuan pemerintah serta data resmi terbaru. Hubungi kami untuk penjelasan lengkap.',
    highlights: [
      'Penjelasan alur pendaftaran dan kelengkapan administrasi awal',
      'Bimbingan pemahaman manasik dan persiapan fisik maupun mental',
      'Konsultasi transparan tanpa informasi yang ditutup-tutupi',
    ],
    ctaLabel: 'Konsultasi Haji Reguler',
  },
  {
    id: 'haji-khusus',
    title: 'Haji Khusus',
    subtitle: 'Perencanaan Terstruktur & Nyaman',
    description:
      'Program konsultasi dan perencanaan Haji Khusus bagi calon jamaah yang mengutamakan pendampingan intensif, kejelasan prosedur, dan kenyamanan selama rangkaian ibadah.',
    officialDataNotice:
      'Informasi jadwal resmi, estimasi biaya, akomodasi, serta persyaratan program Haji Khusus hanya disampaikan sesuai data resmi yang berlaku.',
    highlights: [
      'Konsultasi rencana keberangkatan dan estimasi masa tunggu terkini',
      'Pemaparan syarat pendaftaran dan dokumen resmi secara rinci',
      'Pendampingan persiapan ibadah secara menyeluruh sebelum berangkat',
    ],
    ctaLabel: 'Konsultasi Haji Khusus',
  },
  {
    id: 'konsultasi-haji',
    title: 'Konsultasi Program Haji',
    subtitle: 'Diskusi Personal Sesuai Kondisi Jamaah',
    description:
      'Belum menentukan pilihan antara Haji Reguler atau Haji Khusus? Tim Samara Travel siap mendengarkan rencana Anda dan memberikan informasi objektif sesuai kebutuhan keluarga.',
    officialDataNotice:
      'Seluruh informasi kuota, ketentuan resmi Kementerian Agama, dan rincian biaya disampaikan secara akurat saat sesi konsultasi.',
    highlights: [
      'Sesi tanya jawab langsung bersama konsultan Samara Travel',
      'Perbandingan objektif alur dan persiapan masing-masing jalur Haji',
      'Panduan langkah awal persiapan dokumen dan tabungan niat ibadah',
    ],
    ctaLabel: 'Jadwalkan Konsultasi Haji',
  },
];

export interface AdvantageItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'users' | 'compass' | 'fileCheck' | 'armchair' | 'heartHandshake';
}

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'pelayanan-profesional',
    number: '01',
    title: 'Pelayanan Profesional',
    description:
      'Setiap tahapan persiapan hingga kepulangan ditangani dengan standar kerja yang rapi, responsif, dan menghormati kenyamanan calon jamaah.',
    iconKey: 'shield',
  },
  {
    id: 'pendampingan-jamaah',
    number: '02',
    title: 'Pendampingan Jamaah',
    description:
      'Calon jamaah mendapatkan bimbingan sebelum berangkat serta pendampingan selama perjalanan agar dapat beribadah dengan lebih tenang.',
    iconKey: 'users',
  },
  {
    id: 'program-terencana',
    number: '03',
    title: 'Program Perjalanan Terencana',
    description:
      'Susunan agenda perjalanan dan waktu istirahat dirancang secara terukur agar fokus utama jamaah tetap tertuju pada kekhusyukan ibadah.',
    iconKey: 'compass',
  },
  {
    id: 'informasi-transparan',
    number: '04',
    title: 'Informasi Transparan',
    description:
      'Kami menyampaikan informasi program, persyaratan dokumen, serta ketersediaan jadwal secara terbuka dan jelas sebelum Anda mengambil keputusan.',
    iconKey: 'fileCheck',
  },
  {
    id: 'kenyamanan-perjalanan',
    number: '05',
    title: 'Kenyamanan Perjalanan',
    description:
      'Perhatian pada detail teknis perjalanan dan koordinasi lapangan dihadirkan untuk mendukung ketenangan jamaah, dilengkapi pendampingan jamaah sebelum berangkat, selama perjalanan, dan selama di Makkah dan Madinah.',
    iconKey: 'armchair',
  },
  {
    id: 'komitmen-amanah',
    number: '06',
    title: 'Komitmen Pelayanan Amanah',
    description:
      'Kepercayaan jamaah adalah tanggung jawab besar. Kami berpegang pada kejujuran informasi, kesungguhan melayani tamu-tamu Allah, serta mengutamakan kenyamanan ibadah di setiap rangkaian perjalanan.',
    iconKey: 'heartHandshake',
  },
];

export interface DestinationItem {
  id: string;
  name: string;
  location: string;
  kicker: string;
  description: string;
  significance: string;
  imageUrl?: string;
  motifType?: 'jabal-rahmah' | 'jabal-uhud' | 'masjid-quba';
  featuredSpan?: boolean;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'masjidil-haram',
    name: 'Masjidil Haram',
    location: 'Makkah Al-Mukarramah',
    kicker: 'Pusat Ibadah Umat Islam',
    description:
      'Masjid paling mulia di muka bumi yang menjadi tujuan utama setiap jamaah Haji dan Umroh untuk menunaikan thawaf, shalat berjamaah, dan bermunajat.',
    significance: 'Tempat dilaksanakannya rangkaian rukun Umroh dan Haji dengan suasana spiritual yang mendalam.',
    imageUrl: GENERATED_IMAGES.heroMasjidilHaram,
    featuredSpan: true,
  },
  {
    id: 'kabah',
    name: "Ka'bah Al-Musyarrafah",
    location: 'Mataf, Makkah',
    kicker: 'Kiblat Seluruh Kaum Muslimin',
    description:
      'Baitullah yang berdiri megah di tengah Masjidil Haram, menjadi arah sujud umat Islam di seluruh penjuru dunia dan pusat pelaksanaan ibadah thawaf.',
    significance: 'Momen pertama memandang Ka’bah menjadi pengalaman batin yang tak terlupakan bagi setiap jamaah.',
    imageUrl: GENERATED_IMAGES.kaabaSanctuary,
  },
  {
    id: 'masjid-nabawi',
    name: 'Masjid Nabawi',
    location: 'Madinah Al-Munawwarah',
    kicker: 'Kota Rasulullah SAW',
    description:
      'Masjid penuh keteduhan yang didirikan oleh Nabi Muhammad SAW, menaungi Raudhah Al-Syarifah serta menghadirkan suasana damai di Kota Madinah.',
    significance: 'Jamaah diajak memperbanyak shalat, shalawat, dan ziarah dengan penuh adab dan ketenangan.',
    imageUrl: GENERATED_IMAGES.masjidNabawi,
    featuredSpan: true,
  },
  {
    id: 'jabal-rahmah',
    name: 'Jabal Rahmah',
    location: 'Padang Arafah, Makkah',
    kicker: 'Bukit Kasih Sayang',
    description:
      'Bukit bersejarah di kawasan Padang Arafah yang menjadi salah satu lokasi ziarah penting untuk merenungi sejarah pertemuan Nabi Adam AS dan Siti Hawa serta pesan wukuf.',
    significance: 'Agenda ziarah edukatif yang memperkaya makna perjalanan spiritual di Tanah Suci.',
    imageUrl: '/assets/aistudio/image_8bbff654.png',
    motifType: 'jabal-rahmah',
  },
  {
    id: 'jabal-uhud',
    name: 'Jabal Uhud',
    location: 'Utara Madinah',
    kicker: 'Saksi Keteguhan Sejarah Islam',
    description:
      'Pegunungan batu granit kemerahan di utara Madinah yang menjadi saksi Perang Uhud serta tempat bersemayamnya para syuhada, termasuk Sayyidina Hamzah RA.',
    significance: 'Mengajak jamaah meneladani keteguhan iman, kesabaran, dan kecintaan kepada Rasulullah SAW.',
    imageUrl: '/assets/aistudio/image_8b78a88b.png',
    motifType: 'jabal-uhud',
  },
  {
    id: 'masjid-quba',
    name: 'Masjid Quba',
    location: 'Quba, Madinah',
    kicker: 'Masjid Pertama dalam Sejarah Islam',
    description:
      'Masjid bersejarah yang dibangun langsung oleh Rasulullah SAW saat peristiwa hijrah menuju Madinah, dikenal dengan keutamaannya bagi jamaah yang bersuci dan shalat di dalamnya.',
    significance: 'Destinasi ziarah penuh hikmah yang selalu dirindukan dalam rangkaian ziarah Kota Madinah.',
    imageUrl: '/assets/aistudio/image_90796c80.png',
    motifType: 'masjid-quba',
  },
];

export interface AboutTabItem {
  title?: string;
  description: string;
}

export interface AboutTab {
  id: string;
  label: string;
  title: string;
  content: string[];
  visionText?: string;
  numberedTitle?: string;
  numberedItems?: AboutTabItem[];
  statusNote?: string;
}

export const ABOUT_TABS: AboutTab[] = [
  {
    id: 'profil',
    label: 'Sejarah & Profil',
    title: 'Sejarah dan Perjalanan Kami',
    content: [
      'Samara Travel lahir dari sebuah kepedulian dan keinginan untuk memberikan kesempatan kepada setiap muslim agar dapat mewujudkan impian beribadah ke Tanah Suci.',
      'Berawal dari aspirasi para jamaah Majelis Taklim (MT) Samara yang memiliki keinginan kuat untuk menunaikan ibadah umroh, namun terkendala keterbatasan dana, pengurus MT. Samara kemudian berinisiatif menghadirkan sebuah solusi melalui program perjalanan umroh dengan sistem menabung.',
      'Dari semangat dan niat baik tersebut, terbentuklah Samara Travel yang pada awal perjalanannya menjalin kerja sama dengan Risalah Madinah Travel.',
      'Melalui program tabungan umroh, Samara Travel berhasil memberangkatkan rombongan jamaah pertamanya pada Januari 2020 dengan jumlah 13 jamaah. Keberangkatan perdana ini menjadi tonggak sejarah sekaligus awal perjalanan Samara Travel dalam mendampingi masyarakat mewujudkan impian beribadah ke Baitullah.',
      'Seiring berjalannya waktu, Samara Travel terus berkembang dan melanjutkan kerja sama pemberangkatan bersama NEM Tour, yang merupakan bagian dari grup Risalah Madinah.',
      'Berbekal pengalaman, kepercayaan, dan komitmen untuk melayani jamaah, Samara Travel terus berupaya menghadirkan layanan perjalanan ibadah yang amanah, nyaman, dan memberikan kemudahan bagi masyarakat.',
    ],
    statusNote: 'Keberangkatan Perdana: Januari 2020 (13 Jamaah) · Partner Resmi NEM Tour (Grup Risalah Madinah)',
  },
  {
    id: 'tujuan',
    label: 'Tujuan & Komitmen',
    title: 'Tujuan dan Komitmen Samara Travel',
    content: [
      'Samara Travel hadir bukan sekadar sebagai penyelenggara perjalanan ibadah, melainkan sebagai sahabat perjalanan umat dalam mewujudkan niat suci menuju Baitullah.',
      'Ada tiga tujuan utama yang menjadi landasan berdirinya Samara Travel:',
    ],
    numberedItems: [
      {
        title: 'Membuka Kesempatan Berangkat Umroh Melalui Program Tabungan',
        description:
          'Memberikan kemudahan bagi masyarakat yang memiliki keinginan menunaikan ibadah umroh, tetapi terkendala keterbatasan finansial, melalui program perencanaan dan tabungan umroh secara bertahap.',
      },
      {
        title: 'Mendukung Keberlangsungan Program Majelis Taklim Samara',
        description:
          'Menjadi bagian dari upaya mendukung kegiatan dan program MT. Samara agar dapat berjalan secara berkesinambungan setiap bulannya, serta memberikan manfaat yang lebih luas bagi para jamaah.',
      },
      {
        title: 'Memberikan Peluang Tambahan Penghasilan',
        description:
          'Membuka kesempatan bagi jamaah dan masyarakat untuk memperoleh tambahan penghasilan melalui peluang kerja sama dan pengembangan usaha di bidang perjalanan ibadah, sehingga dapat memberikan manfaat ekonomi sekaligus nilai kebermanfaatan.',
      },
    ],
  },
  {
    id: 'visi-misi',
    label: 'Visi & Misi',
    title: 'Visi & Misi Samara Travel',
    content: [],
    visionText:
      'Menjadi mitra perjalanan ibadah yang amanah, profesional, dan terpercaya dalam membantu masyarakat mewujudkan impian beribadah ke Tanah Suci.',
    numberedTitle: 'Misi Samara Travel',
    numberedItems: [
      {
        description:
          'Menghadirkan program perjalanan umroh yang mudah dijangkau oleh berbagai lapisan masyarakat.',
      },
      {
        description:
          'Memberikan layanan perjalanan ibadah yang mengutamakan kenyamanan, keamanan, dan kepuasan jamaah.',
      },
      {
        description: 'Mengembangkan program tabungan umroh sebagai solusi perencanaan ibadah.',
      },
      {
        description:
          'Membangun kemitraan yang saling menguntungkan dan memberikan nilai kebermanfaatan.',
      },
      {
        description:
          'Menumbuhkan semangat kebersamaan, kepedulian, dan pelayanan dalam setiap perjalanan ibadah.',
      },
    ],
  },
  {
    id: 'legalitas',
    label: 'Legalitas Perusahaan',
    title: 'Legalitas Resmi & Kemitraan PPIU NEM Tour',
    content: [
      'Samara Travel adalah partner resmi dari NEM Tour (PT. Nurani El Misbah Tour & Travel) yang telah mengantongi Perizinan Berusaha Berbasis Risiko sebagai Penyelenggara Perjalanan Ibadah Umrah (PPIU) resmi dari Pemerintah Republik Indonesia.',
      'Melalui kemitraan resmi bersama PT. Nurani El Misbah Tour & Travel (Izin PPIU: 02201024805340003 · NIB: 0220102480534 · Terbit 15 Maret 2025), calon jamaah dapat memverifikasi dokumen SK Izin PPIU resmi secara langsung dan transparan.',
    ],
    statusNote:
      'Terverifikasi Kementerian Agama RI · KBLI 79122 (Biro Perjalanan Ibadah Umroh & Haji Khusus)',
  },
  {
    id: 'tim-dokumentasi',
    label: 'Tim & Dokumentasi',
    title: 'Pimpinan, Tim Pelayanan & Arsip Kegiatan',
    content: [
      'Di bawah kepemimpinan H. Abdul Kholik sebagai Ketua Samara Travel, struktur tim konsultan perjalanan, pembimbing ibadah (H. Muhammad Kholik & tim muthawwif), serta koordinator lapangan mendampingi jamaah sejak tahap konsultasi awal hingga kembali ke Tanah Air.',
      'Dokumentasi kegiatan manasik dan keberangkatan resmi jamaah diperbarui secara berkala melalui galeri dan kanal informasi resmi kami.',
    ],
  },
];

export type GalleryCategory =
  | 'Semua'
  | 'Keberangkatan Jamaah'
  | 'Aktivitas Ibadah'
  | 'Kebersamaan Jamaah';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Semua',
  'Keberangkatan Jamaah',
  'Aktivitas Ibadah',
  'Kebersamaan Jamaah',
];

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  title: string;
  caption: string;
  imageUrl?: string;
  objectPosition?: string;
  isEditorialSlot?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-keberangkatan-1',
    category: 'Keberangkatan Jamaah',
    title: 'Keberangkatan Jamaah di Bandara',
    caption:
      'Momen kebersamaan rombongan jamaah bersama pendamping sebelum bertolak menuju Tanah Suci.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.44.42_986edffe.jpeg',
  },
  {
    id: 'gal-ibadah-sai',
    category: 'Aktivitas Ibadah',
    title: 'Pelaksanaan Ibadah Sa’i di Masjidil Haram',
    caption:
      'Jamaah melaksanakan rangkaian ibadah Sa’i dengan penuh kekhusyukan dan pendampingan terkoordinasi.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.32.24_8a53e171.jpeg',
  },
  {
    id: 'gal-ibadah-kabah',
    category: 'Aktivitas Ibadah',
    title: 'Munajat & Doa di Pelataran Ka’bah',
    caption:
      'Suasana khusyuk jamaah saat bermunajat dan memanjatkan doa di hadapan Ka’bah Al-Musyarrafah.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.32.24__1__c9e41d79.jpeg',
  },
  {
    id: 'gal-ibadah-badal',
    category: 'Aktivitas Ibadah',
    title: 'Amanah Badal Umroh & Titipan Doa',
    caption:
      'Pelaksanaan amanah titipan doa serta badal umroh langsung di pelataran Ka’bah, Masjidil Haram.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.32.24__2__ffd83579.jpeg',
  },
  {
    id: 'gal-kebersamaan-1',
    category: 'Kebersamaan Jamaah',
    title: 'Kebersamaan Rombongan di Tanah Suci',
    caption:
      'Kehangatan silaturahmi dan kekompakan jamaah selama menjalankan rangkaian ibadah bersama rombongan.',
    imageUrl: '/assets/aistudio/image_f249e9c9.png',
  },
  {
    id: 'gal-jabal-rahmah-2021',
    category: 'Kebersamaan Jamaah',
    title: 'Ziarah Jabal Rahmah 2021',
    caption: "Tour ziarah ke Jabal Rahmah bersama Jama'ah Samara tahun 2021",
    imageUrl:
      '/assets/aistudio/Tour_ziarah_ke_Jabal_Rahmah_bersama_Jama_ah_Samara_tahun_2021_28cc4690.jpeg',
    objectPosition: 'object-[center_42%]',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Bagaimana cara mendaftar Umroh?',
    answer:
      'Langkah awal pendaftaran sangat mudah: Anda dapat menghubungi tim konsultan Samara Travel melalui tombol WhatsApp atau formulir konsultasi di halaman ini. Tim kami akan menjelaskan pilihan program yang tersedia, ketersediaan jadwal resmi, rincian biaya, serta memandu tahapan pendaftaran hingga verifikasi berkas.',
  },
  {
    id: 'faq-2',
    question: 'Apa saja persyaratan dokumen?',
    answer:
      'Secara umum, calon jamaah perlu menyiapkan paspor yang masih berlaku sesuai ketentuan perjalanan internasional, kartu identitas diri (KTP), Kartu Keluarga, serta dokumen pendukung lain sesuai regulasi pemerintah Arab Saudi dan Indonesia yang berlaku pada periode keberangkatan. Daftar lengkap dan terbaru akan kami kirimkan saat konsultasi.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana sistem pembayaran?',
    answer:
      'Samara Travel mengutamakan kejelasan dan keamanan transaksi. Rincian skema uang muka (DP), batas waktu pelunasan, serta rekening resmi perusahaan akan diinformasikan secara tertulis dan transparan oleh konsultan resmi kami sebelum Anda melakukan pembayaran.',
  },
  {
    id: 'faq-4',
    question: 'Apakah tersedia program Haji?',
    answer:
      'Ya, kami menyediakan layanan informasi dan konsultasi untuk program Haji Reguler maupun Haji Khusus. Mengingat regulasi, kuota, dan jadwal keberangkatan Haji mengikuti ketentuan resmi pemerintah, tim kami akan menyampaikan informasi terkini secara akurat melalui sesi konsultasi.',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana cara berkonsultasi?',
    answer:
      'Anda dapat langsung menekan tombol "Konsultasi Gratis" atau ikon WhatsApp yang terhubung ke nomor utama 08131369767, memilih kontak mitra wilayah terdekat (Bekasi, Jakarta, atau Tangerang) pada bagian Kontak, atau mengisi formulir konsultasi di bagian bawah halaman ini.',
  },
  {
    id: 'faq-6',
    question: 'Apakah tersedia bimbingan sebelum keberangkatan?',
    answer:
      'Tersedia. Pembekalan dan bimbingan manasik sebelum keberangkatan merupakan bagian penting dari komitmen pendampingan kami, agar setiap jamaah memahami tata cara ibadah, adab di Tanah Suci, serta kesiapan teknis perjalanan dengan tenang.',
  },
];
