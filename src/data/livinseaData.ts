export type PageId = 'home' | 'seafood' | 'dental' | 'miswak' | 'contact';

export type DivisionId = 'seafood' | 'dental' | 'miswak';

export interface DivisionFeature {
  id: string;
  title: string;
  description: string;
  image?: string;
}

export interface DivisionInfo {
  id: DivisionId;
  pageId: PageId;
  shortTitle: string;
  title: string;
  languageLabel: string;
  summary: string;
  image: string;
  contactHeading: string;
  whatsappDisplay: string;
  whatsappHref: string;
  email?: string;
  emailHref?: string;
  mapsUrl?: string;
  mapsLabel?: string;
  features: DivisionFeature[];
}

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const LIVINSEA_IMAGES = {
  seafoodLogo: assetUrl('/assets/legacy/logo-udang.png'),
  seafoodQc: assetUrl('/src/assets/images/seafood_qc_hd_1797516545562.jpg'),
  seafoodSupplier: assetUrl('/src/assets/images/seafood_supplier_hd_1797516547125.jpg'),
  seafoodProject: assetUrl('/src/assets/images/seafood_project_hd_1797516545969.jpg'),
  dentalLogo: assetUrl('/assets/legacy/logo-gigi.png'),
  dentalClinic: assetUrl('/src/assets/images/dental_edukasi_hd_1797516548753.jpg'),
  dentalEducation: assetUrl('/src/assets/images/dental_edukasi_hd_1797516548753.jpg'),
  dentalTreatment: assetUrl('/src/assets/images/dental_tindakan_hd_1797516547609.jpg'),
  dentalMaintenance: assetUrl('/src/assets/images/dental_perawatan_hd_1797516548822.jpg'),
  miswakFirstInWorld: assetUrl('/src/assets/images/miswak_pertama_hd_1797546573901.jpg'),
  miswakAllNeeds: assetUrl('/src/assets/images/miswak_kebutuhan_hd_1797546573768.jpg'),
  miswakCharityBenefit: assetUrl('/src/assets/images/miswak_sedekah_hd_1797546577624.jpg'),
  miswakProduct: assetUrl('/assets/aistudio/Gambar_2_Siwak_Smart_2220cc42.jpg'),
  miswakLifestyle: assetUrl('/assets/aistudio/Gambar_5_Siwak_Portable_8cea19e1.jpg'),
  miswakRegular: assetUrl('/assets/aistudio/Gambar_4_Siwak_Regular_5429b509.jpg'),
  miswakSmart: assetUrl('/assets/aistudio/Gambar_2_Siwak_Smart_2220cc42.jpg'),
  miswakPortable: assetUrl('/assets/aistudio/Gambar_5_Siwak_Portable_8cea19e1.jpg'),
  miswakPotatanKids: assetUrl('/assets/aistudio/Sikat_Gigi_Potatan_Biru_dan_Pink_fbc96df1.png'),
  miswakStepWet: assetUrl('/src/assets/images/miswak_step_wet_1797414712227.jpg'),
  miswakStepBrush: assetUrl('/src/assets/images/miswak_step_brush_1797414711861.jpg'),
  miswakStepDry: assetUrl('/src/assets/images/miswak_step_dry_1797414713485.jpg'),
  miswakCareUpright: assetUrl('/src/assets/images/miswak_care_upright_1797416685346.jpg'),
  miswakCareDryTray: assetUrl('/src/assets/images/miswak_care_dry_tray_1797416685883.jpg'),
  miswakCarePortableCase: assetUrl('/src/assets/images/miswak_care_portable_case_1797416684262.jpg'),
} as const;

export const SITE_BRAND = {
  companyName: 'Livinsea Cakrawala Asia',
  shortName: 'Livinseaasia',
  tagline: 'We aim quality',
  sectionHeading: 'Our quality services & products',
  copyright: 'Copyright © 2026 Livinseaasia',
} as const;

export const DIVISIONS: DivisionInfo[] = [
  {
    id: 'seafood',
    pageId: 'seafood',
    shortTitle: 'Livinsea-food & inspection',
    title: 'Livinsea-food & inspection',
    languageLabel: 'Indonesia Seafood QC & Export',
    summary:
      'Seafood QC inspection, trusted Indonesian supplier connections, translation & trip support, and new processing facility project setup.',
    image: LIVINSEA_IMAGES.seafoodSupplier,
    contactHeading: 'For more details, contact us:',
    whatsappDisplay: '+62 811-5814-788',
    whatsappHref: 'https://api.whatsapp.com/send?phone=628115814788&text=',
    email: 'indonesia@livinseaasia.com',
    emailHref: 'mailto:indonesia@livinseaasia.com',
    features: [
      {
        id: 'qc-inspection',
        title: 'Seafood QC Inspection',
        description:
          'Indonesia is one of the biggest exporter of seafood in the world. We provide inspection service to help you maintain quality from all of your packers in Indonesia. The budget is fair, honest, and transparent.',
        image: LIVINSEA_IMAGES.seafoodQc,
      },
      {
        id: 'find-supplier',
        title: 'Find & Meet Supplier',
        description:
          'You might find it is difficult to find trusted and reliable supplier in Indonesia. With us, we can connect you without any pain. We can arrange your trip and become your translator at the same time.',
        image: LIVINSEA_IMAGES.seafoodSupplier,
      },
      {
        id: 'new-project',
        title: 'Set Up New Project',
        description:
          'We can be a part of your new project. Factory layout, quality management system, preparation for certification, etc.',
        image: LIVINSEA_IMAGES.seafoodProject,
      },
    ],
  },
  {
    id: 'dental',
    pageId: 'dental',
    shortTitle: 'Klinik Gigi Anak',
    title: 'Livinsea Pediatric Dental Care (Klinik Gigi Anak)',
    languageLabel: 'Layanan Kesehatan Gigi Anak',
    summary:
      'Edukasi & pencegahan kesehatan gigi anak sejak dini, tindakan & pengobatan spesifik anak, serta perawatan gigi dan mulut berkelanjutan.',
    image: LIVINSEA_IMAGES.dentalClinic,
    contactHeading: 'Temukan kami di :',
    whatsappDisplay: '+62 812-1638-2775',
    whatsappHref: 'https://api.whatsapp.com/send?phone=6281216382775&text=',
    mapsUrl:
      'https://www.google.com/maps/dir//livinsea+pediatric+dental+care/@-7.4303412,112.6728131,13z/data=!4m8!4m7!1m0!1m5!1m1!1s0x2dd7e7dd3aefd331:0xc06e314257f029fd!2m2!1d112.7239451!2d-7.4699096',
    mapsLabel: 'Livinsea Pediatric Dental Care (Google Maps)',
    features: [
      {
        id: 'edukasi-pencegahan',
        title: 'Edukasi & Pencegahan',
        description:
          'Mengenalkan cara menjaga kesehatan gigi & mulut kepada anak sejak dini adalah sangat penting. Peran serta aktif dari orang tua adalah kuncinya. Dokter gigi kami akan membantu anda.',
        image: LIVINSEA_IMAGES.dentalEducation,
      },
      {
        id: 'tindakan-pengobatan',
        title: 'Tindakan & Pengobatan',
        description:
          'Masalah kesehatan gigi dan mulut pada anak membutuhkan tindakan pengobatan yang spesifik mengingat kondisi fisik dan mental setiap anak yang berbeda. Dokter gigi kami akan membantu anda memberikan tindakan yang tepat.',
        image: LIVINSEA_IMAGES.dentalTreatment,
      },
      {
        id: 'perawatan',
        title: 'Perawatan',
        description:
          'Perawatan adalah bagian yang penting untuk menjaga kondisi kesehatan gigi dan mulut anak anda tetap dalam kondisi prima.',
        image: LIVINSEA_IMAGES.dentalMaintenance,
      },
    ],
  },
  {
    id: 'miswak',
    pageId: 'miswak',
    shortTitle: 'Miswak Toothbrush Indonesia',
    title: 'Miswak Toothbrush Indonesia',
    languageLabel: 'Sikat Gigi Siwak & Kuarsa Alami',
    summary:
      'Sikat gigi yang mengandung khasiat kayu siwak dan kuarsa alami tanpa perlu pasta gigi, praktis untuk segala kebutuhan serta dilengkapi program sedekah dan konsultasi dokter gigi.',
    image: LIVINSEA_IMAGES.miswakProduct,
    contactHeading: 'Hubungi kami :',
    whatsappDisplay: '+62 812-1638-2775',
    whatsappHref: 'https://api.whatsapp.com/send?phone=6281216382775&text=',
    features: [
      {
        id: 'pertama-di-dunia',
        title: 'Pertama di Dunia',
        description:
          'Sikat gigi yang mengandung khasiat kayu siwak dan kuarsa alami. Tidak perlu memakai pasta gigi dan dapat digunakan sesering mungkin hingga 30-45 hari pemakaian.',
        image: LIVINSEA_IMAGES.miswakFirstInWorld,
      },
      {
        id: 'segala-kebutuhan',
        title: 'Untuk Segala Kebutuhan',
        description:
          'Praktis dibawa untuk perjalanan, digunakan untuk anak-anak, ibu hamil, orang tua, anak berkebutuhan khusus, bedrest, haji & umroh, dan untuk pemakaian normal sehari-hari. Bersiwak juga mengikuti sunnah dalam Islam.',
        image: LIVINSEA_IMAGES.miswakAllNeeds,
      },
      {
        id: 'sedekah-benefit',
        title: 'Sedekah dan Benefit',
        description:
          'Setiap pembelian anda terdapat bagian sedekah yang kami salurkan untuk kegiatan amal/ sosial. Anda juga memperoleh konsultasi gratis dengan dokter gigi spesialis kami.',
        image: LIVINSEA_IMAGES.miswakCharityBenefit,
      },
    ],
  },
];
