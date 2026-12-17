import { LIVINSEA_IMAGES } from './livinseaData';
import type { Language } from './i18n';
import type { MiswakPackageType, MiswakVariantId } from '../utils/miswakOrder';

export interface MiswakFaqItem {
  id: string;
  question: string;
  answer: string;
  actionType?: 'dental-consult' | 'miswak-whatsapp' | 'order-builder';
  actionLabel?: string;
}

export interface MiswakGuideStep {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface MiswakCareTip {
  title: string;
  description: string;
  image: string;
}

export interface MiswakExtraContent {
  orderBuilder: {
    eyebrow: string;
    heading: string;
    subheading: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    packages: Record<
      MiswakPackageType,
      { title: string; subtitle: string }
    >;
    variantSubtitles: Record<MiswakVariantId, string>;
    unitLabel: string;
    decreasePrefix: string;
    increasePrefix: string;
    quantityInputPrefix: string;
    nameLabel: string;
    namePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    actionPanelTitle: string;
    totalUnitsLabel: string;
    emptyWarning: string;
    sendWhatsAppCta: string;
    sendViaFormCta: string;
    resetQuantities: string;
  };
  guideAndFaq: {
    guideEyebrow: string;
    guideHeading: string;
    guideSubheading: string;
    steps: MiswakGuideStep[];
    careTitle: string;
    careTips: MiswakCareTip[];
    faqEyebrow: string;
    faqs: MiswakFaqItem[];
  };
}

const CONTENT_ID: MiswakExtraContent = {
  orderBuilder: {
    eyebrow: 'Pemesanan Cepat',
    heading: 'Pemilih Paket & Jumlah Pesanan',
    subheading:
      'Pilih kategori kebutuhan Anda (pribadi, paket perjalanan Haji & Umroh, atau reseller), atur jumlah tiap varian, lalu langsung kirim melalui WhatsApp atau Form Kontak.',
    step1Label: '1. Pilih Kategori Kebutuhan',
    step2Label: '2. Atur Jumlah Varian Produk',
    step3Label: '3. Informasi Tambahan (Opsional)',
    packages: {
      personal: {
        title: 'Kebutuhan Pribadi',
        subtitle: 'Kombinasi lengkap untuk pemakaian harian keluarga di rumah.',
      },
      hajj_umrah: {
        title: 'Paket Haji & Umroh',
        subtitle: 'Praktis tanpa pasta gigi untuk perjalanan ibadah & rombongan.',
      },
      reseller: {
        title: 'Reseller & Komunitas',
        subtitle: 'Jumlah grosir awal untuk mitra penjualan, sekolah, atau acara sosial.',
      },
    },
    variantSubtitles: {
      regular: 'Khasiat Siwak & Keramik Alami · 100% Japanese Quality',
      smart: 'Bulu sikat ekstrak Siwak Alami · Pegangan kristal ergonomis',
      portable: 'Dilengkapi wadah pelindung higienis untuk Travel, School & Office',
      potatan_kids: 'Untuk anak usia 1–5 tahun · Lembut & nyaman untuk gusi anak',
    },
    unitLabel: 'pcs',
    decreasePrefix: 'Kurangi jumlah',
    increasePrefix: 'Tambah jumlah',
    quantityInputPrefix: 'Jumlah',
    nameLabel: 'Nama Pemesan (Opsional)',
    namePlaceholder: 'Contoh: Budi Santoso',
    notesLabel: 'Catatan Tambahan (Opsional)',
    notesPlaceholder: 'Contoh: Jadwal keberangkatan umroh atau permintaan pengiriman',
    actionPanelTitle: 'Kirim Pesanan',
    totalUnitsLabel: 'Total Unit',
    emptyWarning:
      'Pilih minimal 1 pcs pada salah satu varian untuk mengaktifkan tombol kirim WhatsApp.',
    sendWhatsAppCta: 'Kirim melalui WhatsApp',
    sendViaFormCta: 'Kirim lewat Form Kontak',
    resetQuantities: 'Atur Ulang ke 0',
  },
  guideAndFaq: {
    guideEyebrow: 'Panduan Pemakaian & Perawatan',
    guideHeading: 'Cara Pakai Tanpa Pasta Gigi & Menjaga Kebersihan Kuarsa',
    guideSubheading:
      'Setiap sikat gigi Miswak Toothbrush Indonesia dirancang praktis tanpa pasta gigi dan dapat digunakan sesering mungkin hingga 30–45 hari pemakaian.',
    steps: [
      {
        stepNumber: '01',
        title: 'Basahi Bulu Sikat (Tanpa Pasta Gigi)',
        description:
          'Cukup basahi bulu sikat dengan air bersih mengalir. Kandungan alami kayu siwak dan kuarsa pada bulu sikat bekerja langsung membantu membersihkan gigi tanpa perlu pasta gigi.',
        image: LIVINSEA_IMAGES.miswakStepWet,
      },
      {
        stepNumber: '02',
        title: 'Sikat Gigi Sesering Mungkin (30–45 Hari)',
        description:
          'Sikat gigi dan permukaan gusi secara lembut. Praktis dipakai kapan saja—di rumah, kantor, sekolah, maupun saat perjalanan Haji & Umroh hingga 30–45 hari pemakaian.',
        image: LIVINSEA_IMAGES.miswakStepBrush,
      },
      {
        stepNumber: '03',
        title: 'Bilas Bersih & Keringkan',
        description:
          'Setelah digunakan, bilas bulu kuarsa dan siwak dengan air bersih untuk mengangkat sisa kotoran, lalu kibaskan airnya sebelum disimpan.',
        image: LIVINSEA_IMAGES.miswakStepDry,
      },
    ],
    careTitle: 'Tips Menjaga Kebersihan Kuarsa & Siwak',
    careTips: [
      {
        title: 'Simpan Tegak & Bersirkulasi Udara',
        description:
          'Simpan di tempat yang kering dan memiliki sirkulasi udara baik dengan posisi kepala sikat menghadap ke atas.',
        image: LIVINSEA_IMAGES.miswakCareUpright,
      },
      {
        title: 'Hindari Air Tergenang & Bahan Keras',
        description:
          'Jangan merendam kepala sikat di dalam air tergenang atau cairan pembersih keras agar khasiat alami siwak & kuarsa tetap terjaga.',
        image: LIVINSEA_IMAGES.miswakCareDryTray,
      },
      {
        title: 'Tiriskan Sebelum Tutup Wadah Travel',
        description:
          'Untuk varian Siwak Portable, pastikan bulu sikat sudah ditiriskan sebelum dimasukkan kembali ke dalam wadah pelindung saat bepergian.',
        image: LIVINSEA_IMAGES.miswakCarePortableCase,
      },
    ],
    faqEyebrow: 'Pertanyaan Umum (FAQ)',
    faqs: [
      {
        id: 'faq-no-toothpaste',
        question:
          'Mengapa tidak perlu memakai pasta gigi dan berapa lama masa pakainya?',
        answer:
          'Bulu sikat mengandung khasiat kayu siwak dan kuarsa alami sehingga cukup digunakan dengan air bersih saja tanpa pasta gigi. Sikat gigi ini dapat digunakan sesering mungkin hingga 30–45 hari pemakaian.',
      },
      {
        id: 'faq-clean-care',
        question:
          'Bagaimana cara menjaga kebersihan bulu kuarsa dan siwak sehari-hari?',
        answer:
          'Bilas bulu sikat di bawah air bersih mengalir setiap selesai menyikat gigi, kibaskan sisa air, dan letakkan di area yang kering serta bersirkulasi udara baik. Khusus Siwak Portable, gunakan wadah pelindungnya saat disimpan di dalam tas perjalanan.',
      },
      {
        id: 'faq-claim-consult',
        question:
          'Bagaimana cara klaim konsultasi gratis dengan dokter gigi spesialis?',
        answer:
          'Setiap pembelian produk Miswak Toothbrush Indonesia berhak memperoleh konsultasi gratis dengan dokter gigi spesialis kami. Anda cukup menghubungi tim kami melalui WhatsApp resmi (+62 812-5265-5373), email miswak.id@livinseaasia.com, atau ajukan melalui form kontak dengan menyertakan informasi pembelian Anda.',
        actionType: 'dental-consult',
        actionLabel: 'Ajukan Klaim Konsultasi Gratis',
      },
      {
        id: 'faq-charity-users',
        question:
          'Siapa saja yang dapat memakainya dan bagaimana program sedekahnya?',
        answer:
          'Produk ini praktis digunakan untuk anak-anak, ibu hamil, orang tua, anak berkebutuhan khusus, pasien bedrest, perjalanan Haji & Umroh, maupun pemakaian normal sehari-hari. Bersiwak juga mengikuti sunnah dalam Islam, dan setiap pembelian Anda turut menyalurkan bagian sedekah untuk kegiatan amal/sosial.',
      },
    ],
  },
};

const CONTENT_EN: MiswakExtraContent = {
  orderBuilder: {
    eyebrow: 'Quick Order',
    heading: 'Package & Quantity Selector',
    subheading:
      'Choose a usage category (personal, Hajj & Umrah travel pack, or reseller), adjust the quantity for each variant, and send directly via WhatsApp or the Contact Form.',
    step1Label: '1. Select Package Category',
    step2Label: '2. Adjust Variant Quantities',
    step3Label: '3. Additional Details (Optional)',
    packages: {
      personal: {
        title: 'Personal & Family',
        subtitle: 'Balanced starter combination for daily home oral care.',
      },
      hajj_umrah: {
        title: 'Hajj & Umrah Pack',
        subtitle: 'Convenient toothpaste-free brushes for pilgrimage & travel groups.',
      },
      reseller: {
        title: 'Reseller & Community',
        subtitle: 'Bulk starter quantities for retail partners, schools, or social programs.',
      },
    },
    variantSubtitles: {
      regular: 'Miswak & Natural Ceramics · 100% Japanese Quality',
      smart: 'Natural Miswak Extract Bristles · Faceted crystal handle',
      portable: 'Includes hygienic travel protective case for Travel, School & Office',
      potatan_kids: 'For children ages 1–5 years · Extra-soft & gentle bristles',
    },
    unitLabel: 'pcs',
    decreasePrefix: 'Decrease quantity of',
    increasePrefix: 'Increase quantity of',
    quantityInputPrefix: 'Quantity of',
    nameLabel: 'Your Name (Optional)',
    namePlaceholder: 'e.g. Budi Santoso',
    notesLabel: 'Additional Notes (Optional)',
    notesPlaceholder: 'e.g. Umrah departure date or delivery request',
    actionPanelTitle: 'Send Order',
    totalUnitsLabel: 'Total Units',
    emptyWarning:
      'Select at least 1 pc from any variant to enable the WhatsApp button.',
    sendWhatsAppCta: 'Send via WhatsApp',
    sendViaFormCta: 'Send via Contact Form',
    resetQuantities: 'Reset to 0',
  },
  guideAndFaq: {
    guideEyebrow: 'Usage & Care Guide',
    guideHeading: 'How to Use Without Toothpaste & Keep Quartz Clean',
    guideSubheading:
      'Every Miswak Toothbrush Indonesia brush works cleanly without toothpaste and can be used as often as needed for up to 30–45 days.',
    steps: [
      {
        stepNumber: '01',
        title: 'Wet the Bristles (No Toothpaste Needed)',
        description:
          'Simply moisten the bristles with clean water. The natural miswak wood and quartz minerals infused in the bristles clean effectively without toothpaste.',
        image: LIVINSEA_IMAGES.miswakStepWet,
      },
      {
        stepNumber: '02',
        title: 'Brush Gently as Needed (30–45 Days)',
        description:
          'Brush teeth and gums gently. Practical anytime—at home, school, office, or during Hajj & Umrah travel—lasting up to 30–45 days of regular use.',
        image: LIVINSEA_IMAGES.miswakStepBrush,
      },
      {
        stepNumber: '03',
        title: 'Rinse Thoroughly & Air Dry',
        description:
          'Rinse the quartz and miswak bristles under clean running water after each use and shake off excess water before storing.',
        image: LIVINSEA_IMAGES.miswakStepDry,
      },
    ],
    careTitle: 'Tips to Keep Quartz & Miswak Hygienic',
    careTips: [
      {
        title: 'Store Upright with Good Airflow',
        description:
          'Store upright in a dry, well-ventilated spot so the bristles dry quickly between uses.',
        image: LIVINSEA_IMAGES.miswakCareUpright,
      },
      {
        title: 'Avoid Standing Water & Harsh Cleaners',
        description:
          'Avoid soaking the brush head in standing water or harsh chemical solutions to preserve natural miswak & quartz properties.',
        image: LIVINSEA_IMAGES.miswakCareDryTray,
      },
      {
        title: 'Dry Bristles Before Capping Travel Case',
        description:
          'For Siwak Portable, shake the bristles dry before closing the protective travel case.',
        image: LIVINSEA_IMAGES.miswakCarePortableCase,
      },
    ],
    faqEyebrow: 'Frequently Asked Questions',
    faqs: [
      {
        id: 'faq-no-toothpaste',
        question:
          'Why is toothpaste not required and how long does each brush last?',
        answer:
          'The bristles are infused with natural miswak wood and natural quartz, so water alone is sufficient. Each toothbrush can be used as often as needed for up to 30–45 days.',
      },
      {
        id: 'faq-clean-care',
        question:
          'How should I clean and maintain the quartz and miswak bristles?',
        answer:
          'Rinse thoroughly under clean running water after brushing, shake off excess moisture, and store in a dry, ventilated place. When carrying Siwak Portable, dry the bristles briefly before enclosing them in the protective case.',
      },
      {
        id: 'faq-claim-consult',
        question:
          'How do I claim my free specialist dentist consultation?',
        answer:
          'Every purchase includes a free consultation with our specialist dentists. Simply contact our Miswak team via WhatsApp (+62 812-5265-5373), email miswak.id@livinseaasia.com, or submit the contact form referencing your Miswak purchase.',
        actionType: 'dental-consult',
        actionLabel: 'Request Free Consultation',
      },
      {
        id: 'faq-charity-users',
        question:
          'Who is it suitable for and how does the charity allocation work?',
        answer:
          'It is designed for everyday use as well as travel, children, pregnant mothers, seniors, children with special needs, bedrest patients, and Hajj & Umrah pilgrims. Every purchase also channels a charity portion toward social/humanitarian causes.',
      },
    ],
  },
};

export function getMiswakExtraContent(lang: Language): MiswakExtraContent {
  return lang === 'id' ? CONTENT_ID : CONTENT_EN;
}
