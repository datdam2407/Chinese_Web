import type { VocabItem } from '../types/learning';
import { normalizePinyin } from '../utils/pinyin';
import { HSK1_VOCAB_150 } from './hsk1VocabData';
import { HSK2_VOCAB_200 } from './hsk2VocabData';
import { HSK3_VOCAB_300 } from './hsk3VocabData';
import { HSK_ADVANCED_VOCAB } from './hskAdvancedVocabData';

export interface IndexedVocabItem extends VocabItem {
  readonly searchPinyinLower: string;
  readonly searchPinyinNorm: string;
  readonly searchMeaningLower: string;
  readonly searchTopicLower: string;
}

const RAW_VOCAB_DATA: VocabItem[] = [
  ...HSK1_VOCAB_150,
  ...HSK2_VOCAB_200,
  ...HSK3_VOCAB_300,
  ...HSK_ADVANCED_VOCAB,
];

/**
 * Pre-indexed vocabulary catalog so instant search avoids recomputing
 * Unicode NFD normalization and toLowerCase() across 680 items per keystroke.
 */
export const VOCAB_DATA: readonly IndexedVocabItem[] = RAW_VOCAB_DATA.map(
  (item) => ({
    ...item,
    searchPinyinLower: item.pinyin.toLowerCase(),
    searchPinyinNorm: normalizePinyin(item.pinyin),
    searchMeaningLower: item.meaning.toLowerCase(),
    searchTopicLower: item.topic ? item.topic.toLowerCase() : '',
  })
);
