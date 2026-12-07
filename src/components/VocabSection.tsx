import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  LayoutGrid,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Search,
  Shuffle,
  Table2,
  Volume1,
  Volume2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { VOCAB_DATA } from '../data/learningData';
import type { VocabItem, VocabLevel } from '../types/learning';
import { VocabIllustration } from './VocabIllustration';

interface VocabSectionProps {
  levelFilter: VocabLevel;
  onChangeLevel: (level: VocabLevel) => void;
  onSpeak: (text: string) => void;
}

const LEVEL_LABELS: { id: VocabLevel; label: string }[] = [
  { id: 'ALL', label: 'Tất cả' },
  { id: 'HSK 1', label: 'HSK 1: 150 từ' },
  { id: 'HSK 2', label: 'HSK 2: 200 từ' },
  { id: 'HSK 3', label: 'HSK 3: 300 từ mới' },
  { id: 'HSK 4', label: 'HSK 4' },
  { id: 'HSK 5', label: 'HSK 5' },
  { id: 'HSK 6', label: 'HSK 6' },
];

type MasteryFilter = 'all' | 'review' | 'unmastered' | 'mastered';
type ListDisplayStyle = 'table' | 'cards';

const BATCH_SIZE = 40;
const MASTERED_STORAGE_KEY = 'hanngutuhoc_mastered_vocab';
const REVIEW_STORAGE_KEY = 'hanngutuhoc_review_vocab';

function normalizePinyin(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'v')
    .replace(/Ü/g, 'V')
    .toLowerCase();
}

function shuffleItems(items: VocabItem[]): VocabItem[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function VocabSection({
  levelFilter,
  onChangeLevel,
  onSpeak,
}: VocabSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'list' | 'flashcard'>('list');
  const [listStyle, setListStyle] = useState<ListDisplayStyle>('table');
  const [masteryFilter, setMasteryFilter] = useState<MasteryFilter>('all');
  const [batchIndex, setBatchIndex] = useState<number | 'ALL'>('ALL');
  const [showTips, setShowTips] = useState(false);

  // Flashcard state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledDeck, setShuffledDeck] = useState<VocabItem[]>([]);
  const [reverseFace, setReverseFace] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);

  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(MASTERED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [reviewIds, setReviewIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEW_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviewIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviewIds]);

  useEffect(() => {
    setTopicFilter('ALL');
    setBatchIndex('ALL');
    setFlashcardIndex(0);
    setIsFlipped(false);
    setIsShuffled(false);
  }, [levelFilter]);

  // Items matching selected HSK level
  const levelItems = useMemo(() => {
    return VOCAB_DATA.filter(
      (item) => levelFilter === 'ALL' || item.level === levelFilter
    );
  }, [levelFilter]);

  // Topics available in selected level
  const availableTopics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of levelItems) {
      if (item.topic) {
        counts.set(item.topic, (counts.get(item.topic) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [levelItems]);

  // Filter by topic + instant search
  const levelTopicSearchList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const qNorm = normalizePinyin(q);

    return levelItems.filter((item) => {
      const matchTopic =
        topicFilter === 'ALL' || (item.topic ?? 'Từ vựng cốt lõi') === topicFilter;
      if (!matchTopic) return false;

      if (!q) return true;
      return (
        item.hanzi.includes(q) ||
        item.pinyin.toLowerCase().includes(q) ||
        normalizePinyin(item.pinyin).includes(qNorm) ||
        item.meaning.toLowerCase().includes(q) ||
        (item.topic?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [levelItems, topicFilter, searchQuery]);

  // Batch chunks (when > BATCH_SIZE words and no specific topic narrows it down)
  const batchCount = Math.ceil(levelTopicSearchList.length / BATCH_SIZE);
  const batchedList = useMemo(() => {
    if (batchIndex === 'ALL' || batchCount <= 1) return levelTopicSearchList;
    const start = batchIndex * BATCH_SIZE;
    return levelTopicSearchList.slice(start, start + BATCH_SIZE);
  }, [levelTopicSearchList, batchIndex, batchCount]);

  // Apply mastery / review filter
  const filteredList = useMemo(() => {
    if (masteryFilter === 'all') return batchedList;
    if (masteryFilter === 'mastered') {
      return batchedList.filter((item) => masteredIds.includes(item.id));
    }
    if (masteryFilter === 'review') {
      return batchedList.filter((item) => reviewIds.includes(item.id));
    }
    return batchedList.filter((item) => !masteredIds.includes(item.id));
  }, [batchedList, masteryFilter, masteredIds, reviewIds]);

  // Group filtered list by topic for SEO-friendly DOM display
  const groupedByTopic = useMemo(() => {
    const map = new Map<string, VocabItem[]>();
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

  // Keep shuffled deck synced when filter changes
  useEffect(() => {
    if (isShuffled) {
      setShuffledDeck(shuffleItems(filteredList));
      setFlashcardIndex(0);
      setIsFlipped(false);
    }
  }, [filteredList, isShuffled]);

  const activeDeck = isShuffled ? shuffledDeck : filteredList;
  const safeIndex =
    activeDeck.length > 0 ? flashcardIndex % activeDeck.length : 0;
  const currentCard = activeDeck[safeIndex];

  const currentScopeMasteredCount = useMemo(
    () =>
      levelTopicSearchList.filter((item) => masteredIds.includes(item.id)).length,
    [levelTopicSearchList, masteredIds]
  );

  const currentScopeReviewCount = useMemo(
    () =>
      levelTopicSearchList.filter((item) => reviewIds.includes(item.id)).length,
    [levelTopicSearchList, reviewIds]
  );

  const markAsMastered = useCallback((id: string) => {
    setMasteredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setReviewIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const toggleMastered = useCallback((id: string) => {
    setMasteredIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
    setReviewIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const markForReview = useCallback((id: string) => {
    setReviewIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setMasteredIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const goPrev = useCallback(() => {
    if (activeDeck.length === 0) return;
    const nextIdx = (safeIndex - 1 + activeDeck.length) % activeDeck.length;
    setIsFlipped(false);
    setFlashcardIndex(nextIdx);
    if (autoSpeak && activeDeck[nextIdx]) {
      onSpeak(activeDeck[nextIdx].hanzi);
    }
  }, [activeDeck, safeIndex, autoSpeak, onSpeak]);

  const goNext = useCallback(() => {
    if (activeDeck.length === 0) return;
    const nextIdx = (safeIndex + 1) % activeDeck.length;
    setIsFlipped(false);
    setFlashcardIndex(nextIdx);
    if (autoSpeak && activeDeck[nextIdx]) {
      onSpeak(activeDeck[nextIdx].hanzi);
    }
  }, [activeDeck, safeIndex, autoSpeak, onSpeak]);

  // Keyboard navigation in Flashcard mode
  useEffect(() => {
    if (viewMode !== 'flashcard' || !currentCard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        onSpeak(currentCard.hanzi);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMastered(currentCard.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, currentCard, goNext, goPrev, onSpeak, toggleMastered]);

  const handleToggleShuffle = () => {
    if (!isShuffled) {
      setShuffledDeck(shuffleItems(filteredList));
      setIsShuffled(true);
      setFlashcardIndex(0);
      setIsFlipped(false);
    } else {
      setIsShuffled(false);
      setFlashcardIndex(0);
      setIsFlipped(false);
    }
  };

  const startFlashcardForTopic = (topicName?: string) => {
    if (topicName) {
      setTopicFilter(topicName);
      setBatchIndex('ALL');
    }
    setFlashcardIndex(0);
    setIsFlipped(false);
    setViewMode('flashcard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const masteredPercent =
    levelTopicSearchList.length > 0
      ? Math.round(
          (currentScopeMasteredCount / levelTopicSearchList.length) * 100
        )
      : 0;

  return (
    <section className="py-8 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-blue-700">
            Kho từ vựng chuẩn HSK 1–6 · Đã thuộc{' '}
            <span className="tabular-nums font-mono">
              {currentScopeMasteredCount} / {levelTopicSearchList.length}
            </span>{' '}
            từ ({masteredPercent}%)
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Từ vựng tiếng Trung &amp; Luyện tập Flashcard
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Tổng hợp đầy đủ 150 từ HSK 1, 200 từ HSK 2 và 300 từ mới HSK 3 phân theo chủ đề chuẩn, hỗ trợ tra cứu tức thì và luyện Flashcard 3D có hình minh họa.
          </p>
        </div>

        {/* Controls: Display Mode & Flashcard CTA */}
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
          <div
            role="tablist"
            aria-label="Chế độ hiển thị danh sách"
            className="inline-flex p-1 rounded-xl bg-slate-200/75"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'list' && listStyle === 'table'}
              onClick={() => {
                setViewMode('list');
                setListStyle('table');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                viewMode === 'list' && listStyle === 'table'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table2 className="w-4 h-4" />
              <span>Bảng từ vựng</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'list' && listStyle === 'cards'}
              onClick={() => {
                setViewMode('list');
                setListStyle('cards');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                viewMode === 'list' && listStyle === 'cards'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Thẻ từ</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setViewMode((prev) =>
                prev === 'flashcard' ? 'list' : 'flashcard'
              )
            }
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              viewMode === 'flashcard'
                ? 'bg-slate-900 text-white hover:bg-slate-800'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xs'
            }`}
          >
            <RotateCw className="w-4 h-4" />
            <span>
              {viewMode === 'flashcard'
                ? 'Quay lại bảng từ'
                : 'Luyện tập Flashcard'}
            </span>
          </button>
        </div>
      </div>

      {/* Mastery Progress Strip */}
      <div className="bg-white rounded-xl border border-slate-200 px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700">
              <span>Tiến độ ghi nhớ trong bộ lọc hiện tại</span>
              <span className="tabular-nums font-mono text-blue-700">
                Đã thuộc {currentScopeMasteredCount} / {levelTopicSearchList.length} từ
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${masteredPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 shrink-0 tabular-nums">
          <span>
            Cần ôn lại:{' '}
            <strong className="font-mono text-amber-700">
              {currentScopeReviewCount}
            </strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            |
          </span>
          <span>
            Đang hiển thị:{' '}
            <strong className="font-mono text-slate-900">
              {filteredList.length}
            </strong>
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          {/* Level Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {LEVEL_LABELS.map((level) => {
              const active = levelFilter === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => onChangeLevel(level.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {level.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full xl:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setBatchIndex('ALL');
                setFlashcardIndex(0);
                setIsFlipped(false);
              }}
              placeholder="Tìm chữ Hán, Pinyin (vd: yeye) hoặc nghĩa..."
              aria-label="Tìm kiếm từ vựng"
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Topic Filter Bar (when topics exist) */}
        {availableTopics.length > 0 && (
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <label
              htmlFor="vocab-topic-select"
              className="text-xs font-semibold text-slate-600 whitespace-nowrap shrink-0"
            >
              Lọc theo chủ đề:
            </label>
            <div className="flex-1 flex flex-wrap items-center gap-1.5">
              <select
                id="vocab-topic-select"
                value={topicFilter}
                onChange={(e) => {
                  setTopicFilter(e.target.value);
                  setBatchIndex('ALL');
                  setFlashcardIndex(0);
                  setIsFlipped(false);
                }}
                className="w-full sm:w-auto min-w-[260px] px-3 py-2 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-600"
              >
                <option value="ALL">
                  Tất cả chủ đề ({levelItems.length} từ)
                </option>
                {availableTopics.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name} ({t.count} từ)
                  </option>
                ))}
              </select>

              {topicFilter !== 'ALL' && (
                <button
                  type="button"
                  onClick={() => setTopicFilter('ALL')}
                  className="px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Xóa lọc chủ đề
                </button>
              )}
            </div>
          </div>
        )}

        {/* Sub-filters: Batch selector + Mastery status */}
        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {batchCount > 1 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500 mr-1">
                Nhóm học:
              </span>
              <button
                type="button"
                onClick={() => {
                  setBatchIndex('ALL');
                  setFlashcardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  batchIndex === 'ALL'
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tất cả ({levelTopicSearchList.length})
              </button>
              {Array.from({ length: batchCount }, (_, idx) => {
                const start = idx * BATCH_SIZE + 1;
                const end = Math.min(
                  (idx + 1) * BATCH_SIZE,
                  levelTopicSearchList.length
                );
                const active = batchIndex === idx;
                return (
                  <button
                    key={start}
                    type="button"
                    onClick={() => {
                      setBatchIndex(idx);
                      setFlashcardIndex(0);
                      setIsFlipped(false);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Nhóm {idx + 1} ({start}–{end})
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-xs text-slate-500 font-medium">
              Hiển thị{' '}
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {filteredList.length}
              </span>{' '}
              từ vựng
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              Trạng thái:
            </span>
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'unmastered', label: 'Chưa thuộc' },
                { id: 'review', label: 'Cần ôn lại' },
                { id: 'mastered', label: 'Đã thuộc' },
              ] as { id: MasteryFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setMasteryFilter(opt.id);
                  setFlashcardIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  masteryFilter === opt.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Collapsible Study Tips */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTips((prev) => !prev)}
          aria-expanded={showTips}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
            <Lightbulb className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Mẹo học nhanh từ vựng HSK theo chủ đề &amp; Flashcard hình ảnh</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform ${
              showTips ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showTips && (
          <div className="px-5 pb-5 pt-2 border-t border-slate-100 grid md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-blue-700">
                01. Gom nhóm theo ngữ cảnh chủ đề
              </div>
              <p>
                Học trọn một chủ đề (như Gia đình, Giao thông, Thời gian) giúp não bộ liên kết các từ trái nghĩa và cặp chỉ hướng tự nhiên hơn.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-blue-700">
                02. Nghe &amp; nhẩm theo câu ví dụ
              </div>
              <p>
                Bấm nút nghe phát âm chữ Hán ở mặt trước rồi lật thẻ để nghe trọn câu ví dụ, nắm cách đặt từ đúng vị trí ngữ pháp.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-blue-700">
                03. Lọc "Cần ôn lại" mỗi tối
              </div>
              <p>
                Đánh dấu các từ hay quên là "Cần ôn lại" và bật chế độ xáo trộn thẻ để kiểm tra lại phản xạ nhận mặt chữ sau 1 ngày.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {activeDeck.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm space-y-2.5">
          <p>Không có từ vựng nào khớp với bộ lọc hiện tại.</p>
          <div className="flex items-center justify-center gap-4">
            {masteryFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setMasteryFilter('all')}
                className="text-xs font-semibold text-blue-700 hover:underline underline-offset-4"
              >
                Xem tất cả trạng thái
              </button>
            )}
            {(searchQuery || topicFilter !== 'ALL') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setTopicFilter('ALL');
                }}
                className="text-xs font-semibold text-blue-700 hover:underline underline-offset-4"
              >
                Xóa bộ lọc tìm kiếm
              </button>
            )}
          </div>
        </div>
      ) : viewMode === 'list' ? (
        /* SEO-Friendly Vocabulary Grouped by Topic */
        <div className="space-y-8">
          {groupedByTopic.map((group) => (
            <section
              key={group.topic}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              {/* Topic Section Header */}
              <div className="px-5 py-4 bg-slate-50/80 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {group.topic}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {group.items.length} từ vựng · Đã thuộc{' '}
                    {
                      group.items.filter((i) => masteredIds.includes(i.id))
                        .length
                    }
                    /{group.items.length}
                  </p>
                </div>

                {group.items.some((i) => i.topic) && (
                  <button
                    type="button"
                    onClick={() =>
                      startFlashcardForTopic(group.items[0]?.topic)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 hover:border-blue-600 text-xs font-semibold transition-colors whitespace-nowrap self-start sm:self-center"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Luyện Flashcard chủ đề này</span>
                  </button>
                )}
              </div>

              {listStyle === 'table' ? (
                /* SEO Semantic HTML Table */
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-white text-xs font-semibold text-slate-500">
                        <th className="py-3 px-4 w-12">#</th>
                        <th className="py-3 px-4">Chữ Hán</th>
                        <th className="py-3 px-4">Pinyin &amp; Từ loại</th>
                        <th className="py-3 px-4">Nghĩa tiếng Việt</th>
                        <th className="py-3 px-4 min-w-[260px]">Câu ví dụ</th>
                        <th className="py-3 px-4 text-right w-28">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {group.items.map((item, idx) => {
                        const isMastered = masteredIds.includes(item.id);
                        const isReview = reviewIds.includes(item.id);
                        return (
                          <tr
                            key={item.id}
                            className={`hover:bg-blue-50/40 transition-colors ${
                              isMastered ? 'bg-blue-50/20' : ''
                            }`}
                          >
                            <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-slate-400 align-top">
                              {idx + 1}
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <span className="chinese-text text-xl sm:text-2xl font-bold text-slate-900 whitespace-nowrap">
                                {item.hanzi}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="pinyin-text font-medium text-blue-700">
                                {item.pinyin}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {item.level} · {item.pos}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 align-top font-medium text-slate-800 max-w-xs">
                              {item.meaning}
                              {isReview && (
                                <span className="block text-[11px] font-semibold text-amber-700 mt-0.5">
                                  Cần ôn lại
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 align-top space-y-0.5">
                              <div className="flex items-start gap-2">
                                <span className="chinese-text text-sm font-medium text-slate-900">
                                  {item.exCn}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onSpeak(item.exCn)}
                                  title="Nghe câu ví dụ"
                                  aria-label={`Nghe câu ví dụ ${item.exCn}`}
                                  className="text-slate-400 hover:text-blue-600 p-0.5 rounded shrink-0"
                                >
                                  <Volume1 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="pinyin-text text-xs text-blue-600">
                                {item.exPy}
                              </div>
                              <div className="text-xs text-slate-600">
                                {item.exVi}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 align-top text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => toggleMastered(item.id)}
                                  title={
                                    isMastered
                                      ? 'Bỏ đánh dấu đã thuộc'
                                      : 'Đánh dấu đã thuộc'
                                  }
                                  aria-label={`Đánh dấu thuộc từ ${item.hanzi}`}
                                  className={`p-2 rounded-lg border transition-colors ${
                                    isMastered
                                      ? 'bg-blue-600 border-blue-600 text-white'
                                      : 'bg-white border-slate-200 text-slate-500 hover:text-blue-700 hover:border-blue-300'
                                  }`}
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onSpeak(item.hanzi)}
                                  title="Nghe phát âm"
                                  aria-label={`Nghe phát âm ${item.hanzi}`}
                                  className="p-2 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 transition-colors"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                /* Cards View with Illustrations */
                <div className="p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.items.map((item, idx) => {
                    const isMastered = masteredIds.includes(item.id);
                    const isReview = reviewIds.includes(item.id);

                    return (
                      <article
                        key={item.id}
                        className="bg-slate-50/60 rounded-xl p-4 border border-slate-200 flex flex-col justify-between gap-3.5 hover:border-blue-300 transition-colors"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs text-slate-500 font-medium">
                              <span className="font-mono tabular-nums text-slate-400 mr-1.5">
                                #{idx + 1}
                              </span>
                              <span className="text-blue-700 font-semibold">
                                {item.level}
                              </span>
                              <span aria-hidden="true"> · </span>
                              <span>{item.pos}</span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => toggleMastered(item.id)}
                                title={
                                  isMastered
                                    ? 'Bỏ đánh dấu đã thuộc'
                                    : 'Đánh dấu đã thuộc'
                                }
                                className={`p-1.5 rounded-lg border transition-colors ${
                                  isMastered
                                    ? 'bg-blue-600 border-blue-600 text-white'
                                    : 'bg-white border-slate-200 text-slate-500 hover:text-blue-700'
                                }`}
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onSpeak(item.hanzi)}
                                title="Nghe phát âm từ vựng"
                                aria-label={`Nghe phát âm ${item.hanzi}`}
                                className="p-1.5 rounded-lg bg-white hover:bg-blue-600 text-blue-700 hover:text-white border border-slate-200 transition-colors"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center gap-3.5">
                            <VocabIllustration item={item} size="sm" />
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2.5 flex-wrap">
                                <span className="chinese-text text-2xl sm:text-3xl font-bold text-slate-900">
                                  {item.hanzi}
                                </span>
                                <span className="pinyin-text text-sm font-semibold text-blue-700">
                                  {item.pinyin}
                                </span>
                              </div>
                              <div className="text-sm font-semibold text-slate-800 mt-0.5">
                                {item.meaning}
                              </div>
                              {isReview && (
                                <div className="text-[11px] font-semibold text-amber-700 mt-0.5">
                                  Cần ôn lại
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200/80 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="chinese-text text-sm font-medium text-slate-900">
                              {item.exCn}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSpeak(item.exCn)}
                              title="Nghe câu ví dụ"
                              aria-label={`Nghe câu ví dụ ${item.exCn}`}
                              className="text-slate-400 hover:text-blue-700 shrink-0 p-1 rounded"
                            >
                              <Volume1 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="pinyin-text text-xs text-blue-700">
                            {item.exPy}
                          </div>
                          <div className="text-xs text-slate-600">
                            {item.exVi}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
        </div>
      ) : (
        /* Interactive 3D Flashcard Mode with Illustrations */
        currentCard && (
          <div className="max-w-2xl mx-auto py-2 space-y-5">
            {/* Deck Controls */}
            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleShuffle}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    isShuffled
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>{isShuffled ? 'Đang xáo trộn' : 'Xáo trộn thẻ'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setReverseFace((prev) => !prev);
                    setIsFlipped(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    reverseFace
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>
                    {reverseFace
                      ? 'Mặt trước: Nghĩa Việt'
                      : 'Mặt trước: Chữ Hán'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoSpeak((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    autoSpeak
                      ? 'bg-blue-50 text-blue-800 border-blue-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Tự động đọc</span>
                </button>
              </div>

              <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-700">
                Thẻ {safeIndex + 1} / {activeDeck.length}
              </span>
            </div>

            {/* 3D Flip Card */}
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              className="perspective-1000 cursor-pointer select-none h-[420px] sm:h-[440px] w-full rounded-2xl"
            >
              <div
                className={`relative w-full h-full transition-transform duration-300 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Card Front */}
                <div className="absolute inset-0 backface-hidden bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center">
                  <div className="text-xs font-semibold text-blue-700">
                    {currentCard.level}
                    {currentCard.topic ? ` · ${currentCard.topic}` : ''}
                    {!currentCard.topic ? ` · ${currentCard.pos}` : ''}
                  </div>

                  <div className="flex flex-col items-center justify-center gap-4 my-auto">
                    <VocabIllustration item={currentCard} size="lg" />

                    {!reverseFace ? (
                      <div className="chinese-text text-5xl sm:text-6xl font-bold text-slate-900 tracking-wide">
                        {currentCard.hanzi}
                      </div>
                    ) : (
                      <div className="text-2xl sm:text-3xl font-bold text-slate-900 max-w-md leading-snug">
                        {currentCard.meaning}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSpeak(currentCard.hanzi);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 hover:border-blue-600 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Nghe phát âm</span>
                    </button>
                    <span className="text-xs text-slate-400 hidden sm:inline">
                      Bấm vào thẻ để xem đáp án
                    </span>
                  </div>
                </div>

                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 text-white rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center">
                  <div className="text-xs font-semibold text-sky-300">
                    {currentCard.level} · {currentCard.pos}
                    {currentCard.topic ? ` · ${currentCard.topic}` : ''}
                  </div>

                  <div className="space-y-2 my-auto w-full">
                    {!reverseFace ? (
                      <>
                        <div className="chinese-text text-3xl font-bold text-white/90">
                          {currentCard.hanzi}
                        </div>
                        <div className="pinyin-text text-2xl font-semibold text-sky-300">
                          {currentCard.pinyin}
                        </div>
                        <div className="text-xl sm:text-2xl font-bold text-white pt-1">
                          {currentCard.meaning}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="chinese-text text-4xl sm:text-5xl font-bold text-white">
                          {currentCard.hanzi}
                        </div>
                        <div className="pinyin-text text-xl font-semibold text-sky-300">
                          {currentCard.pinyin}
                        </div>
                      </>
                    )}

                    <div className="mt-5 w-full p-4 rounded-xl bg-slate-800/90 border border-slate-700/80 text-left space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-sky-300">
                          Ví dụ minh họa
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSpeak(currentCard.exCn);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-700 hover:bg-blue-600 text-xs font-medium text-white transition-colors whitespace-nowrap"
                        >
                          <Volume1 className="w-3.5 h-3.5" />
                          <span>Nghe câu ví dụ</span>
                        </button>
                      </div>
                      <div className="chinese-text text-lg font-medium text-white">
                        {currentCard.exCn}
                      </div>
                      <div className="pinyin-text text-xs text-sky-300">
                        {currentCard.exPy}
                      </div>
                      <div className="text-xs text-slate-300">
                        {currentCard.exVi}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs text-slate-400">
                    Bấm thẻ hoặc nhấn Space để quay lại mặt trước
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={goPrev}
                className="px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Lật thẻ</span>
              </button>

              <button
                type="button"
                onClick={() => markForReview(currentCard.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap border transition-colors ${
                  reviewIds.includes(currentCard.id)
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50/50'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Cần ôn lại</span>
              </button>

              <button
                type="button"
                onClick={() => markAsMastered(currentCard.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap border transition-colors ${
                  masteredIds.includes(currentCard.id)
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-blue-50'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>Đã thuộc</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Tiếp theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-center text-xs text-slate-500">
              Phím tắt:{' '}
              <span className="font-mono font-semibold">Space</span> lật thẻ ·{' '}
              <span className="font-mono font-semibold">← / →</span> trước / tiếp theo ·{' '}
              <span className="font-mono font-semibold">S</span> nghe phát âm ·{' '}
              <span className="font-mono font-semibold">M</span> đánh dấu thuộc
            </p>
          </div>
        )
      )}
    </section>
  );
}
