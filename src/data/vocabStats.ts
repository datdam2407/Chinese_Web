import type { VocabLevel } from '../types/learning';

/**
 * Lightweight vocabulary catalog counts (kept separate from actual wordlists
 * so the landing page never bundles vocabulary data).
 */
export const VOCAB_LEVEL_COUNTS: Record<Exclude<VocabLevel, 'ALL'>, number> = {
  'HSK 1': 500,
  'HSK 2': 771,
  'HSK 3': 301,
  'HSK 4': 600,
  'HSK 5': 1300,
  'HSK 6': 2500,
};

export const TOTAL_VOCAB_COUNT = Object.values(VOCAB_LEVEL_COUNTS).reduce(
  (sum, count) => sum + count,
  0
);
