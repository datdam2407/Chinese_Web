import HanziWriter, { type CharacterJson } from 'hanzi-writer';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  PenTool,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface HanziWriterPadProps {
  /** Single character or multi-character Chinese word (e.g. "杯", "杯子", "礼貌") */
  text: string;
  /** Optional pinyin of the word/character */
  pinyin?: string;
  /** Optional Vietnamese meaning shown as helpful learning context */
  meaning?: string;
  /** Speech callback */
  onSpeak?: (text: string) => void;
  /** Canvas dimension in px (default 232) */
  canvasSize?: number;
  /** Optional initial active character index */
  initialCharIndex?: number;
}

type PadMode = 'watch' | 'practice';

const CJK_CHAR_REGEX = /[\u3400-\u9fff]/g;

export function extractHanziChars(text: string): string[] {
  const matches = text.match(CJK_CHAR_REGEX);
  return matches ? Array.from(matches) : [];
}

const MINI_TILE_SIZE = 44;
const MINI_TRANSFORM = HanziWriter.getScalingTransform(
  MINI_TILE_SIZE,
  MINI_TILE_SIZE,
  4
).transform;

export function HanziWriterPad({
  text,
  pinyin,
  meaning,
  onSpeak,
  canvasSize = 232,
  initialCharIndex = 0,
}: HanziWriterPadProps) {
  const chars = useMemo(() => extractHanziChars(text), [text]);
  const [charIndex, setCharIndex] = useState(initialCharIndex);
  const [mode, setMode] = useState<PadMode>('watch');
  const [showOutline, setShowOutline] = useState(true);
  const [charData, setCharData] = useState<CharacterJson | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>(
    'loading'
  );
  const [completedStrokes, setCompletedStrokes] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const canvasHostRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const activeChar =
    chars[Math.min(charIndex, Math.max(0, chars.length - 1))] ?? '';

  // Reset character index cleanly whenever incoming text changes
  useEffect(() => {
    setCharIndex(initialCharIndex);
    setMode('watch');
    setQuizDone(false);
    setCompletedStrokes(0);
    setMistakes(0);
  }, [text, initialCharIndex]);

  const startQuizOnWriter = useCallback(
    (writer: HanziWriter, outlineVisible: boolean) => {
      setCompletedStrokes(0);
      setMistakes(0);
      setQuizDone(false);

      if (outlineVisible) {
        void writer.showOutline({ duration: 150 });
      } else {
        void writer.hideOutline({ duration: 150 });
      }

      void writer.quiz({
        showHintAfterMisses: 2,
        highlightOnComplete: true,
        leniency: 1.1,
        onCorrectStroke: (strokeData) => {
          setCompletedStrokes(strokeData.strokeNum + 1);
        },
        onMistake: (strokeData) => {
          setMistakes(strokeData.totalMistakes);
        },
        onComplete: (summary) => {
          setMistakes(summary.totalMistakes);
          setQuizDone(true);
        },
      });
    },
    []
  );

  // Mount & configure HanziWriter whenever activeChar or canvasSize changes
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || !activeChar) return;

    let cancelled = false;
    host.innerHTML = '';
    writerRef.current = null;
    setCharData(null);
    setLoadState('loading');
    setCompletedStrokes(0);
    setMistakes(0);
    setQuizDone(false);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    void HanziWriter.loadCharacterData(activeChar)
      .then((data) => {
        if (cancelled) return;
        if (!data || !data.strokes?.length) {
          setLoadState('error');
          return;
        }
        setCharData(data);
        setLoadState('ready');

        host.innerHTML = '';
        const writer = HanziWriter.create(host, activeChar, {
          width: canvasSize,
          height: canvasSize,
          padding: Math.round(canvasSize * 0.085),
          strokeColor: '#1E3A5F',
          radicalColor: '#B91C1C',
          outlineColor: '#CBD5E1',
          highlightColor: '#059669',
          drawingColor: '#065F46',
          drawingWidth: 22,
          showCharacter: true,
          showOutline: true,
          strokeAnimationSpeed: 1.15,
          delayBetweenStrokes: 240,
          charDataLoader: () => Promise.resolve(data),
        });

        writerRef.current = writer;

        if (mode === 'practice') {
          startQuizOnWriter(writer, showOutline);
        } else if (!prefersReducedMotion) {
          void writer.animateCharacter();
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadState('error');
        }
      });

    return () => {
      cancelled = true;
      writerRef.current?.cancelQuiz();
      writerRef.current = null;
      host.innerHTML = '';
    };
    // Re-initialize writer only on character/size change; mode transitions are handled cleanly below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeChar, canvasSize]);

  const handleAnimate = () => {
    const writer = writerRef.current;
    if (!writer) return;
    writer.cancelQuiz();
    setMode('watch');
    setQuizDone(false);
    void writer.showOutline({ duration: 100 });
    void writer.animateCharacter();
  };

  const handleEnterPractice = () => {
    const writer = writerRef.current;
    if (!writer) return;
    setMode('practice');
    startQuizOnWriter(writer, showOutline);
  };

  const handleBackToWatch = () => {
    const writer = writerRef.current;
    if (!writer) return;
    writer.cancelQuiz();
    setMode('watch');
    setQuizDone(false);
    void writer.showOutline({ duration: 150 });
    void writer.showCharacter({ duration: 200 });
  };

  const handleToggleOutline = () => {
    const writer = writerRef.current;
    const next = !showOutline;
    setShowOutline(next);
    if (!writer) return;
    if (next) {
      void writer.showOutline({ duration: 150 });
    } else {
      void writer.hideOutline({ duration: 150 });
    }
  };

  const handleHintStroke = () => {
    const writer = writerRef.current;
    if (!writer || !charData) return;
    const targetIdx = Math.min(completedStrokes, charData.strokes.length - 1);
    void writer.highlightStroke(targetIdx);
  };

  const handleSelectStepTile = (strokeIdx: number) => {
    const writer = writerRef.current;
    if (!writer) return;
    if (mode === 'practice') {
      void writer.highlightStroke(strokeIdx);
    } else {
      void writer.animateStroke(strokeIdx);
    }
  };

  const handleNextChar = () => {
    if (chars.length <= 1) return;
    const nextIdx = (charIndex + 1) % chars.length;
    setCharIndex(nextIdx);
  };

  if (chars.length === 0) {
    return (
      <div className="p-6 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-sm text-slate-500">
        Nhập ít nhất một chữ Hán (ví dụ: 永, 杯, 你好) để xem bút thuận và tập
        viết.
      </div>
    );
  }

  const totalStrokes = charData?.strokes.length ?? 0;
  const hasRadicalHighlight = Boolean(
    charData?.radStrokes && charData.radStrokes.length > 0
  );

  return (
    <div className="space-y-4">
      {/* Multi-character selector tabs (e.g. [ 杯 ] [ 子 ]) */}
      {chars.length > 1 && (
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Chọn từng chữ đơn để tập viết"
        >
          {chars.map((ch, idx) => {
            const active = idx === charIndex;
            return (
              <button
                key={`${ch}-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCharIndex(idx)}
                className={`min-w-[40px] h-10 px-2.5 rounded-lg chinese-text text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200'
                }`}
              >
                {ch}
              </button>
            );
          })}
          <span className="text-xs text-slate-500 ml-1">
            Chọn từng chữ đơn để xem nét &amp; tập viết
          </span>
        </div>
      )}

      {/* Main Layout: Mi-zi-ge Canvas + Info & Controls */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Mi-zi-ge (米字格) Calligraphy Grid Square */}
        <div className="flex flex-col items-center gap-2.5 shrink-0">
          <div
            className={`relative rounded-2xl border-2 bg-[#FAF9F6] overflow-hidden shadow-inner transition-colors ${
              mode === 'practice'
                ? 'border-emerald-600 ring-4 ring-emerald-500/10 touch-none select-none cursor-crosshair'
                : 'border-slate-200'
            }`}
            style={{ width: canvasSize, height: canvasSize }}
          >
            {/* Traditional Mi-zi-ge (米字格) dashed guide lines */}
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <line
                x1="0"
                y1="0"
                x2="100"
                y2="100"
                stroke="#E2E8F0"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
              <line
                x1="100"
                y1="0"
                x2="0"
                y2="100"
                stroke="#E2E8F0"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
              <line
                x1="50"
                y1="0"
                x2="50"
                y2="100"
                stroke="#CBD5E1"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
              <line
                x1="0"
                y1="50"
                x2="100"
                y2="50"
                stroke="#CBD5E1"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
            </svg>

            {/* HanziWriter SVG mount target */}
            <div
              ref={canvasHostRef}
              className="relative z-10 w-full h-full"
              aria-label={`Khung bút thuận và tập viết chữ ${activeChar}`}
            />

            {/* Loading Overlay */}
            {loadState === 'loading' && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#FAF9F6]/85 text-slate-500 gap-2">
                <Loader2
                  className="w-6 h-6 text-emerald-700 animate-spin"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium">
                  Đang tải nét chữ…
                </span>
              </div>
            )}

            {/* Error Fallback */}
            {loadState === 'error' && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#FAF9F6] p-4 text-center gap-1.5">
                <span
                  lang="zh-Hans"
                  className="chinese-text text-6xl font-bold text-slate-800"
                >
                  {activeChar}
                </span>
                <span className="text-[11px] text-slate-500">
                  Chưa có dữ liệu nét tự động cho ký tự này
                </span>
              </div>
            )}

            {/* Corner Replay Button (exact bottom-right position for instant replay!) */}
            {loadState === 'ready' && (
              <button
                type="button"
                onClick={mode === 'practice' ? handleEnterPractice : handleAnimate}
                title={
                  mode === 'practice'
                    ? 'Viết lại từ nét đầu'
                    : 'Chạy lại hoạt ảnh bút thuận'
                }
                aria-label={
                  mode === 'practice'
                    ? `Viết lại chữ ${activeChar}`
                    : `Chạy lại bút thuận chữ ${activeChar}`
                }
                className="absolute bottom-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-emerald-800 text-slate-700 hover:text-white border border-slate-200 hover:border-emerald-800 shadow-xs inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <RotateCw className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Primary "Tập viết" CTA & Practice Toolbar */}
          {loadState === 'ready' &&
            (mode === 'watch' ? (
              <div className="w-full flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAnimate}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Chạy nét</span>
                </button>
                <button
                  type="button"
                  onClick={handleEnterPractice}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tập viết</span>
                </button>
              </div>
            ) : (
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold px-1">
                  <span className="text-emerald-800 font-mono tabular-nums">
                    Nét {Math.min(completedStrokes, totalStrokes)} /{' '}
                    {totalStrokes}
                  </span>
                  <span className="text-slate-500 font-mono tabular-nums">
                    Lỗi: {mistakes}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={handleHintStroke}
                    className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Gợi ý</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleOutline}
                    aria-pressed={showOutline}
                    className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    {showOutline ? (
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{showOutline ? 'Nét mờ' : 'Ẩn nét'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBackToWatch}
                    className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Xem mẫu</span>
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* Right Info Column: Pinyin, Stroke Count, Legend, Completion & Step-by-Step Fan */}
        <div className="flex-1 min-w-0 w-full space-y-3.5">
          {/* Character Header Metadata */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span
                  lang="zh-Hans"
                  className="chinese-text text-2xl font-bold text-slate-900"
                >
                  {activeChar}
                </span>
                {pinyin && (
                  <span className="pinyin-text text-sm font-semibold text-amber-700">
                    {pinyin}
                  </span>
                )}
              </div>

              {onSpeak && (
                <button
                  type="button"
                  onClick={() => onSpeak(activeChar)}
                  aria-label={`Nghe phát âm chữ ${activeChar}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Nghe chữ</span>
                </button>
              )}
            </div>

            {meaning && (
              <p className="text-xs sm:text-sm text-slate-700 leading-snug">
                <span className="font-semibold text-slate-500">Nghĩa: </span>
                {meaning}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 pt-1 border-t border-slate-200/70">
              <span>
                Số nét:{' '}
                <strong className="font-mono tabular-nums text-slate-900">
                  {totalStrokes > 0 ? totalStrokes : '—'}
                </strong>
              </span>
              {hasRadicalHighlight && (
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#B91C1C]"
                  />
                  <span>Bộ thủ</span>
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#1E3A5F] ml-1"
                  />
                  <span>Nét còn lại</span>
                </span>
              )}
            </div>
          </div>

          {/* Quiz Status / Completion Banner */}
          {mode === 'practice' && (
            <div
              role="status"
              aria-live="polite"
              className={`p-3 rounded-xl border text-xs leading-relaxed flex flex-wrap items-center justify-between gap-2 ${
                quizDone
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-amber-50/70 border-amber-200 text-amber-900'
              }`}
            >
              {quizDone ? (
                <>
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Hoàn thành chữ{' '}
                      <strong lang="zh-Hans" className="chinese-text text-sm">
                        {activeChar}
                      </strong>{' '}
                      ({totalStrokes} nét · {mistakes} lỗi)!
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleEnterPractice}
                      className="px-2.5 py-1 rounded-lg bg-white border border-emerald-300 text-emerald-900 font-semibold hover:bg-emerald-100 transition-colors"
                    >
                      Viết lại
                    </button>
                    {chars.length > 1 && (
                      <button
                        type="button"
                        onClick={handleNextChar}
                        className="px-2.5 py-1 rounded-lg bg-emerald-800 text-white font-semibold hover:bg-emerald-900 transition-colors"
                      >
                        Chữ tiếp →
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <span>
                  Dùng chuột hoặc ngón tay tô lần lượt từng nét ngay trên ô{' '}
                  <strong>米字格</strong> bên cạnh. Sai 2 lần hệ thống sẽ tự
                  nháy gợi ý hướng nét!
                </span>
              )}
            </div>
          )}

          {/* Progressive Stroke-Order Fan Strip (1 -> 2 -> ... -> N) */}
          {charData && charData.strokes.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  Thứ tự từng nét (bấm vào từng ô để xem nét đó):
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-52 overflow-y-auto pr-1">
                {charData.strokes.map((_, stepIdx) => (
                  <button
                    key={stepIdx}
                    type="button"
                    onClick={() => handleSelectStepTile(stepIdx)}
                    title={`Xem nét thứ ${stepIdx + 1}`}
                    aria-label={`Xem nét thứ ${stepIdx + 1} của chữ ${activeChar}`}
                    className="relative w-11 h-11 rounded-lg overflow-hidden bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-600 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <span className="absolute top-0.5 left-1 font-mono text-[9px] font-bold text-slate-400 leading-none">
                      {stepIdx + 1}
                    </span>
                    <svg
                      className="w-full h-full block"
                      viewBox={`0 0 ${MINI_TILE_SIZE} ${MINI_TILE_SIZE}`}
                      aria-hidden="true"
                    >
                      <g transform={MINI_TRANSFORM}>
                        {charData.strokes.slice(0, stepIdx + 1).map((d, i) => (
                          <path
                            key={i}
                            d={d}
                            fill={i === stepIdx ? '#B91C1C' : '#334155'}
                          />
                        ))}
                      </g>
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
