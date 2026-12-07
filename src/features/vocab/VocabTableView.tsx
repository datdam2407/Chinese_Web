import { Check, Volume1, Volume2 } from 'lucide-react';
import type { IndexedVocabItem } from '../../data/vocabLoader';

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
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <caption className="sr-only">Bảng từ vựng chủ đề {topic}</caption>
        <thead>
          <tr className="border-b border-slate-200 bg-white text-xs font-semibold text-slate-500">
            <th scope="col" className="py-3 px-4 w-12">
              #
            </th>
            <th scope="col" className="py-3 px-4">
              Chữ Hán
            </th>
            <th scope="col" className="py-3 px-4">
              Pinyin &amp; Từ loại
            </th>
            <th scope="col" className="py-3 px-4">
              Nghĩa tiếng Việt
            </th>
            <th scope="col" className="py-3 px-4 min-w-[260px]">
              Câu ví dụ
            </th>
            <th scope="col" className="py-3 px-4 text-right w-28">
              Thao tác
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {items.map((item, idx) => {
            const isMastered = masteredSet.has(item.id);
            const isReview = reviewSet.has(item.id);
            const hasExample = Boolean(item.exCn);

            return (
              <tr
                key={item.id}
                className={`hover:bg-emerald-50/40 transition-colors ${
                  isMastered ? 'bg-emerald-50/25' : ''
                }`}
              >
                <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-slate-400 align-top">
                  {idx + 1}
                </td>
                <td className="py-3.5 px-4 align-top">
                  <span
                    lang="zh-Hans"
                    className="chinese-text text-xl sm:text-2xl font-bold text-slate-900 whitespace-nowrap"
                  >
                    {item.hanzi}
                  </span>
                </td>
                <td className="py-3.5 px-4 align-top">
                  <div className="pinyin-text font-medium text-amber-700">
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
                  {hasExample ? (
                    <>
                      <div className="flex items-start gap-2">
                        <span
                          lang="zh-Hans"
                          className="chinese-text text-sm font-medium text-slate-900"
                        >
                          {item.exCn}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSpeak(item.exCn)}
                          title="Nghe câu ví dụ"
                          aria-label={`Nghe câu ví dụ ${item.exCn}`}
                          className="text-slate-400 hover:text-emerald-800 p-0.5 rounded shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                        >
                          <Volume1 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      {item.exPy && (
                        <div className="pinyin-text text-xs text-amber-700">
                          {item.exPy}
                        </div>
                      )}
                      {item.exVi && (
                        <div className="text-xs text-slate-600">{item.exVi}</div>
                      )}
                    </>
                  ) : (
                    <span className="text-xs text-slate-400 italic">
                      Chưa có câu ví dụ — bấm nút loa để nghe phát âm từ
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 align-top text-right">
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
  );
}
