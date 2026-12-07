import type { VocabItem, VocabLevel } from '../types/learning';
import { normalizePinyin } from '../utils/pinyin';

export type RawVocabTuple = readonly [
  idNum: number,
  topic: string,
  hanzi: string,
  pinyin: string,
  pos: string,
  meaning: string,
  exCn?: string,
  exPy?: string,
  exVi?: string,
  imageKeyword?: string,
];

export interface IndexedVocabItem extends VocabItem {
  readonly searchPinyinLower: string;
  readonly searchPinyinNorm: string;
  readonly searchMeaningLower: string;
  readonly searchTopicLower: string;
}

export function inflateVocabTuples(
  level: Exclude<VocabLevel, 'ALL'>,
  idPrefix: string,
  rows: readonly RawVocabTuple[]
): readonly IndexedVocabItem[] {
  return rows.map(
    ([
      idNum,
      topic,
      hanzi,
      pinyin,
      pos,
      meaning,
      exCn = '',
      exPy = '',
      exVi = '',
      imageKeyword,
    ]) => ({
      id: `${idPrefix}-${idNum}`,
      level,
      topic,
      hanzi,
      pinyin,
      pos,
      meaning,
      exCn,
      exPy,
      exVi,
      ...(imageKeyword ? { imageKeyword } : {}),
      searchPinyinLower: pinyin.toLowerCase(),
      searchPinyinNorm: normalizePinyin(pinyin),
      searchMeaningLower: meaning.toLowerCase(),
      searchTopicLower: topic.toLowerCase(),
    })
  );
}
