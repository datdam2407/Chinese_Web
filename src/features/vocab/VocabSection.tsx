import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  Lightbulb,
  Loader2,
  RotateCw,
  Table2,
} from 'lucide-react';
import { Suspense, useCallback, useState } from 'react';
import { AdSlot } from '../../components/ads/AdSlot';
import type { HanziPracticeTarget } from '../../components/hanzi/HanziPracticeModal';
import { ADSENSE_SLOTS } from '../../config/site';
import type { IndexedVocabItem } from '../../data/vocabLoader';
import {
  HSK30_TIER_SUMMARY,
  TOTAL_VOCAB_COUNT,
} from '../../data/vocabStats';
import type { VocabLevel } from '../../types/learning';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import { VocabCardGrid } from './VocabCardGrid';
import { VocabFilterBar } from './VocabFilterBar';
import { VocabFlashcard } from './VocabFlashcard';
import { VocabTableView } from './VocabTableView';
import { useVocabDeck } from './useVocabDeck';

const HanziPracticeModal = lazyWithRetry(
  () => import('../../components/hanzi/HanziPracticeModal')
);

interface VocabSectionProps {
  levelFilter: VocabLevel;
  onChangeLevel: (level: VocabLevel) => void;
  onSpeak: (text: string) => void;
  pinyinVisible?: boolean;
  onTogglePinyin?: () => void;
}

const fmt = (n: number) => n.toLocaleString('vi-VN');

export function VocabSection({
  levelFilter,
  onChangeLevel,
  onSpeak,
  pinyinVisible = true,
  onTogglePinyin,
}: VocabSectionProps) {
  const [showTips, setShowTips] = useState(false);
  const [practiceTarget, setPracticeTarget] =
    useState<HanziPracticeTarget | null>(null);
  const deck = useVocabDeck(levelFilter);
  const { setIsFlipped, setReverseFace, setAutoSpeak } = deck;

  const handlePracticeWrite = useCallback((item: IndexedVocabItem) => {
    setPracticeTarget({
      text: item.hanzi,
      pinyin: item.pinyin,
      meaning: item.meaning,
      level: `${item.level} · ${item.pos}`,
    });
  }, []);

  const handleClosePractice = useCallback(() => {
    setPracticeTarget(null);
  }, []);

  const toggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, [setIsFlipped]);

  const resetFlip = useCallback(() => {
    setIsFlipped(false);
  }, [setIsFlipped]);

  const toggleReverseFace = useCallback(() => {
    setReverseFace((prev) => !prev);
    setIsFlipped(false);
  }, [setReverseFace, setIsFlipped]);

  const toggleAutoSpeak = useCallback(() => {
    setAutoSpeak((prev) => !prev);
  }, [setAutoSpeak]);

  const activeScopeTitle =
    levelFilter === 'ALL'
      ? `Từ vựng HSK 3.0 (Cấp 1–9)`
      : `Từ vựng ${levelFilter} · Chuẩn HSK 3.0`;

  return (
    <section className="py-4 md:py-5 max-w-7xl mx-auto px-4 sm:px-6 xl:px-0 space-y-3.5">
      {/* Compact Hero (~68px): Title + Segmented Bảng/Thẻ + Primary Flashcard CTA on 1 clean row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {activeScopeTitle}
          </h1>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-mono font-semibold text-emerald-800 tabular-nums">
            {fmt(deck.levelTopicSearchList.length)} từ
          </span>
        </div>

        {/* Display Mode Segmented Control + Prominent Flashcard Primary CTA */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Chế độ hiển thị danh sách"
            className="inline-flex p-0.5 rounded-xl bg-slate-200/75"
          >
            <button
              type="button"
              aria-pressed={
                deck.viewMode === 'list' && deck.listStyle === 'table'
              }
              onClick={() => {
                deck.setViewMode('list');
                deck.setListStyle('table');
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                deck.viewMode === 'list' && deck.listStyle === 'table'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bảng</span>
            </button>
            <button
              type="button"
              aria-pressed={
                deck.viewMode === 'list' && deck.listStyle === 'cards'
              }
              onClick={() => {
                deck.setViewMode('list');
                deck.setListStyle('cards');
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                deck.viewMode === 'list' && deck.listStyle === 'cards'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Thẻ</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              deck.setViewMode((prev) =>
                prev === 'flashcard' ? 'list' : 'flashcard'
              )
            }
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
              deck.viewMode === 'flashcard'
                ? 'bg-slate-800 text-white hover:bg-slate-900'
                : 'bg-emerald-800 text-white hover:bg-emerald-900 shadow-sm shadow-emerald-900/15'
            }`}
          >
            <RotateCw className="w-4 h-4" aria-hidden="true" />
            <span>
              {deck.viewMode === 'flashcard'
                ? 'Quay lại bảng từ'
                : 'Luyện tập Flashcard'}
            </span>
          </button>
        </div>
      </div>

      {/* Unified 2-Row Control Bar (~100px) */}
      <VocabFilterBar
        levelFilter={levelFilter}
        onChangeLevel={onChangeLevel}
        searchQuery={deck.searchQuery}
        onChangeSearch={deck.handleSearchChange}
        topicFilter={deck.topicFilter}
        onChangeTopic={deck.handleTopicChange}
        availableTopics={deck.availableTopics}
        totalLevelCount={deck.levelItems.length}
        totalScopedCount={deck.levelTopicSearchList.length}
        filteredCount={deck.filteredList.length}
        batchIndex={deck.batchIndex}
        batchCount={deck.batchCount}
        onChangeBatch={deck.handleBatchChange}
        masteryFilter={deck.masteryFilter}
        onChangeMasteryFilter={deck.handleMasteryFilterChange}
        pinyinVisible={pinyinVisible}
        onTogglePinyin={onTogglePinyin}
      />

      {/* Main Content — Starts immediately above the fold (~280-310px from top!) */}
      {deck.isLoading ? (
        <div
          role="status"
          aria-live="polite"
          className="py-16 bg-white rounded-xl border border-slate-200 flex flex-col items-center justify-center gap-3 text-slate-600"
        >
          <Loader2
            className="w-6 h-6 text-emerald-700 animate-spin"
            aria-hidden="true"
          />
          <p className="text-sm font-medium">
            Đang tải danh sách từ vựng{' '}
            {levelFilter === 'ALL' ? 'HSK 1–9' : levelFilter}…
          </p>
        </div>
      ) : deck.loadError ? (
        <div
          role="alert"
          className="text-center py-12 bg-white rounded-xl border border-amber-200 text-slate-700 text-sm space-y-3"
        >
          <p className="font-medium text-amber-800">{deck.loadError}</p>
          <button
            type="button"
            onClick={deck.retryLoad}
            className="px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            Thử tải lại
          </button>
        </div>
      ) : deck.activeDeck.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm space-y-2.5">
          <p>Không có từ vựng nào khớp với bộ lọc hiện tại.</p>
          <div className="flex items-center justify-center gap-4">
            {deck.masteryFilter !== 'all' && (
              <button
                type="button"
                onClick={() => deck.handleMasteryFilterChange('all')}
                className="text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
              >
                Xem tất cả trạng thái
              </button>
            )}
            {(deck.searchQuery || deck.topicFilter !== 'ALL') && (
              <button
                type="button"
                onClick={deck.clearSearchAndTopic}
                className="text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
              >
                Xóa bộ lọc tìm kiếm
              </button>
            )}
          </div>
        </div>
      ) : deck.viewMode === 'list' ? (
        <div className="space-y-4">
          {/* Vocabulary List Container with Integrated Slim Progress Header */}
          <div className="space-y-3.5">
            {deck.groupedByTopic.map((group, groupIdx) => {
              const masteredInGroup = group.items.filter((i) =>
                deck.masteredSet.has(i.id)
              ).length;
              const firstTopic = group.items.find((i) => i.topic)?.topic;

              return (
                <section
                  key={group.topic}
                  className="bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] overflow-hidden"
                >
                  {/* Integrated Slim Mastery Progress Strip on the first group (saves 85px above the fold!) */}
                  {groupIdx === 0 && (
                    <div className="px-4 py-2 bg-emerald-50/50 border-b border-emerald-100/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                        <span className="font-semibold text-emerald-900 whitespace-nowrap">
                          Tiến độ:{' '}
                          <span className="font-mono tabular-nums">
                            {fmt(deck.currentScopeMasteredCount)}/
                            {fmt(deck.levelTopicSearchList.length)}
                          </span>{' '}
                          ({deck.masteredPercent}%)
                        </span>
                        <div
                          role="progressbar"
                          aria-valuenow={deck.masteredPercent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label="Tiến độ thuộc từ vựng"
                          className="flex-1 max-w-[180px] h-1.5 rounded-full bg-emerald-100 overflow-hidden"
                        >
                          <div
                            className="h-full bg-emerald-700 transition-all duration-300"
                            style={{ width: `${deck.masteredPercent}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-slate-600 tabular-nums">
                        <span>
                          Cần ôn:{' '}
                          <strong className="font-mono text-amber-700">
                            {deck.currentScopeReviewCount}
                          </strong>
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span>
                          Hiển thị:{' '}
                          <strong className="font-mono text-slate-900">
                            {deck.filteredList.length}
                          </strong>
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="px-4 py-2 sm:px-5 bg-slate-50/70 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-slate-900">
                        {group.topic}
                      </h2>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {group.items.length} từ · Đã thuộc {masteredInGroup}/
                        {group.items.length}
                      </span>
                    </div>

                    {firstTopic && (
                      <button
                        type="button"
                        onClick={() => deck.startFlashcardForTopic(firstTopic)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200 hover:border-emerald-800 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Flashcard chủ đề này</span>
                      </button>
                    )}
                  </div>

                  {deck.listStyle === 'table' ? (
                    <VocabTableView
                      topic={group.topic}
                      items={group.items}
                      masteredSet={deck.masteredSet}
                      reviewSet={deck.reviewSet}
                      onToggleMastered={deck.toggleMastered}
                      onSpeak={onSpeak}
                      onPracticeWrite={handlePracticeWrite}
                    />
                  ) : (
                    <VocabCardGrid
                      items={group.items}
                      masteredSet={deck.masteredSet}
                      reviewSet={deck.reviewSet}
                      onToggleMastered={deck.toggleMastered}
                      onSpeak={onSpeak}
                      onPracticeWrite={handlePracticeWrite}
                    />
                  )}
                </section>
              );
            })}
          </div>

          <AdSlot
            slotId={ADSENSE_SLOTS.vocabHorizontal}
            variant="horizontal"
            routeKey={`/tu-vung/${levelFilter}`}
            placementLabel="Banner cuối bảng Từ vựng (Tắt khi luyện Flashcard)"
          />

          {/* Quick Bottom Batch Pagination */}
          {deck.batchCount > 1 && deck.batchIndex !== 'ALL' && (
            <div className="flex items-center justify-between bg-white px-4 py-3 sm:px-5 rounded-xl border border-slate-200">
              <button
                type="button"
                disabled={deck.batchIndex <= 0}
                onClick={() => {
                  deck.handleBatchChange(Math.max(0, Number(deck.batchIndex) - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Nhóm trước</span>
              </button>
              <span className="text-xs font-mono tabular-nums text-slate-600 font-semibold">
                Nhóm {deck.batchIndex + 1} / {deck.batchCount}
              </span>
              <button
                type="button"
                disabled={deck.batchIndex >= deck.batchCount - 1}
                onClick={() => {
                  deck.handleBatchChange(
                    Math.min(deck.batchCount - 1, Number(deck.batchIndex) + 1)
                  );
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Nhóm tiếp</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <VocabFlashcard
          deck={deck.activeDeck}
          currentIndex={deck.flashcardIndex}
          onChangeIndex={deck.setFlashcardIndex}
          isFlipped={deck.isFlipped}
          onToggleFlip={toggleFlip}
          onResetFlip={resetFlip}
          isShuffled={deck.isShuffled}
          onToggleShuffle={deck.handleToggleShuffle}
          reverseFace={deck.reverseFace}
          onToggleReverseFace={toggleReverseFace}
          autoSpeak={deck.autoSpeak}
          onToggleAutoSpeak={toggleAutoSpeak}
          masteredSet={deck.masteredSet}
          reviewSet={deck.reviewSet}
          onMarkMastered={deck.markAsMastered}
          onToggleMastered={deck.toggleMastered}
          onMarkReview={deck.markForReview}
          onSpeak={onSpeak}
          onPracticeWrite={handlePracticeWrite}
        />
      )}

      {/* SEO Overview + Collapsible Study Tips (moved cleanly below vocabulary so learners see 5-7 words above the fold!) */}
      <div className="pt-2 space-y-3">
        <div className="bg-white rounded-xl border border-slate-200/90 p-5 space-y-2">
          <h2 className="text-sm font-bold text-slate-900">
            Giới thiệu hệ thống {fmt(TOTAL_VOCAB_COUNT)} từ vựng chuẩn HSK 3.0
            (Cấp 1–9)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Kho từ vựng được hệ thống hóa đầy đủ theo khung năng lực HSK 3.0 mới:
            Sơ cấp HSK 1–3 ({fmt(HSK30_TIER_SUMMARY.elementary)} từ), Trung cấp
            HSK 4–6 ({fmt(HSK30_TIER_SUMMARY.intermediate)} từ) và Cao cấp HSK
            7–9 ({fmt(HSK30_TIER_SUMMARY.advanced)} từ), tích hợp phát âm bản
            xứ, câu ví dụ song ngữ, Flashcard minh họa theo nghĩa tiếng Việt và
            bảng tập viết nét bút thuận ô 米字格.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTips((prev) => !prev)}
            aria-expanded={showTips}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
              <Lightbulb
                className="w-4 h-4 text-amber-700 shrink-0"
                aria-hidden="true"
              />
              <span>
                Mẹo học nhanh từ vựng HSK theo chủ đề &amp; Flashcard hình ảnh
              </span>
            </div>
            <ChevronDown
              aria-hidden="true"
              className={`w-4 h-4 text-slate-500 transition-transform ${
                showTips ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showTips && (
            <div className="px-5 pb-5 pt-2 border-t border-slate-100 grid md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-emerald-800">
                  01. Gom nhóm theo ngữ cảnh chủ đề
                </div>
                <p>
                  Học trọn một chủ đề (như Gia đình, Giao thông, Thời gian) giúp
                  não bộ liên kết các từ trái nghĩa và cặp chỉ hướng tự nhiên hơn.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-emerald-800">
                  02. Nghe &amp; nhẩm theo câu ví dụ
                </div>
                <p>
                  Bấm nút nghe phát âm chữ Hán ở mặt trước rồi lật thẻ để nghe
                  trọn câu ví dụ, nắm cách đặt từ đúng vị trí ngữ pháp.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-emerald-800">
                  03. Lọc &quot;Cần ôn lại&quot; mỗi tối
                </div>
                <p>
                  Đánh dấu các từ hay quên là &quot;Cần ôn lại&quot; và bật chế độ
                  xáo trộn thẻ để kiểm tra lại phản xạ nhận mặt chữ sau 1 ngày.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {practiceTarget && (
        <Suspense fallback={null}>
          <HanziPracticeModal
            target={practiceTarget}
            onClose={handleClosePractice}
            onSpeak={onSpeak}
          />
        </Suspense>
      )}
    </section>
  );
}

export default VocabSection;
