import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { VoicePickerControl } from '../../components/layout/VoicePickerControl';
import { TOTAL_VOCAB_COUNT, VOCAB_LEVEL_COUNTS } from '../../data/vocabStats';
import type { VocabLevel } from '../../types/learning';
import {
  BATCH_SIZE,
  MAX_ALL_BATCH_ITEMS,
  type MasteryFilter,
} from './useVocabDeck';

interface VocabFilterBarProps {
  levelFilter: VocabLevel;
  onChangeLevel: (level: VocabLevel) => void;
  searchQuery: string;
  onChangeSearch: (value: string) => void;
  topicFilter: string;
  onChangeTopic: (topic: string) => void;
  availableTopics: { name: string; count: number }[];
  totalLevelCount: number;
  totalScopedCount: number;
  filteredCount: number;
  batchIndex: number | 'ALL';
  batchCount: number;
  onChangeBatch: (batch: number | 'ALL') => void;
  masteryFilter: MasteryFilter;
  onChangeMasteryFilter: (filter: MasteryFilter) => void;
  pinyinVisible?: boolean;
  onTogglePinyin?: () => void;
}

const fmt = (n: number) => n.toLocaleString('vi-VN');

const LEVEL_TABS: { id: VocabLevel; shortLabel: string; count: number }[] = [
  { id: 'ALL', shortLabel: 'Tất cả', count: TOTAL_VOCAB_COUNT },
  { id: 'HSK 1', shortLabel: 'HSK 1', count: VOCAB_LEVEL_COUNTS['HSK 1'] },
  { id: 'HSK 2', shortLabel: 'HSK 2', count: VOCAB_LEVEL_COUNTS['HSK 2'] },
  { id: 'HSK 3', shortLabel: 'HSK 3', count: VOCAB_LEVEL_COUNTS['HSK 3'] },
  { id: 'HSK 4', shortLabel: 'HSK 4', count: VOCAB_LEVEL_COUNTS['HSK 4'] },
  { id: 'HSK 5', shortLabel: 'HSK 5', count: VOCAB_LEVEL_COUNTS['HSK 5'] },
  { id: 'HSK 6', shortLabel: 'HSK 6', count: VOCAB_LEVEL_COUNTS['HSK 6'] },
  { id: 'HSK 7–9', shortLabel: 'HSK 7–9', count: VOCAB_LEVEL_COUNTS['HSK 7–9'] },
];

const MASTERY_OPTIONS: { id: MasteryFilter; label: string }[] = [
  { id: 'all', label: 'Trạng thái: Tất cả' },
  { id: 'unmastered', label: 'Chưa thuộc' },
  { id: 'review', label: 'Cần ôn lại' },
  { id: 'mastered', label: 'Đã thuộc' },
];

/**
 * Unified 2-Row Control Bar (~100px desktop height — 64% more compact than stacked pill walls):
 * - Row 1: Single-line HSK 1–9 tab strip (scrolls smoothly on mobile, 1 row on desktop)
 * - Row 2: Search + Compact Batch Stepper ◀ ▶ + Topic + Mastery Status + Voice Speed + Pinyin toggle
 */
export function VocabFilterBar({
  levelFilter,
  onChangeLevel,
  searchQuery,
  onChangeSearch,
  topicFilter,
  onChangeTopic,
  availableTopics,
  totalLevelCount,
  totalScopedCount,
  filteredCount,
  batchIndex,
  batchCount,
  onChangeBatch,
  masteryFilter,
  onChangeMasteryFilter,
  pinyinVisible = true,
  onTogglePinyin,
}: VocabFilterBarProps) {
  const canShowAllBatch = totalScopedCount <= MAX_ALL_BATCH_ITEMS;
  const currentNumericBatch = batchIndex === 'ALL' ? 0 : batchIndex;

  return (
    <div className="bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-2.5">
      {/* Row 1: Single-line HSK 1–9 Tab Strip */}
      <div
        role="tablist"
        aria-label="Chọn cấp độ từ vựng HSK 3.0"
        className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5 -mx-0.5 px-0.5"
      >
        {LEVEL_TABS.map((level) => {
          const active = levelFilter === level.id;
          return (
            <button
              key={level.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeLevel(level.id)}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                active
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-900'
              }`}
            >
              <span>{level.shortLabel}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                  active
                    ? 'bg-white/15 text-emerald-50'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {fmt(level.count)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Row 2: Unified Search + Batch Stepper + Topic + Status + Voice & Pinyin Tools */}
      <div className="pt-2.5 border-t border-slate-100 flex flex-wrap lg:flex-nowrap items-center gap-2 min-w-0">
        {/* Search Input (full-width on mobile, generous flex-1 on desktop) */}
        <div className="relative w-full lg:w-auto lg:flex-1 lg:min-w-[165px]">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Tìm Hán tự, Pinyin, nghĩa..."
            aria-label="Tìm kiếm từ vựng"
            className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white transition-colors"
          />
        </div>

        {/* Compact Batch Stepper ◀ [Nhóm 1/N] ▶ (replaces 8-10 cluttered pills!) */}
        {batchCount > 1 ? (
          <div className="w-full sm:w-auto inline-flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={batchIndex === 'ALL' || currentNumericBatch <= 0}
              onClick={() => onChangeBatch(Math.max(0, currentNumericBatch - 1))}
              aria-label="Nhóm học trước"
              title="Nhóm học trước"
              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 shrink-0"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <label htmlFor="vocab-batch-select" className="sr-only">
              Chọn nhóm từ vựng
            </label>
            <select
              id="vocab-batch-select"
              value={batchIndex === 'ALL' ? 'ALL' : String(currentNumericBatch)}
              onChange={(e) => {
                const val = e.target.value;
                onChangeBatch(val === 'ALL' ? 'ALL' : Number(val));
              }}
              className="flex-1 sm:flex-initial min-w-0 min-h-[38px] sm:max-w-[154px] px-2.5 py-1.5 text-xs font-semibold tabular-nums bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
            >
              {Array.from({ length: batchCount }, (_, idx) => {
                const start = idx * BATCH_SIZE + 1;
                const end = Math.min((idx + 1) * BATCH_SIZE, totalScopedCount);
                return (
                  <option key={start} value={String(idx)}>
                    Nhóm {idx + 1}/{batchCount} ({fmt(start)}–{fmt(end)})
                  </option>
                );
              })}
              {canShowAllBatch && (
                <option value="ALL">Tất cả ({fmt(totalScopedCount)} từ)</option>
              )}
            </select>

            <button
              type="button"
              disabled={
                batchIndex === 'ALL' || currentNumericBatch >= batchCount - 1
              }
              onClick={() =>
                onChangeBatch(Math.min(batchCount - 1, currentNumericBatch + 1))
              }
              aria-label="Nhóm học tiếp theo"
              title="Nhóm học tiếp theo"
              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 shrink-0"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <span className="text-xs text-slate-500 font-medium px-2 whitespace-nowrap shrink-0 tabular-nums">
            {fmt(filteredCount)} từ
          </span>
        )}

        {/* Topic Dropdown (full-width on small mobile so labels never truncate to "Ch...") */}
        {availableTopics.length > 0 && (
          <div className="w-full sm:w-40 min-w-0 shrink-0">
            <label htmlFor="vocab-topic-select" className="sr-only">
              Lọc theo chủ đề từ vựng
            </label>
            <select
              id="vocab-topic-select"
              value={topicFilter}
              onChange={(e) => onChangeTopic(e.target.value)}
              className="w-full min-h-[38px] px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 truncate"
            >
              <option value="ALL">
                Chủ đề: Tất cả ({fmt(totalLevelCount)})
              </option>
              {availableTopics.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name} ({fmt(t.count)})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Unified Mastery Status Select (replaces clashing black pill group) */}
        <div className="flex-1 sm:flex-initial min-w-[130px] sm:min-w-0 shrink-0">
          <label htmlFor="vocab-mastery-select" className="sr-only">
            Lọc theo trạng thái thuộc từ
          </label>
          <select
            id="vocab-mastery-select"
            value={masteryFilter}
            onChange={(e) =>
              onChangeMasteryFilter(e.target.value as MasteryFilter)
            }
            className="w-full sm:w-auto min-h-[38px] sm:max-w-[144px] px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          >
            {MASTERY_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Inline Learning Tools (Voice Speed + Pinyin Toggle) */}
        <div className="inline-flex items-center gap-1.5 shrink-0">
          <VoicePickerControl />
          {onTogglePinyin && (
            <button
              type="button"
              onClick={onTogglePinyin}
              aria-pressed={pinyinVisible}
              title="Bật hoặc tắt phiên âm Pinyin"
              className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                pinyinVisible
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
              }`}
            >
              {pinyinVisible ? 'Pinyin' : 'Ẩn Py'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
