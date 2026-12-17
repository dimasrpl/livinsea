import type { DivisionId, DivisionInfo } from '../data/livinseaData';

export function filterDivisions(
  divisions: DivisionInfo[],
  selectedId: DivisionId | 'all',
  query = '',
): DivisionInfo[] {
  const normalized = query.trim().toLowerCase();
  return divisions.filter((div) => {
    const matchesDivision = selectedId === 'all' || div.id === selectedId;
    if (!matchesDivision) return false;
    if (!normalized) return true;
    const inFeatures = div.features.some(
      (f) =>
        f.title.toLowerCase().includes(normalized) ||
        f.description.toLowerCase().includes(normalized),
    );
    return (
      div.title.toLowerCase().includes(normalized) ||
      div.summary.toLowerCase().includes(normalized) ||
      inFeatures
    );
  });
}

export function getDivisionById(
  divisions: DivisionInfo[],
  id: DivisionId,
): DivisionInfo {
  return divisions.find((d) => d.id === id) ?? divisions[0];
}
