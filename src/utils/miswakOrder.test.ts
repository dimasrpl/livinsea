import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyPackagePreset,
  buildMiswakWhatsAppHref,
  buildMiswakWhatsAppSummary,
  clampQuantity,
  getTotalUnits,
} from './miswakOrder';

test('applyPackagePreset returns expected initial quantities for personal, hajj_umrah, and reseller', () => {
  const personal = applyPackagePreset('personal');
  assert.equal(personal.potatan_kids, 1);
  assert.equal(getTotalUnits(personal), 4);

  const hajj = applyPackagePreset('hajj_umrah');
  assert.equal(hajj.portable, 4);
  assert.equal(hajj.potatan_kids, 0);
  assert.equal(getTotalUnits(hajj), 8);

  const reseller = applyPackagePreset('reseller');
  assert.equal(reseller.potatan_kids, 10);
  assert.equal(getTotalUnits(reseller), 40);
});

test('clampQuantity prevents negative and fractional quantities', () => {
  assert.equal(clampQuantity(-5), 0);
  assert.equal(clampQuantity(3.9), 3);
  assert.equal(clampQuantity(Number.NaN), 0);
  assert.equal(clampQuantity(1500), 999);
});

test('buildMiswakWhatsAppSummary and href format Indonesian and English order summaries cleanly', () => {
  const summaryId = buildMiswakWhatsAppSummary(
    {
      packageType: 'hajj_umrah',
      quantities: { regular: 2, smart: 0, portable: 5, potatan_kids: 1 },
      customerName: 'Ahmad',
      notes: 'Keberangkatan bulan depan',
    },
    'id',
  );

  assert.ok(summaryId.includes('Paket Perjalanan Haji & Umroh'));
  assert.ok(summaryId.includes('- Siwak Regular: 2 pcs'));
  assert.ok(!summaryId.includes('Siwak Smart'));
  assert.ok(summaryId.includes('- Siwak Portable: 5 pcs'));
  assert.ok(summaryId.includes('- Potatan Kids Series: 1 pcs'));
  assert.ok(summaryId.includes('Total Jumlah: 8 pcs'));
  assert.ok(summaryId.includes('Nama: Ahmad'));

  const summaryEn = buildMiswakWhatsAppSummary(
    {
      packageType: 'reseller',
      quantities: { regular: 10, smart: 10, portable: 10, potatan_kids: 10 },
      customerName: '',
      notes: '',
    },
    'en',
  );
  assert.ok(summaryEn.includes('Reseller / Community Pack'));
  assert.ok(summaryEn.includes('Total Quantity: 40 pcs'));

  const href = buildMiswakWhatsAppHref('+62 812-5265-5373', summaryId);
  assert.ok(href.startsWith('https://api.whatsapp.com/send?phone=6281252655373&text='));
  assert.ok(href.includes(encodeURIComponent('Total Jumlah: 8 pcs')));
});
