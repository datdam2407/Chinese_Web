import type { VocabLevel } from '../types/learning';

/**
 * Lightweight vocabulary catalog counts (kept separate from actual wordlists
 * so the landing page never bundles vocabulary data).
 */
export const VOCAB_LEVEL_COUNTS: Record<Exclude<VocabLevel, 'ALL'>, number> = {
  'HSK 1': 150,
  'HSK 2': 200,
  'HSK 3': 300,
  'HSK 4': 10,
  'HSK 5': 10,
  'HSK 6': 10,
};

export const TOTAL_VOCAB_COUNT = Object.values(VOCAB_LEVEL_COUNTS).reduce(
  (sum, count) => sum + count,
  0
);
