import { PenTool, X } from 'lucide-react';
import { BaseModal } from '../ui/BaseModal';
import { HanziWriterPad } from './HanziWriterPad';

export interface HanziPracticeTarget {
  text: string;
  pinyin?: string;
  meaning?: string;
  level?: string;
}

interface HanziPracticeModalProps {
  target: HanziPracticeTarget;
  onClose: () => void;
  onSpeak: (text: string) => void;
}

export function HanziPracticeModal({
  target,
  onClose,
  onSpeak,
}: HanziPracticeModalProps) {
  return (
    <BaseModal
      isOpen
      labelledBy="hanzi-practice-modal-title"
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-emerald-800 text-amber-200 flex items-center justify-center shrink-0">
            <PenTool className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id="hanzi-practice-modal-title"
              className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2 flex-wrap"
            >
              <span>Tập viết bút thuận:</span>
              <span lang="zh-Hans" className="chinese-text text-amber-300">
                {target.text}
              </span>
            </h2>
            {target.level && (
              <p className="text-xs text-emerald-300">{target.level}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng khung tập viết"
          className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 sm:p-6 overflow-y-auto">
        <HanziWriterPad
          text={target.text}
          pinyin={target.pinyin}
          meaning={target.meaning}
          onSpeak={onSpeak}
          canvasSize={228}
        />
      </div>
    </BaseModal>
  );
}

export default HanziPracticeModal;
