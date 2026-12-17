import test from 'node:test';
import assert from 'node:assert/strict';
import { DIVISIONS } from '../data/livinseaData';
import { filterDivisions, getDivisionById } from './filters';

test('filterDivisions returns all three livinseaasia.com divisions when filter is all', () => {
  const result = filterDivisions(DIVISIONS, 'all', '');
  assert.equal(result.length, 3);
});

test('filterDivisions matches seafood, dental, and miswak features by search query', () => {
  const qcMatch = filterDivisions(DIVISIONS, 'all', 'Seafood QC Inspection');
  assert.equal(qcMatch.length, 1);
  assert.equal(qcMatch[0].id, 'seafood');

  const dentalMatch = filterDivisions(DIVISIONS, 'all', 'Klinik Gigi Anak');
  assert.equal(dentalMatch.length, 1);
  assert.equal(dentalMatch[0].id, 'dental');

  const miswakMatch = filterDivisions(DIVISIONS, 'all', 'kuarsa alami');
  assert.equal(miswakMatch.length, 1);
  assert.equal(miswakMatch[0].id, 'miswak');
});

import { getDivisionsByLanguage, getSiteStrings } from '../data/i18n';

test('getDivisionById retrieves the requested division accurately', () => {
  const dental = getDivisionById(DIVISIONS, 'dental');
  const miswak = getDivisionById(DIVISIONS, 'miswak');
  assert.equal(dental.id, 'dental');
  assert.equal(dental.email, undefined);
  assert.equal(miswak.id, 'miswak');
  assert.equal(miswak.email, undefined);
});

test('getDivisionsByLanguage switches division copy between Indonesian and English', () => {
  const idDivisions = getDivisionsByLanguage('id');
  const enDivisions = getDivisionsByLanguage('en');

  assert.equal(idDivisions[0].features[0].title, 'Inspeksi QC Hasil Laut');
  assert.equal(enDivisions[0].features[0].title, 'Seafood QC Inspection');
  assert.equal(idDivisions[1].features[0].title, 'Edukasi & Pencegahan');
  assert.equal(enDivisions[1].features[0].title, 'Education & Prevention');

  assert.equal(getSiteStrings('id').nav.home, 'Beranda');
  assert.equal(getSiteStrings('en').nav.home, 'Home');
});
