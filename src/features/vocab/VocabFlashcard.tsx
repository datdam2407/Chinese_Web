import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Check,
  PenTool,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Volume1,
  Volume2,
} from 'lucide-react';
import { useCallback, useEffect } from 'react';
import type { IndexedVocabItem } from '../../data/vocabLoader';
import { resolveVocabExample } from './vocabExampleHelper';
import { VocabIllustration } from './VocabIllustration';

interface VocabFlashcardProps {
  deck: readonly IndexedVocabItem[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  isFlipped: boolean;
  onToggleFlip: () => void;
  onResetFlip: () => void;
  isShuffled: boolean;
  onToggleShuffle: () => void;
  reverseFace: boolean;
  onToggleReverseFace: () => void;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  masteredSet: Set<string>;
  reviewSet: Set<string>;
  onMarkMastered: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onMarkReview: (id: string) => void;
  onSpeak: (text: string) => void;
  onPracticeWrite: (item: IndexedVocabItem) => void;
}

export function VocabFlashcard({
  deck,
  currentIndex,
  onChangeIndex,
  isFlipped,
  onToggleFlip,
  onResetFlip,
  isShuffled,
  onToggleShuffle,
  reverseFace,
  onToggleReverseFace,
  autoSpeak,
  onToggleAutoSpeak,
  masteredSet,
  reviewSet,
  onMarkMastered,
  onToggleMastered,
  onMarkReview,
  onSpeak,
  onPracticeWrite,
}: VocabFlashcardProps) {
  const currentCard = deck[currentIndex];

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    const nextIdx = (currentIndex - 1 + deck.length) % deck.length;
    onResetFlip();
    onChangeIndex(nextIdx);
    const nextCard = deck[nextIdx];
    if (autoSpeak && nextCard) {
      onSpeak(nextCard.hanzi);
    }
  }, [deck, currentIndex, onResetFlip, onChangeIndex, autoSpeak, onSpeak]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    const nextIdx = (currentIndex + 1) % deck.length;
    onResetFlip();
    onChangeIndex(nextIdx);
    const nextCard = deck[nextIdx];
    if (autoSpeak && nextCard) {
      onSpeak(nextCard.hanzi);
    }
  }, [deck, currentIndex, onResetFlip, onChangeIndex, autoSpeak, onSpeak]);

  // Scoped keyboard shortcuts that NEVER hijack buttons, links, inputs, or modals
  useEffect(() => {
    if (!currentCard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;

      const target = e.target instanceof HTMLElement ? e.target : null;
      if (
        target &&
        (target.isContentEditable ||
          Boolean(
            target.closest(
              'input, textarea, select, button, a, [role="button"], [role="tab"]'
            )
          ))
      ) {
        return;
      }

      if (e.key === ' ') {
        e.preventDefault();
        onToggleFlip();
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
        onToggleMastered(currentCard.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentCard, goNext, goPrev, onSpeak, onToggleFlip, onToggleMastered]);

  if (!currentCard) return null;

  const isMastered = masteredSet.has(currentCard.id);
  const isReview = reviewSet.has(currentCard.id);
  const example = resolveVocabExample(currentCard);

  return (
    <div className="max-w-2xl mx-auto py-2 space-y-5">
      {/* Deck Controls */}
      <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={isShuffled}
            onClick={onToggleShuffle}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
              isShuffled
                ? 'bg-emerald-800 text-white border-emerald-800'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isShuffled ? 'Đang xáo trộn' : 'Xáo trộn thẻ'}</span>
          </button>

          <button
            type="button"
            aria-pressed={reverseFace}
            onClick={onToggleReverseFace}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
              reverseFace
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {reverseFace ? 'Mặt trước: Nghĩa Việt' : 'Mặt trước: Chữ Hán'}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={autoSpeak}
            onClick={onToggleAutoSpeak}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
              autoSpeak
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tự động đọc</span>
          </button>
        </div>

        <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-700">
          Thẻ {currentIndex + 1} / {deck.length}
        </span>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000 w-full rounded-2xl">
        <div
          className={`relative w-full min-h-[430px] sm:min-h-[450px] transition-transform duration-300 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Card Front */}
          <div
            aria-hidden={isFlipped}
            className="absolute inset-0 backface-hidden select-none bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center overflow-y-auto"
          >
            <button
              type="button"
              tabIndex={isFlipped ? -1 : 0}
              aria-label="Lật thẻ để xem đáp án"
              onClick={onToggleFlip}
              className="absolute inset-0 z-0 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-700"
            />

            <div className="relative z-10 pointer-events-none text-xs font-semibold text-emerald-800">
              {currentCard.level}
              {currentCard.topic
                ? ` · ${currentCard.topic}`
                : ` · ${currentCard.pos}`}
            </div>

            <div className="relative z-10 pointer-events-none flex flex-col items-center justify-center gap-4 my-auto py-3">
              <VocabIllustration
                key={currentCard.id}
                item={currentCard}
                size="lg"
              />

              {!reverseFace ? (
                <div
                  lang="zh-Hans"
                  className="chinese-text text-5xl sm:text-6xl font-bold text-slate-900 tracking-wide"
                >
                  {currentCard.hanzi}
                </div>
              ) : (
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 max-w-md leading-snug">
                  {currentCard.meaning}
                </div>
              )}
            </div>

            <div className="relative z-10 pointer-events-none flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                tabIndex={isFlipped ? -1 : 0}
                onClick={() => onSpeak(currentCard.hanzi)}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200 hover:border-emerald-800 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Nghe phát âm</span>
              </button>
              <button
                type="button"
                tabIndex={isFlipped ? -1 : 0}
                onClick={() => onPracticeWrite(currentCard)}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-50 hover:bg-amber-700 text-amber-800 hover:text-white border border-amber-200 hover:border-amber-700 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tập viết</span>
              </button>
            </div>
          </div>

          {/* Card Back */}
          <div
            aria-hidden={!isFlipped}
            className="absolute inset-0 backface-hidden rotate-y-180 select-none bg-slate-900 text-white rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col items-center justify-between text-center overflow-y-auto"
          >
            <button
              type="button"
              tabIndex={isFlipped ? 0 : -1}
              aria-label="Lật thẻ quay lại mặt trước"
              onClick={onToggleFlip}
              className="absolute inset-0 z-0 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-400"
            />

            <div className="relative z-10 pointer-events-none text-xs font-semibold text-emerald-300 shrink-0">
              {currentCard.level} · {currentCard.pos}
              {currentCard.topic ? ` · ${currentCard.topic}` : ''}
            </div>

            <div className="relative z-10 pointer-events-none space-y-2 my-auto py-3 w-full">
              {!reverseFace ? (
                <>
                  <div
                    lang="zh-Hans"
                    className="chinese-text text-3xl font-bold text-white/95"
                  >
                    {currentCard.hanzi}
                  </div>
                  <div className="pinyin-text text-2xl font-semibold text-amber-300">
                    {currentCard.pinyin}
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-white pt-1">
                    {currentCard.meaning}
                  </div>
                </>
              ) : (
                <>
                  <div
                    lang="zh-Hans"
                    className="chinese-text text-4xl sm:text-5xl font-bold text-white"
                  >
                    {currentCard.hanzi}
                  </div>
                  <div className="pinyin-text text-xl font-semibold text-amber-300">
                    {currentCard.pinyin}
                  </div>
                </>
              )}

              <div className="mt-4 w-full p-4 rounded-xl bg-slate-800/90 border border-slate-700/80 text-left space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-emerald-300">
                    {example.isGenerated ? 'Mẫu câu ví dụ' : 'Ví dụ minh họa'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      tabIndex={isFlipped ? 0 : -1}
                      onClick={() => onSpeak(example.exCn)}
                      className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-700 hover:bg-emerald-700 text-xs font-medium text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Volume1 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Nghe câu ví dụ</span>
                    </button>
                    <button
                      type="button"
                      tabIndex={isFlipped ? 0 : -1}
                      onClick={() => onPracticeWrite(currentCard)}
                      className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-600/90 hover:bg-amber-500 text-xs font-medium text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <PenTool className="w-3 h-3" aria-hidden="true" />
                      <span>Tập viết</span>
                    </button>
                  </div>
                </div>
                <div
                  lang="zh-Hans"
                  className="chinese-text text-base sm:text-lg font-medium text-white"
                >
                  {example.exCn}
                </div>
                {example.exPy && (
                  <div className="pinyin-text text-xs text-amber-300">
                    {example.exPy}
                  </div>
                )}
                <div className="text-xs text-slate-300">{example.exVi}</div>
              </div>
            </div>

            <span className="relative z-10 pointer-events-none text-xs text-slate-400 shrink-0">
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
          className="px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Trước</span>
        </button>

        <button
          type="button"
          aria-pressed={isFlipped}
          onClick={onToggleFlip}
          className="px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>{isFlipped ? 'Xem mặt trước' : 'Lật thẻ'}</span>
        </button>

        <button
          type="button"
          aria-pressed={isReview}
          onClick={() => onMarkReview(currentCard.id)}
          className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
            isReview
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50/50'
          }`}
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Cần ôn lại</span>
        </button>

        <button
          type="button"
          aria-pressed={isMastered}
          onClick={() => onMarkMastered(currentCard.id)}
          className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
            isMastered
              ? 'bg-emerald-800 border-emerald-800 text-white'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50'
          }`}
        >
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>Đã thuộc</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <span>Tiếp theo</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <p className="text-center text-xs text-slate-500">
        Phím tắt:{' '}
        <span className="font-mono font-semibold">Space</span> lật thẻ ·{' '}
        <span className="font-mono font-semibold">← / →</span> trước / tiếp theo
        · <span className="font-mono font-semibold">S</span> nghe phát âm ·{' '}
        <span className="font-mono font-semibold">M</span> đánh dấu thuộc
      </p>
    </div>
  );
}
