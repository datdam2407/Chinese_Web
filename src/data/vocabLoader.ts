import type { VocabLevel } from '../types/learning';
import type { IndexedVocabItem } from './vocabTuple';

export type { IndexedVocabItem };

export type ConcreteVocabLevel = Exclude<VocabLevel, 'ALL'>;

export const HSK_LEVEL_ORDER: readonly ConcreteVocabLevel[] = [
  'HSK 1',
  'HSK 2',
  'HSK 3',
  'HSK 4',
  'HSK 5',
  'HSK 6',
  'HSK 7–9',
];

const levelCache = new Map<ConcreteVocabLevel, readonly IndexedVocabItem[]>();
const inFlight = new Map<
  ConcreteVocabLevel,
  Promise<readonly IndexedVocabItem[]>
>();

async function importLevelChunk(
  level: ConcreteVocabLevel
): Promise<readonly IndexedVocabItem[]> {
  switch (level) {
    case 'HSK 1': {
      const mod = await import('./hsk1VocabData');
      return mod.HSK1_VOCAB;
    }
    case 'HSK 2': {
      const mod = await import('./hsk2VocabData');
      return mod.HSK2_VOCAB;
    }
    case 'HSK 3': {
      const mod = await import('./hsk3VocabData');
      return mod.HSK3_VOCAB;
    }
    case 'HSK 4': {
      const mod = await import('./hsk4VocabData');
      return mod.HSK4_VOCAB;
    }
    case 'HSK 5': {
      const mod = await import('./hsk5VocabData');
      return mod.HSK5_VOCAB;
    }
    case 'HSK 6': {
      const mod = await import('./hsk6VocabData');
      return mod.HSK6_VOCAB;
    }
    case 'HSK 7–9': {
      const [part1, part2] = await Promise.all([
        import('./hsk7_9Part1Data'),
        import('./hsk7_9Part2Data'),
      ]);
      return [...part1.HSK7_9_PART1_VOCAB, ...part2.HSK7_9_PART2_VOCAB];
    }
  }
}

async function loadSingleLevel(
  level: ConcreteVocabLevel
): Promise<readonly IndexedVocabItem[]> {
  const cached = levelCache.get(level);
  if (cached) return cached;

  const existingPromise = inFlight.get(level);
  if (existingPromise) return existingPromise;

  const promise = importLevelChunk(level)
    .then((items) => {
      levelCache.set(level, items);
      inFlight.delete(level);
      return items;
    })
    .catch((error: unknown) => {
      inFlight.delete(level);
      throw error;
    });

  inFlight.set(level, promise);
  return promise;
}

export function getCachedVocab(
  level: VocabLevel
): readonly IndexedVocabItem[] | null {
  if (level === 'ALL') {
    const allChunks: IndexedVocabItem[] = [];
    for (const lvl of HSK_LEVEL_ORDER) {
      const chunk = levelCache.get(lvl);
      if (!chunk) return null;
      allChunks.push(...chunk);
    }
    return allChunks;
  }
  return levelCache.get(level) ?? null;
}

export async function loadVocabByLevel(
  level: VocabLevel
): Promise<readonly IndexedVocabItem[]> {
  if (level === 'ALL') {
    const chunks = await Promise.all(HSK_LEVEL_ORDER.map(loadSingleLevel));
    return chunks.flat();
  }
  return loadSingleLevel(level);
}
