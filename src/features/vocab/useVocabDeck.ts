import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  getCachedVocab,
  loadVocabByLevel,
  type IndexedVocabItem,
} from '../../data/vocabLoader';
import { isStringArray, useLocalStorage } from '../../hooks/useLocalStorage';
import type { VocabLevel } from '../../types/learning';
import { normalizePinyin } from '../../utils/pinyin';

export type MasteryFilter = 'all' | 'review' | 'unmastered' | 'mastered';
export type ListDisplayStyle = 'table' | 'cards';

export const BATCH_SIZE = 40;
export const MAX_ALL_BATCH_ITEMS = 200;
const MASTERED_STORAGE_KEY = 'hanngutuhoc_mastered_vocab';
const REVIEW_STORAGE_KEY = 'hanngutuhoc_review_vocab';

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function useVocabDeck(levelFilter: VocabLevel) {
  const [levelItems, setLevelItems] = useState<readonly IndexedVocabItem[]>(
    () => getCachedVocab(levelFilter) ?? []
  );
  const [isLoading, setIsLoading] = useState<boolean>(
    () => getCachedVocab(levelFilter) === null
  );
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const deferredQuery = useDeferredValue(searchQuery);
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'list' | 'flashcard'>('list');
  const [listStyle, setListStyle] = useState<ListDisplayStyle>('table');
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');
  // Default to first batch (40 items) so large levels (up to 5,972 words) render effortlessly
  const [batchIndex, setBatchIndex] = useState<number | 'ALL'>(0);

  // Flashcard state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [reverseFace, setReverseFace] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);

  const [masteredIds, setMasteredIds] = useLocalStorage<string[]>(
    MASTERED_STORAGE_KEY,
    [],
    isStringArray
  );
  const [reviewIds, setReviewIds] = useLocalStorage<string[]>(
    REVIEW_STORAGE_KEY,
    [],
    isStringArray
  );

  // O(1) lookup sets
  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const reviewSet = useMemo(() => new Set(reviewIds), [reviewIds]);

  const isShuffled = shuffledOrder !== null;

  const resetCursor = useCallback((resetBatchTo: number | 'ALL' = 0) => {
    setBatchIndex(resetBatchTo);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setShuffledOrder(null);
  }, []);

  const retryLoad = useCallback(() => {
    setReloadToken((n) => n + 1);
  }, []);

  // Load selected HSK level chunk dynamically (cached per level)
  useEffect(() => {
    let cancelled = false;
    setTopicFilter('ALL');
    setBatchIndex(0);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setShuffledOrder(null);

    const cached = getCachedVocab(levelFilter);
    if (cached) {
      setLevelItems(cached);
      setIsLoading(false);
      setLoadError(null);
      return;
    }

    setIsLoading(true);
    setLoadError(null);

    loadVocabByLevel(levelFilter)
      .then((items) => {
        if (!cancelled) {
          setLevelItems(items);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(
            'Không thể tải gói từ vựng lúc này. Vui lòng thử tải lại.'
          );
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [levelFilter, reloadToken]);

  // 1. Topics available in selected level
  const availableTopics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of levelItems) {
      if (item.topic) {
        counts.set(item.topic, (counts.get(item.topic) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [levelItems]);

  // 2. Filter by topic + deferred instant search (using pre-indexed search fields)
  const levelTopicSearchList = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const qNorm = q ? normalizePinyin(q) : '';

    return levelItems.filter((item) => {
      const matchTopic =
        topicFilter === 'ALL' ||
        (item.topic ?? 'Từ vựng tổng hợp & Đời sống') === topicFilter;
      if (!matchTopic) return false;
      if (!q) return true;

      return (
        item.hanzi.includes(q) ||
        item.searchPinyinLower.includes(q) ||
        item.searchPinyinNorm.includes(qNorm) ||
        item.searchMeaningLower.includes(q) ||
        item.searchTopicLower.includes(q)
      );
    });
  }, [levelItems, topicFilter, deferredQuery]);

  // 3. Batch chunking (protect DOM from rendering thousands of rows at once)
  const batchCount = Math.ceil(levelTopicSearchList.length / BATCH_SIZE);
  const canShowAllBatch = levelTopicSearchList.length <= MAX_ALL_BATCH_ITEMS;
  const effectiveBatchIndex: number | 'ALL' =
    batchCount <= 1
      ? 'ALL'
      : batchIndex === 'ALL'
        ? canShowAllBatch
          ? 'ALL'
          : 0
        : Math.min(batchIndex, batchCount - 1);

  const batchedList = useMemo(() => {
    if (effectiveBatchIndex === 'ALL' || batchCount <= 1) {
      return levelTopicSearchList;
    }
    const start = effectiveBatchIndex * BATCH_SIZE;
    return levelTopicSearchList.slice(start, start + BATCH_SIZE);
  }, [levelTopicSearchList, effectiveBatchIndex, batchCount]);

  // 4. Mastery status filter using O(1) Set lookups
  const filteredList = useMemo(() => {
    if (masteryFilter === 'all') return batchedList;
    if (masteryFilter === 'mastered') {
      return batchedList.filter((item) => masteredSet.has(item.id));
    }
    if (masteryFilter === 'review') {
      return batchedList.filter((item) => reviewSet.has(item.id));
    }
    return batchedList.filter((item) => !masteredSet.has(item.id));
  }, [batchedList, masteryFilter, masteredSet, reviewSet]);

  // 5. Group filtered list by topic
  const groupedByTopic = useMemo(() => {
    const map = new Map<string, IndexedVocabItem[]>();
    for (const item of filteredList) {
      const groupName = item.topic ?? `${item.level} · Từ vựng trọng tâm`;
      const existing = map.get(groupName);
      if (existing) {
        existing.push(item);
      } else {
        map.set(groupName, [item]);
      }
    }
    return Array.from(map.entries()).map(([topic, items]) => ({
      topic,
      items,
    }));
  }, [filteredList]);

  // 6. Stable shuffled deck: preserves remaining order when cards are marked mastered/review
  const activeDeck = useMemo(() => {
    if (!shuffledOrder) return filteredList;
    const byId = new Map(filteredList.map((item) => [item.id, item]));
    const ordered: IndexedVocabItem[] = [];
    for (const id of shuffledOrder) {
      const item = byId.get(id);
      if (item) {
        ordered.push(item);
        byId.delete(id);
      }
    }
    byId.forEach((item) => ordered.push(item));
    return ordered;
  }, [filteredList, shuffledOrder]);

  // Clamp index safely when deck shrinks
  const safeIndex =
    activeDeck.length > 0 ? Math.min(flashcardIndex, activeDeck.length - 1) : 0;
  const currentCard = activeDeck[safeIndex];

  const currentScopeMasteredCount = useMemo(
    () => levelTopicSearchList.filter((item) => masteredSet.has(item.id)).length,
    [levelTopicSearchList, masteredSet]
  );

  const currentScopeReviewCount = useMemo(
    () => levelTopicSearchList.filter((item) => reviewSet.has(item.id)).length,
    [levelTopicSearchList, reviewSet]
  );

  const masteredPercent =
    levelTopicSearchList.length > 0
      ? Math.round(
          (currentScopeMasteredCount / levelTopicSearchList.length) * 100
        )
      : 0;

  // Actions
  const markAsMastered = useCallback(
    (id: string) => {
      setMasteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setReviewIds((prev) => prev.filter((item) => item !== id));
    },
    [setMasteredIds, setReviewIds]
  );

  const toggleMastered = useCallback(
    (id: string) => {
      setMasteredIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      setReviewIds((prev) => prev.filter((item) => item !== id));
    },
    [setMasteredIds, setReviewIds]
  );

  const markForReview = useCallback(
    (id: string) => {
      setReviewIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setMasteredIds((prev) => prev.filter((item) => item !== id));
    },
    [setMasteredIds, setReviewIds]
  );

  const handleToggleShuffle = useCallback(() => {
    setShuffledOrder((prev) =>
      prev ? null : shuffleIds(filteredList.map((item) => item.id))
    );
    setFlashcardIndex(0);
    setIsFlipped(false);
  }, [filteredList]);

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      resetCursor(0);
    },
    [resetCursor]
  );

  const handleTopicChange = useCallback(
    (topic: string) => {
      setTopicFilter(topic);
      resetCursor(0);
    },
    [resetCursor]
  );

  const handleBatchChange = useCallback((nextBatch: number | 'ALL') => {
    setBatchIndex(nextBatch);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setShuffledOrder(null);
  }, []);

  const handleMasteryFilterChange = useCallback((next: MasteryFilter) => {
    setMasteryFilter(next);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setShuffledOrder(null);
  }, []);

  const clearSearchAndTopic = useCallback(() => {
    setSearchQuery('');
    setTopicFilter('ALL');
    resetCursor(0);
  }, [resetCursor]);

  const startFlashcardForTopic = useCallback((topicName?: string) => {
    if (topicName) {
      setTopicFilter(topicName);
      setBatchIndex(0);
    }
    setFlashcardIndex(0);
    setIsFlipped(false);
    setShuffledOrder(null);
    setViewMode('flashcard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    isLoading,
    loadError,
    retryLoad,
    searchQuery,
    topicFilter,
    viewMode,
    setViewMode,
    listStyle,
    setListStyle,
    masteryFilter,
    batchIndex: effectiveBatchIndex,
    batchCount,
    canShowAllBatch,
    flashcardIndex: safeIndex,
    setFlashcardIndex,
    isFlipped,
    setIsFlipped,
    isShuffled,
    reverseFace,
    setReverseFace,
    autoSpeak,
    setAutoSpeak,
    masteredSet,
    reviewSet,
    levelItems,
    availableTopics,
    levelTopicSearchList,
    filteredList,
    groupedByTopic,
    activeDeck,
    currentCard,
    currentScopeMasteredCount,
    currentScopeReviewCount,
    masteredPercent,
    markAsMastered,
    toggleMastered,
    markForReview,
    handleToggleShuffle,
    handleSearchChange,
    handleTopicChange,
    handleBatchChange,
    handleMasteryFilterChange,
    clearSearchAndTopic,
    startFlashcardForTopic,
  };
}
