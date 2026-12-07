/**
 * Strip tone marks and normalize ü/Ü (including toned variants ǖǘǚǜ) to "v"
 * so users can search Pinyin without diacritics (e.g. "yeye", "lv", "nv").
 */
export function normalizePinyin(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/u\u0308/g, 'v')
    .replace(/[\u0300-\u036f]/g, '');
}
