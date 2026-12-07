import type { VocabLevel } from '../types/learning';

/**
 * Official CTI HSK 3.0 (CLEC 11/2025) vocabulary counts across Levels 1–9.
 * Kept separate from wordlists so the landing page never bundles vocab data.
 */
export const VOCAB_LEVEL_COUNTS: Record<Exclude<VocabLevel, 'ALL'>, number> = {
  'HSK 1': 300,
  'HSK 2': 277,
  'HSK 3': 507,
  'HSK 4': 1000,
  'HSK 5': 1600,
  'HSK 6': 1800,
  'HSK 7–9': 5600,
};

export const HSK30_TIER_SUMMARY = {
  elementary:
    VOCAB_LEVEL_COUNTS['HSK 1'] +
    VOCAB_LEVEL_COUNTS['HSK 2'] +
    VOCAB_LEVEL_COUNTS['HSK 3'],
  intermediate:
    VOCAB_LEVEL_COUNTS['HSK 4'] +
    VOCAB_LEVEL_COUNTS['HSK 5'] +
    VOCAB_LEVEL_COUNTS['HSK 6'],
  advanced: VOCAB_LEVEL_COUNTS['HSK 7–9'],
} as const;

export const TOTAL_VOCAB_COUNT = Object.values(VOCAB_LEVEL_COUNTS).reduce(
  (sum, count) => sum + count,
  0
);
