import {
  CheckCircle2,
  Download,
  RotateCcw,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import type { ExamItem } from '../types/learning';
import { BaseModal } from './ui/BaseModal';

interface ExamModalProps {
  exam: ExamItem | null;
  onClose: () => void;
  onDownload: (exam: ExamItem) => void;
  onSpeak: (text: string) => void;
}

export function ExamModal({
  exam,
  onClose,
  onDownload,
  onSpeak,
}: ExamModalProps) {
  const [answersByExam, setAnswersByExam] = useState<
    Record<string, Record<number, number>>
  >({});

  if (!exam) return null;

  const answers = answersByExam[exam.id] ?? {};
  const total = exam.miniQuiz.length;
  const score = exam.miniQuiz.reduce(
    (acc, q, idx) => acc + (answers[idx] === q.answer ? 1 : 0),
    0
  );
  const answeredCount = Object.keys(answers).length;

  const resetExamAnswers = () => {
    setAnswersByExam((prev) => ({ ...prev, [exam.id]: {} }));
  };

  return (
    <BaseModal
      isOpen={true}
      onClose={onClose}
      labelledBy="exam-modal-title"
      maxWidthClass="max-w-2xl"
    >
      {/* Header */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            {exam.level} · Mã đề {exam.code}
          </p>
          <h2
            id="exam-modal-title"
            className="font-bold text-lg text-slate-900 mt-0.5"
          >
            {exam.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ"
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Body */}
      <div className="p-6 overflow-y-auto space-y-6 text-sm">
        {/* Exam Structure Summary */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 text-center">
          <div>
            <div className="text-xs text-slate-500">Số lượng câu</div>
            <div className="font-bold text-slate-900 mt-0.5 tabular-nums">
              {exam.questions} câu
            </div>
          </div>
          <div className="border-x border-slate-200">
            <div className="text-xs text-slate-500">Thời gian làm bài</div>
            <div className="font-bold text-amber-700 mt-0.5 tabular-nums">
              {exam.duration}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Hình thức tải</div>
            <div className="font-bold text-emerald-800 mt-0.5">
              Đề &amp; Đáp án
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 mb-1.5">
            Cấu trúc chi tiết bộ đề
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            {exam.structure}
          </p>
        </div>

        {/* Interactive Mini Quiz */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-900">
              Làm thử nhanh câu hỏi trích từ đề
            </span>

            <div className="flex items-center gap-3">
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={resetExamAnswers}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Làm lại</span>
                </button>
              )}
              <span className="text-xs font-mono tabular-nums font-semibold text-emerald-900">
                Điểm: {score}/{total}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {exam.miniQuiz.map((item, qIdx) => {
              const chosen = answers[qIdx];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === item.answer;

              return (
                <div
                  key={item.q}
                  className="p-4 rounded-xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-semibold text-slate-900 text-xs sm:text-sm chinese-text leading-relaxed">
                      Câu {qIdx + 1}: {item.q}
                    </div>
                    {item.audioText && (
                      <button
                        type="button"
                        onClick={() => onSpeak(item.audioText!)}
                        title="Nghe câu tiếng Trung"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-800 text-slate-800 hover:text-white text-xs font-semibold transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Nghe</span>
                      </button>
                    )}
                  </div>

                  <div className="grid gap-2">
                    {item.options.map((opt, oIdx) => {
                      let optionStyle =
                        'border-slate-200 hover:border-emerald-700 bg-slate-50 text-slate-800';
                      if (isAnswered) {
                        if (oIdx === item.answer) {
                          optionStyle =
                            'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (oIdx === chosen) {
                          optionStyle = 'border-red-500 bg-red-50 text-red-900';
                        } else {
                          optionStyle =
                            'border-slate-200 bg-slate-50 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setAnswersByExam((prev) => ({
                              ...prev,
                              [exam.id]: {
                                ...(prev[exam.id] ?? {}),
                                [qIdx]: oIdx,
                              },
                            }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm chinese-text transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${optionStyle}`}
                        >
                          <span>
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </span>
                          {isAnswered && oIdx === item.answer && (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {isAnswered &&
                            oIdx === chosen &&
                            oIdx !== item.answer && (
                              <XCircle
                                className="w-4 h-4 text-red-600 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="pt-2 border-t border-slate-100 text-xs leading-relaxed text-slate-700">
                      <span
                        className={`font-semibold mr-1.5 ${
                          isCorrect ? 'text-emerald-800' : 'text-red-700'
                        }`}
                      >
                        {isCorrect ? 'Chính xác:' : 'Chưa đúng:'}
                      </span>
                      <span>{item.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3 shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          Đóng
        </button>
        <button
          type="button"
          onClick={() => onDownload(exam)}
          className="px-5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Tải bộ đề &amp; đáp án</span>
        </button>
      </div>
    </BaseModal>
  );
}
