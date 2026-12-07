import { Check, ExternalLink, Volume1, Volume2 } from 'lucide-react';
import type { IndexedVocabItem } from '../../data/vocabLoader';
import { getHanziiWordUrl, resolveVocabExample } from './vocabExampleHelper';

interface VocabTableViewProps {
  topic: string;
  items: IndexedVocabItem[];
  masteredSet: Set<string>;
  reviewSet: Set<string>;
  onToggleMastered: (id: string) => void;
  onSpeak: (text: string) => void;
}

export function VocabTableView({
  topic,
  items,
  masteredSet,
  reviewSet,
  onToggleMastered,
  onSpeak,
}: VocabTableViewProps) {
  return (
    <div>
      {/* Mobile Stacked List (< 768px — zero horizontal scroll!) */}
      <div className="md:hidden divide-y divide-slate-100">
        {items.map((item, idx) => {
          const isMastered = masteredSet.has(item.id);
          const isReview = reviewSet.has(item.id);
          const example = resolveVocabExample(item);

          return (
            <article
              key={item.id}
              className={`p-4 space-y-2.5 transition-colors ${
                isMastered ? 'bg-emerald-50/30' : 'bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-mono tabular-nums text-[11px] text-slate-400">
                      #{idx + 1}
                    </span>
                    <span
                      lang="zh-Hans"
                      className="chinese-text text-2xl font-bold text-slate-900"
                    >
                      {item.hanzi}
                    </span>
                    <span className="pinyin-text text-sm font-semibold text-amber-700">
                      {item.pinyin}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {item.level} · {item.pos}
                    {isReview && (
                      <span className="ml-2 font-semibold text-amber-700">
                        · Cần ôn lại
                      </span>
                    )}
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleMastered(item.id)}
                    aria-pressed={isMastered}
                    aria-label={
                      isMastered
                        ? `Bỏ đánh dấu thuộc từ ${item.hanzi}`
                        : `Đánh dấu thuộc từ ${item.hanzi}`
                    }
                    className={`p-2 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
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
                    aria-label={`Nghe phát âm ${item.hanzi}`}
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="text-sm font-medium text-slate-800 leading-snug">
                {item.meaning}
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200/70 p-3 space-y-1">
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
                    className="text-slate-500 hover:text-emerald-800 p-1 rounded shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Volume1 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                {example.exPy && (
                  <div className="pinyin-text text-xs text-amber-700">
                    {example.exPy}
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                  <span>{example.exVi}</span>
                  <a
                    href={getHanziiWordUrl(item.hanzi)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Tra thêm ví dụ trên Hanzii"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline shrink-0"
                  >
                    <span>Hanzii</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Desktop / Tablet Semantic Table (>= 768px) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <caption className="sr-only">Bảng từ vựng chủ đề {topic}</caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500">
              <th scope="col" className="py-3 px-3 lg:px-4 w-11">
                #
              </th>
              <th scope="col" className="py-3 px-3 lg:px-4 w-28">
                Chữ Hán
              </th>
              <th scope="col" className="py-3 px-3 lg:px-4 w-44">
                Pinyin &amp; Từ loại
              </th>
              <th scope="col" className="py-3 px-3 lg:px-4">
                Nghĩa tiếng Việt
              </th>
              <th scope="col" className="py-3 px-3 lg:px-4 w-[36%]">
                Câu ví dụ
              </th>
              <th scope="col" className="py-3 px-3 lg:px-4 text-right w-28">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {items.map((item, idx) => {
              const isMastered = masteredSet.has(item.id);
              const isReview = reviewSet.has(item.id);
              const example = resolveVocabExample(item);

              return (
                <tr
                  key={item.id}
                  className={`hover:bg-emerald-50/40 transition-colors ${
                    isMastered ? 'bg-emerald-50/25' : ''
                  }`}
                >
                  <td className="py-3.5 px-3 lg:px-4 font-mono tabular-nums text-xs text-slate-400 align-top">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 px-3 lg:px-4 align-top">
                    <span
                      lang="zh-Hans"
                      className="chinese-text text-xl lg:text-2xl font-bold text-slate-900 whitespace-nowrap"
                    >
                      {item.hanzi}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 lg:px-4 align-top">
                    <div className="pinyin-text font-medium text-amber-700 break-words">
                      {item.pinyin}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.level} · {item.pos}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 lg:px-4 align-top font-medium text-slate-800 max-w-xs leading-snug">
                    {item.meaning}
                    {isReview && (
                      <span className="block text-[11px] font-semibold text-amber-700 mt-0.5">
                        Cần ôn lại
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 lg:px-4 align-top space-y-0.5">
                    <div className="flex items-start gap-2">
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
                        className="text-slate-400 hover:text-emerald-800 p-0.5 rounded shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <Volume1 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    {example.exPy && (
                      <div className="pinyin-text text-xs text-amber-700">
                        {example.exPy}
                      </div>
                    )}
                    <div className="flex items-baseline justify-between gap-2 text-xs text-slate-600">
                      <span>{example.exVi}</span>
                      <a
                        href={getHanziiWordUrl(item.hanzi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Tra thêm câu ví dụ trên Hanzii"
                        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-800/80 hover:text-emerald-900 hover:underline shrink-0"
                      >
                        <span>Hanzii</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 lg:px-4 align-top text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleMastered(item.id)}
                        aria-pressed={isMastered}
                        title={
                          isMastered
                            ? 'Bỏ đánh dấu đã thuộc'
                            : 'Đánh dấu đã thuộc'
                        }
                        aria-label={
                          isMastered
                            ? `Bỏ đánh dấu thuộc từ ${item.hanzi}`
                            : `Đánh dấu thuộc từ ${item.hanzi}`
                        }
                        className={`p-2 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                          isMastered
                            ? 'bg-emerald-800 border-emerald-800 text-white'
                            : 'bg-white border-slate-200 text-slate-500 hover:text-emerald-800 hover:border-emerald-300'
                        }`}
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSpeak(item.hanzi)}
                        title="Nghe phát âm"
                        aria-label={`Nghe phát âm ${item.hanzi}`}
                        className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
