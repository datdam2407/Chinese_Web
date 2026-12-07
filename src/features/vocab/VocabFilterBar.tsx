import { Search } from 'lucide-react';
import { VOCAB_LEVEL_COUNTS } from '../../data/vocabStats';
import type { VocabLevel } from '../../types/learning';
import { BATCH_SIZE, type MasteryFilter } from './useVocabDeck';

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
}

const LEVEL_LABELS: { id: VocabLevel; label: string }[] = [
  { id: 'ALL', label: 'Tất cả' },
  { id: 'HSK 1', label: `HSK 1 (${VOCAB_LEVEL_COUNTS['HSK 1']})` },
  { id: 'HSK 2', label: `HSK 2 (${VOCAB_LEVEL_COUNTS['HSK 2']})` },
  { id: 'HSK 3', label: `HSK 3 (${VOCAB_LEVEL_COUNTS['HSK 3']})` },
  { id: 'HSK 4', label: `HSK 4 (${VOCAB_LEVEL_COUNTS['HSK 4']} mẫu)` },
  { id: 'HSK 5', label: `HSK 5 (${VOCAB_LEVEL_COUNTS['HSK 5']} mẫu)` },
  { id: 'HSK 6', label: `HSK 6 (${VOCAB_LEVEL_COUNTS['HSK 6']} mẫu)` },
];

const MASTERY_OPTIONS: { id: MasteryFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'unmastered', label: 'Chưa thuộc' },
  { id: 'review', label: 'Cần ôn lại' },
  { id: 'mastered', label: 'Đã thuộc' },
];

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
}: VocabFilterBarProps) {
  return (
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
                aria-pressed={active}
                onClick={() => onChangeLevel(level.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {level.label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full xl:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Tìm chữ Hán, Pinyin (vd: yeye) hoặc nghĩa..."
            aria-label="Tìm kiếm từ vựng"
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Topic Filter Bar */}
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
              onChange={(e) => onChangeTopic(e.target.value)}
              className="w-full sm:w-auto min-w-[260px] px-3 py-2 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
            >
              <option value="ALL">
                Tất cả chủ đề ({totalLevelCount} từ)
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
                onClick={() => onChangeTopic('ALL')}
                className="px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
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
            {Array.from({ length: batchCount }, (_, idx) => {
              const start = idx * BATCH_SIZE + 1;
              const end = Math.min((idx + 1) * BATCH_SIZE, totalScopedCount);
              const active = batchIndex === idx;
              return (
                <button
                  key={start}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeBatch(idx)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    active
                      ? 'bg-emerald-800 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Nhóm {idx + 1} ({start}–{end})
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={batchIndex === 'ALL'}
              onClick={() => onChangeBatch('ALL')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                batchIndex === 'ALL'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tất cả ({totalScopedCount})
            </button>
          </div>
        ) : (
          <div className="text-xs text-slate-500 font-medium">
            Hiển thị{' '}
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {filteredCount}
            </span>{' '}
            từ vựng
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 mr-1">
            Trạng thái:
          </span>
          {MASTERY_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={masteryFilter === opt.id}
              onClick={() => onChangeMasteryFilter(opt.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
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
  );
}
