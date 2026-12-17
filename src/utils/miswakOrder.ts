export type MiswakVariantId = 'regular' | 'smart' | 'portable' | 'potatan_kids';

export type MiswakPackageType = 'personal' | 'hajj_umrah' | 'reseller';

export type MiswakQuantities = Record<MiswakVariantId, number>;

export interface MiswakOrderSelection {
  packageType: MiswakPackageType;
  quantities: MiswakQuantities;
  customerName: string;
  notes: string;
}

export const MISWAK_VARIANT_NAMES: Record<MiswakVariantId, string> = {
  regular: 'Siwak Regular',
  smart: 'Siwak Smart',
  portable: 'Siwak Portable',
  potatan_kids: 'Potatan Kids Series',
};

export const MISWAK_PACKAGE_PRESETS: Record<MiswakPackageType, MiswakQuantities> = {
  personal: {
    regular: 1,
    smart: 1,
    portable: 1,
    potatan_kids: 1,
  },
  hajj_umrah: {
    regular: 2,
    smart: 2,
    portable: 4,
    potatan_kids: 0,
  },
  reseller: {
    regular: 10,
    smart: 10,
    portable: 10,
    potatan_kids: 10,
  },
};

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(999, Math.floor(value)));
}

export function getTotalUnits(quantities: MiswakQuantities): number {
  return (Object.keys(MISWAK_VARIANT_NAMES) as MiswakVariantId[]).reduce(
    (sum, id) => sum + clampQuantity(quantities[id]),
    0,
  );
}

export function applyPackagePreset(
  packageType: MiswakPackageType,
): MiswakQuantities {
  return { ...MISWAK_PACKAGE_PRESETS[packageType] };
}

function getPackageLabel(
  packageType: MiswakPackageType,
  lang: 'id' | 'en',
): string {
  if (lang === 'id') {
    if (packageType === 'personal') return 'Kebutuhan Pribadi & Keluarga';
    if (packageType === 'hajj_umrah') return 'Paket Perjalanan Haji & Umroh';
    return 'Paket Reseller / Komunitas';
  }
  if (packageType === 'personal') return 'Personal & Family Use';
  if (packageType === 'hajj_umrah') return 'Hajj & Umrah Travel Pack';
  return 'Reseller / Community Pack';
}

export function buildMiswakWhatsAppSummary(
  selection: MiswakOrderSelection,
  lang: 'id' | 'en',
): string {
  const packageLabel = getPackageLabel(selection.packageType, lang);
  const total = getTotalUnits(selection.quantities);
  const items = (Object.keys(MISWAK_VARIANT_NAMES) as MiswakVariantId[])
    .filter((id) => clampQuantity(selection.quantities[id]) > 0)
    .map(
      (id) =>
        `- ${MISWAK_VARIANT_NAMES[id]}: ${clampQuantity(selection.quantities[id])} pcs`,
    );

  const nameClean = selection.customerName.trim();
  const notesClean = selection.notes.trim();

  if (lang === 'id') {
    const lines = [
      'Halo Tim Miswak Toothbrush Indonesia,',
      `Saya ingin memesan / menanyakan paket berikut:`,
      `Kategori Paket: ${packageLabel}`,
      ...(items.length > 0 ? items : ['- Belum ada varian dipilih']),
      `Total Jumlah: ${total} pcs`,
    ];
    if (nameClean) lines.push(`Nama: ${nameClean}`);
    if (notesClean) lines.push(`Catatan: ${notesClean}`);
    lines.push('Mohon informasi ketersediaan dan langkah pemesanan selanjutnya. Terima kasih.');
    return lines.join('\n');
  }

  const lines = [
    'Hello Miswak Toothbrush Indonesia Team,',
    'I would like to order / inquire about the following pack:',
    `Package Category: ${packageLabel}`,
    ...(items.length > 0 ? items : ['- No variant selected yet']),
    `Total Quantity: ${total} pcs`,
  ];
  if (nameClean) lines.push(`Name: ${nameClean}`);
  if (notesClean) lines.push(`Notes: ${notesClean}`);
  lines.push('Please share availability and next ordering steps. Thank you.');
  return lines.join('\n');
}

export function buildMiswakWhatsAppHref(
  phoneDigits: string,
  summaryText: string,
): string {
  const cleanPhone = phoneDigits.replace(/[^\d]/g, '');
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(summaryText)}`;
}
