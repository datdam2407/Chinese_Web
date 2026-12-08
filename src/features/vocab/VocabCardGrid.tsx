import { Check, PenTool, Volume1, Volume2 } from 'lucide-react';
import { Fragment } from 'react';
import { AdSlot } from '../../components/ads/AdSlot';
import { ADSENSE_SLOTS } from '../../config/site';
import type { IndexedVocabItem } from '../../data/vocabLoader';
import { resolveVocabExample } from './vocabExampleHelper';
import { VocabIllustration } from './VocabIllustration';

interface VocabCardGridProps {
  items: IndexedVocabItem[];
  masteredSet: Set<string>;
  reviewSet: Set<string>;
  onToggleMastered: (id: string) => void;
  onSpeak: (text: string) => void;
  onPracticeWrite: (item: IndexedVocabItem) => void;
}

export function VocabCardGrid({
  items,
  masteredSet,
  reviewSet,
  onToggleMastered,
  onSpeak,
  onPracticeWrite,
}: VocabCardGridProps) {
  return (
    <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item, idx) => {
        const isMastered = masteredSet.has(item.id);
        const isReview = reviewSet.has(item.id);
        const example = resolveVocabExample(item);

        return (
          <Fragment key={item.id}>
            <article
              className={`rounded-xl p-4 border flex flex-col justify-between gap-3.5 hover:border-emerald-700 hover:shadow-md hover:shadow-emerald-950/5 transition-all ${
                isMastered
                  ? 'bg-emerald-50/35 border-emerald-200'
                  : 'bg-slate-50/50 border-slate-200/90'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs text-slate-500 font-medium truncate">
                    <span className="font-mono tabular-nums text-slate-400 mr-1.5">
                      #{idx + 1}
                    </span>
                    <span className="text-emerald-800 font-semibold">
                      {item.level}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.pos}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onPracticeWrite(item)}
                      title="Xem bút thuận & Tập viết"
                      aria-label={`Tập viết chữ ${item.hanzi}`}
                      className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-700 text-amber-800 hover:text-white border border-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <PenTool className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleMastered(item.id)}
                      aria-pressed={isMastered}
                      title={
                        isMastered ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'
                      }
                      aria-label={
                        isMastered
                          ? `Bỏ đánh dấu thuộc từ ${item.hanzi}`
                          : `Đánh dấu thuộc từ ${item.hanzi}`
                      }
                      className={`p-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                        isMastered
                          ? 'bg-emerald-800 border-emerald-800 text-white'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-emerald-800'
                      }`}
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSpeak(item.hanzi)}
                      title="Nghe phát âm từ vựng"
                      aria-label={`Nghe phát âm ${item.hanzi}`}
                      className="p-1.5 rounded-lg bg-white hover:bg-emerald-800 text-emerald-800 hover:text-white border border-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <VocabIllustration item={item} size="sm" />
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        lang="zh-Hans"
                        className="chinese-text text-2xl sm:text-3xl font-bold text-slate-900"
                      >
                        {item.hanzi}
                      </span>
                      <span className="pinyin-text text-sm font-semibold text-amber-700 break-words">
                        {item.pinyin}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-800 mt-0.5 leading-snug">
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
                <div className="flex items-start justify-between gap-2">
                  <span
                    lang="zh-Hans"
                    className="chinese-text text-sm font-medium text-slate-900 leading-snug"
                  >
                    {example.exCn}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeak(example.exCn)}
                    title="Nghe câu ví dụ"
                    aria-label={`Nghe câu ví dụ ${example.exCn}`}
                    className="text-slate-400 hover:text-emerald-800 shrink-0 p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Volume1 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                {example.exPy && (
                  <div className="pinyin-text text-xs text-amber-700">
                    {example.exPy}
                  </div>
                )}
                <div className="text-xs text-slate-600">{example.exVi}</div>
              </div>
            </article>

            {idx === 5 && items.length >= 7 && (
              <div className="sm:col-span-2 lg:col-span-3">
                <AdSlot
                  slotId={ADSENSE_SLOTS.vocabInFeed}
                  variant="in-feed"
                  routeKey={`cards-${item.level}-${idx}`}
                  placementLabel="Khám phá công cụ & lộ trình tự học HSK 3.0"
                />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
