import type { DivisionId, DivisionInfo } from './livinseaData';
import { DIVISIONS, LIVINSEA_IMAGES } from './livinseaData';

export type Language = 'id' | 'en';

export const DIVISIONS_ID: DivisionInfo[] = [
  {
    ...DIVISIONS[0],
    languageLabel: 'Inspeksi QC & Ekspor Hasil Laut Indonesia',
    summary:
      'Inspeksi QC hasil laut, koneksi pemasok tepercaya di Indonesia, dukungan penerjemah & perjalanan bisnis, serta pendampingan proyek pabrik baru.',
    contactHeading: 'Untuk detail lebih lanjut, hubungi kami:',
    features: [
      {
        id: 'qc-inspection',
        title: 'Inspeksi QC Hasil Laut',
        description:
          'Indonesia merupakan salah satu pengekspor hasil laut terbesar di dunia. Kami menyediakan layanan inspeksi untuk membantu menjaga kualitas dari seluruh pemasok/packer Anda di Indonesia dengan anggaran yang wajar, jujur, dan transparan.',
        image: LIVINSEA_IMAGES.seafoodQc,
      },
      {
        id: 'find-supplier',
        title: 'Temukan & Temui Pemasok',
        description:
          'Menemukan pemasok yang tepercaya dan andal di Indonesia sering kali tidak mudah. Bersama kami, Anda dapat terhubung tanpa kendala. Kami dapat mengatur perjalanan Anda sekaligus menjadi penerjemah.',
        image: LIVINSEA_IMAGES.seafoodSupplier,
      },
      {
        id: 'new-project',
        title: 'Pendampingan Proyek Baru',
        description:
          'Kami dapat menjadi bagian dari proyek baru Anda. Tata letak pabrik, sistem manajemen mutu, persiapan sertifikasi, dan lainnya.',
        image: LIVINSEA_IMAGES.seafoodProject,
      },
    ],
  },
  DIVISIONS[1],
  DIVISIONS[2],
];

export const DIVISIONS_EN: DivisionInfo[] = [
  DIVISIONS[0],
  {
    ...DIVISIONS[1],
    languageLabel: 'Pediatric Dental Care Service',
    summary:
      'Early dental & oral health education and prevention for children, child-specific dental treatments, and ongoing oral care.',
    contactHeading: 'Find us at:',
    mapsLabel: 'Livinsea Pediatric Dental Care (Google Maps)',
    features: [
      {
        id: 'edukasi-pencegahan',
        title: 'Education & Prevention',
        description:
          'Introducing children to how to care for their teeth and mouth from an early age is very important. Active participation from parents is the key, and our dentists will assist you.',
        image: LIVINSEA_IMAGES.dentalEducation,
      },
      {
        id: 'tindakan-pengobatan',
        title: 'Treatment & Care Procedures',
        description:
          'Dental and oral health issues in children require specific treatment approaches considering the different physical and mental condition of each child. Our dentists will help provide the right treatment.',
        image: LIVINSEA_IMAGES.dentalTreatment,
      },
      {
        id: 'perawatan',
        title: 'Maintenance Care',
        description:
          'Ongoing maintenance care is an essential part of keeping your child’s dental and oral health in prime condition.',
        image: LIVINSEA_IMAGES.dentalMaintenance,
      },
    ],
  },
  {
    ...DIVISIONS[2],
    languageLabel: 'Natural Miswak & Quartz Toothbrush',
    summary:
      'A toothbrush infused with natural miswak wood and quartz minerals requiring no toothpaste, practical for all needs with a charity program and free specialist dental consultation.',
    contactHeading: 'Contact us:',
    features: [
      {
        id: 'pertama-di-dunia',
        title: 'First in the World',
        description:
          'A toothbrush containing the natural benefits of miswak wood and natural quartz. No toothpaste required and can be used as often as needed for up to 30–45 days of use.',
        image: LIVINSEA_IMAGES.miswakFirstInWorld,
      },
      {
        id: 'segala-kebutuhan',
        title: 'For Every Need',
        description:
          'Convenient to carry while traveling, suitable for children, pregnant mothers, seniors, children with special needs, bedrest patients, Hajj & Umrah, and everyday use. Using miswak also follows the Sunnah in Islam.',
        image: LIVINSEA_IMAGES.miswakAllNeeds,
      },
      {
        id: 'sedekah-benefit',
        title: 'Charity & Benefits',
        description:
          'Every purchase includes a charity allocation channeled to social and humanitarian causes. You also receive a free consultation with our specialist dentists.',
        image: LIVINSEA_IMAGES.miswakCharityBenefit,
      },
    ],
  },
];

export function getDivisionsByLanguage(lang: Language): DivisionInfo[] {
  return lang === 'id' ? DIVISIONS_ID : DIVISIONS_EN;
}

export function getDivisionByLanguage(
  lang: Language,
  id: DivisionId,
): DivisionInfo {
  const list = getDivisionsByLanguage(lang);
  return list.find((d) => d.id === id) ?? list[0];
}

export interface SiteStrings {
  nav: {
    home: string;
    seafood: string;
    dental: string;
    miswak: string;
    contact: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  home: {
    heroDescription: string;
    primaryCta: string;
    scrollLabel: string;
    sectionHeading: string;
    filterAll: string;
    filterGroupAria: string;
    searchLabel: string;
    searchPlaceholder: string;
    emptyTitle: string;
    resetFilter: string;
    exploreDivision: string;
    contactShort: string;
    viewPrefix: string;
  };
  seafood: {
    heroDescription: string;
    sendInquiry: string;
    inquireAbout: string;
    openForm: string;
  };
  dental: {
    eyebrow: string;
    heroDescription: string;
    scheduleConsult: string;
    contactClinic: string;
  };
  miswak: {
    heroDescription: string;
    orderInquire: string;
    variantsEyebrow: string;
    variantsTitle: string;
    variantOrderPrefix: string;
    variants: {
      regularDesc: string;
      smartDesc: string;
      portableDesc: string;
      potatanKidsTag: string;
      potatanKidsDesc: string;
    };
    openForm: string;
  };
  contact: {
    heroTitle: string;
    heroDescription: string;
    successTitle: string;
    successThankYou: string;
    successMessageFor: string;
    successRegarding: string;
    successValidated: string;
    successImmediatePrefix: string;
    successOrEmail: string;
    sendAnother: string;
    openWhatsapp: string;
    formTitle: string;
    formSubtitle: string;
    divisionLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitting: string;
    submit: string;
    selectedDivision: string;
    allContacts: string;
    openMaps: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
  };
  backToTop: string;
  backToHome: string;
}

const STRINGS_EN: SiteStrings = {
  nav: {
    home: 'Home',
    seafood: 'Livinsea-food',
    dental: 'Klinik Gigi Anak',
    miswak: 'Miswak Indonesia',
    contact: 'Contact',
    contactCta: 'Contact Us',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Select language',
  },
  home: {
    heroDescription:
      'Our quality services & products: Indonesian Seafood QC Inspection & Supplier Sourcing, Livinsea Pediatric Dental Care (Klinik Gigi Anak), and Miswak Toothbrush Indonesia.',
    primaryCta: 'Our quality services & products',
    scrollLabel: 'Scroll',
    sectionHeading: 'Our quality services & products',
    filterAll: 'All Divisions',
    filterGroupAria: 'Filter divisions',
    searchLabel: 'Search services and products',
    searchPlaceholder: 'Search services...',
    emptyTitle: 'No matching services or products found',
    resetFilter: 'Reset Filter',
    exploreDivision: 'Explore Division',
    contactShort: 'Contact',
    viewPrefix: 'View',
  },
  seafood: {
    heroDescription:
      'Indonesia is one of the biggest exporters of seafood in the world. We support international buyers with transparent seafood QC inspection, trusted supplier sourcing, trip & translation coordination, and new factory project setup.',
    sendInquiry: 'Send Inquiry',
    inquireAbout: 'Inquire about',
    openForm: 'Open Inquiry Form',
  },
  dental: {
    eyebrow: 'Livinsea Cakrawala Asia · Pediatric Dental Care',
    heroDescription:
      'Protecting children’s dental and oral health from an early age together with our dentists through parent education, child-specific treatment procedures, and continuous oral care.',
    scheduleConsult: 'Schedule Consultation',
    contactClinic: 'Contact Clinic',
  },
  miswak: {
    heroDescription:
      'Switch to a simpler, more natural way of brushing. Made with real miswak wood and natural quartz so it can be used without toothpaste. Great for daily use, traveling, or Hajj & Umrah.',
    orderInquire: 'Order / Inquire Product',
    variantsEyebrow: 'Miswak Toothbrush Indonesia',
    variantsTitle: 'Crystal Miswak Product Variants',
    variantOrderPrefix: 'Order',
    variants: {
      regularDesc: 'Crystal Miswak Toothbrush with Miswak & Natural Ceramics.',
      smartDesc:
        'Crystal Miswak Toothbrush with Natural Miswak Extract Bristles.',
      portableDesc:
        'Clean Your Tooth With Only Water — convenient to carry while traveling with a hygienic protective case.',
      potatanKidsTag: '04 · Ages 1–5 Years',
      potatanKidsDesc:
        'For children aged 1–5 years — gentle crystal Miswak toothbrush with compact head & soft bristles without toothpaste.',
    },
    openForm: 'Open Inquiry Form',
  },
  contact: {
    heroTitle: 'Contact Our Divisions',
    heroDescription:
      'Reach Livinsea-food & inspection, Livinsea Pediatric Dental Care (Klinik Gigi Anak), or Miswak Toothbrush Indonesia directly via WhatsApp, email, Google Maps, or the inquiry form below.',
    successTitle: 'Inquiry Prepared Successfully',
    successThankYou: 'Thank you,',
    successMessageFor: 'Your message for',
    successRegarding: 'regarding',
    successValidated: 'has been validated.',
    successImmediatePrefix:
      'You can also reach this division immediately via WhatsApp',
    successOrEmail: 'or email',
    sendAnother: 'Send Another Inquiry',
    openWhatsapp: 'Open WhatsApp',
    formTitle: 'Send an Inquiry',
    formSubtitle: 'Select the Livinsea division you would like to reach.',
    divisionLabel: 'Division / Service',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your full name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'you@example.com',
    phoneLabel: 'Phone / WhatsApp (Optional)',
    subjectLabel: 'Subject',
    subjectPlaceholder: 'e.g. Seafood QC Inspection',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your details or questions...',
    submitting: 'Sending Inquiry...',
    submit: 'Send Inquiry',
    selectedDivision: 'Selected Division',
    allContacts: 'All Division Contacts',
    openMaps: 'Open Google Maps',
  },
  footer: {
    description:
      'Our quality services & products: Livinsea-food & inspection, Livinsea Pediatric Dental Care (Klinik Gigi Anak), and Miswak Toothbrush Indonesia.',
    navigationTitle: 'Navigation',
  },
  backToTop: 'Back to top',
  backToHome: 'Back to Home',
};

const STRINGS_ID: SiteStrings = {
  nav: {
    home: 'Beranda',
    seafood: 'Livinsea-food',
    dental: 'Klinik Gigi Anak',
    miswak: 'Miswak Indonesia',
    contact: 'Kontak',
    contactCta: 'Hubungi Kami',
    openMenu: 'Buka menu navigasi',
    closeMenu: 'Tutup menu navigasi',
    languageLabel: 'Pilih bahasa',
  },
  home: {
    heroDescription:
      'Layanan & produk berkualitas kami: Inspeksi QC & Pencarian Pemasok Hasil Laut Indonesia, Livinsea Pediatric Dental Care (Klinik Gigi Anak), dan Miswak Toothbrush Indonesia.',
    primaryCta: 'Layanan & produk berkualitas kami',
    scrollLabel: 'Gulir',
    sectionHeading: 'Layanan & produk berkualitas kami',
    filterAll: 'Semua Divisi',
    filterGroupAria: 'Filter divisi',
    searchLabel: 'Cari layanan dan produk',
    searchPlaceholder: 'Cari layanan...',
    emptyTitle: 'Tidak ada layanan atau produk yang cocok',
    resetFilter: 'Reset Filter',
    exploreDivision: 'Jelajahi Divisi',
    contactShort: 'Kontak',
    viewPrefix: 'Lihat',
  },
  seafood: {
    heroDescription:
      'Indonesia merupakan salah satu pengekspor hasil laut terbesar di dunia. Kami membantu pembeli internasional dengan layanan inspeksi QC hasil laut yang transparan, pencarian pemasok tepercaya, koordinasi perjalanan & penerjemah, serta pendampingan proyek pabrik baru.',
    sendInquiry: 'Kirim Pertanyaan',
    inquireAbout: 'Tanyakan tentang',
    openForm: 'Buka Form Pertanyaan',
  },
  dental: {
    eyebrow: 'Livinsea Cakrawala Asia · Layanan Kesehatan Gigi Anak',
    heroDescription:
      'Menjaga kesehatan gigi dan mulut anak sejak dini bersama dokter gigi kami melalui edukasi orang tua, tindakan pengobatan yang spesifik anak, dan perawatan berkelanjutan.',
    scheduleConsult: 'Jadwalkan Konsultasi',
    contactClinic: 'Hubungi Klinik',
  },
  miswak: {
    heroDescription:
      'Beralih ke cara sikat gigi yang lebih praktis dan alami. Dibuat dari kayu siwak dan kuarsa asli yang bisa dipakai tanpa pasta gigi. Pas banget untuk harian, traveling, atau ibadah haji & umroh',
    orderInquire: 'Pesan / Tanya Produk',
    variantsEyebrow: 'Miswak Toothbrush Indonesia',
    variantsTitle: 'Varian Produk Crystal Miswak',
    variantOrderPrefix: 'Pesan',
    variants: {
      regularDesc:
        'Sikat Gigi Crystal Miswak dengan khasiat Siwak & Keramik Alami.',
      smartDesc:
        'Sikat Gigi Crystal Miswak dengan bulu sikat ekstrak Siwak Alami.',
      portableDesc:
        'Clean Your Tooth With Only Water — praktis dibawa bepergian dengan wadah pelindung higienis.',
      potatanKidsTag: '04 · Usia 1–5 Tahun',
      potatanKidsDesc:
        'Untuk anak usia 1–5 tahun — sikat gigi Siwak & kuarsa alami dengan ukuran kepala kecil dan bulu lembut tanpa pasta gigi.',
    },
    openForm: 'Buka Form Pertanyaan',
  },
  contact: {
    heroTitle: 'Hubungi Divisi Kami',
    heroDescription:
      'Hubungi Livinsea-food & inspection, Livinsea Pediatric Dental Care (Klinik Gigi Anak), atau Miswak Toothbrush Indonesia secara langsung melalui WhatsApp, email, Google Maps, atau formulir pertanyaan di bawah ini.',
    successTitle: 'Pertanyaan Berhasil Disiapkan',
    successThankYou: 'Terima kasih,',
    successMessageFor: 'Pesan Anda untuk',
    successRegarding: 'mengenai',
    successValidated: 'telah tervalidasi.',
    successImmediatePrefix:
      'Anda juga dapat langsung menghubungi divisi ini melalui WhatsApp',
    successOrEmail: 'atau email',
    sendAnother: 'Kirim Pertanyaan Lain',
    openWhatsapp: 'Buka WhatsApp',
    formTitle: 'Kirim Pertanyaan',
    formSubtitle: 'Pilih divisi Livinsea yang ingin Anda hubungi.',
    divisionLabel: 'Divisi / Layanan',
    nameLabel: 'Nama Lengkap',
    namePlaceholder: 'Nama lengkap Anda',
    emailLabel: 'Alamat Email',
    emailPlaceholder: 'nama@contoh.com',
    phoneLabel: 'Telepon / WhatsApp (Opsional)',
    subjectLabel: 'Subjek',
    subjectPlaceholder: 'Contoh: Inspeksi QC Hasil Laut',
    messageLabel: 'Pesan',
    messagePlaceholder: 'Tulis detail kebutuhan atau pertanyaan Anda...',
    submitting: 'Mengirim Pertanyaan...',
    submit: 'Kirim Pertanyaan',
    selectedDivision: 'Divisi Dipilih',
    allContacts: 'Semua Kontak Divisi',
    openMaps: 'Buka Google Maps',
  },
  footer: {
    description:
      'Layanan & produk berkualitas kami: Livinsea-food & inspection, Livinsea Pediatric Dental Care (Klinik Gigi Anak), dan Miswak Toothbrush Indonesia.',
    navigationTitle: 'Navigasi',
  },
  backToTop: 'Kembali ke atas',
  backToHome: 'Kembali ke Beranda',
};

export function getSiteStrings(lang: Language): SiteStrings {
  return lang === 'id' ? STRINGS_ID : STRINGS_EN;
}
