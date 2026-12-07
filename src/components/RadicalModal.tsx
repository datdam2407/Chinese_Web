import { Volume2, X } from 'lucide-react';
import { useEffect } from 'react';
import type { RadicalItem } from '../types/learning';

interface RadicalModalProps {
  radical: RadicalItem | null;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

export function RadicalModal({
  radical,
  onClose,
  onSpeak,
}: RadicalModalProps) {
  useEffect(() => {
    if (!radical) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [radical, onClose]);

  if (!radical) return null;

  const speakTarget = radical.baseChar ?? radical.char;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="radical-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-slate-600 font-mono tabular-nums">
            {radical.stt !== undefined && (
              <>
                <span className="text-emerald-800">STT #{radical.stt}</span>
                <span aria-hidden="true"> · </span>
              </>
            )}
            <span className="text-amber-700">{radical.strokes} nét</span>
            <span aria-hidden="true"> · </span>
            <span className="font-sans">{radical.semanticGroup}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-start gap-5">
            <button
              type="button"
              onClick={() => onSpeak(speakTarget)}
              title="Bấm để nghe phát âm bộ thủ"
              className="w-20 h-20 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white chinese-text text-5xl font-bold flex items-center justify-center shrink-0 transition-colors relative group"
            >
              <span>{radical.char}</span>
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="radical-modal-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {radical.name}
                </h2>
                <button
                  type="button"
                  onClick={() => onSpeak(speakTarget)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold transition-colors shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe âm</span>
                </button>
              </div>
              {radical.pinyin && (
                <p className="pinyin-text text-sm font-semibold text-amber-700 mt-0.5">
                  Phiên âm: {radical.pinyin}
                </p>
              )}
              <p className="text-sm text-slate-800 font-semibold mt-1">
                Ý nghĩa gốc: {radical.meaning}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Dạng viết / Biến thể:{' '}
                <span className="chinese-text text-slate-700 font-medium">
                  {radical.variants}
                </span>
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 space-y-1.5">
            <div className="text-xs font-bold text-emerald-800">
              Mẹo ghi nhớ &amp; Chiết tự
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {radical.tip}
            </p>
          </div>

          {radical.examples.length > 0 && (
            <div>
              <div className="text-xs font-bold text-slate-600 mb-2.5">
                Chữ Hán tiêu biểu chứa bộ thủ này (bấm để nghe phát âm)
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {radical.examples.map((ex) => (
                  <button
                    key={ex.cn}
                    type="button"
                    onClick={() => onSpeak(ex.cn)}
                    className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 text-center transition-colors group"
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span className="chinese-text text-2xl font-bold text-slate-900">
                        {ex.cn}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800" />
                    </div>
                    <div className="pinyin-text text-xs text-amber-700 font-medium mt-0.5">
                      {ex.py}
                    </div>
                    <div className="text-xs text-slate-600">{ex.vi}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-emerald-800 text-white text-sm font-semibold hover:bg-emerald-900 transition-colors"
          >
            Đã hiểu
          </button>
        </div>
      </div>
    </div>
  );
}
