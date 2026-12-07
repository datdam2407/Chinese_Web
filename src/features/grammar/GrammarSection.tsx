import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TabList, type TabOption } from '../../components/ui/TabList';
import { GRAMMAR_DATA, GRAMMAR_QUIZZES } from '../../data/grammarData';
import type { GrammarLevel } from '../../types/learning';

interface GrammarSectionProps {
  levelFilter: GrammarLevel;
  onChangeLevel: (level: GrammarLevel) => void;
  onSpeak: (text: string) => void;
}

const GRAMMAR_LEVELS: GrammarLevel[] = [
  'ALL',
  'Sơ cấp (HSK 1–2)',
  'Trung cấp (HSK 3–4)',
  'Cao cấp (HSK 5–6)',
];

export function GrammarSection({
  levelFilter,
  onChangeLevel,
  onSpeak,
}: GrammarSectionProps) {
  const [viewMode, setViewMode] = useState<'rules' | 'quiz'>('rules');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filteredRules = useMemo(() => {
    return GRAMMAR_DATA.filter(
      (g) => levelFilter === 'ALL' || g.level === levelFilter
    );
  }, [levelFilter]);

  const filteredQuizzes = useMemo(() => {
    return GRAMMAR_QUIZZES.filter(
      (q) => levelFilter === 'ALL' || q.level === levelFilter
    );
  }, [levelFilter]);

  const correctCount = useMemo(() => {
    return filteredQuizzes.reduce(
      (acc, q) => (answers[q.id] === q.answer ? acc + 1 : acc),
      0
    );
  }, [answers, filteredQuizzes]);

  const answeredCount = useMemo(() => {
    return filteredQuizzes.filter((q) => answers[q.id] !== undefined).length;
  }, [answers, filteredQuizzes]);

  const tabs: TabOption<'rules' | 'quiz'>[] = [
    { id: 'rules', label: `Công thức & Phân biệt (${filteredRules.length})` },
    { id: 'quiz', label: `Bài tập trắc nghiệm (${filteredQuizzes.length})` },
  ];

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Hệ thống cấu trúc câu · {GRAMMAR_DATA.length} chủ điểm &amp;{' '}
            {GRAMMAR_QUIZZES.length} câu thực hành
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Ngữ pháp tiếng Trung trọng tâm
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tổng hợp trật tự câu, cặp từ dễ nhầm lẫn theo Sơ – Trung – Cao cấp
            kèm trắc nghiệm tự chấm điểm.
          </p>
        </div>

        <TabList
          tabs={tabs}
          activeId={viewMode}
          onChange={setViewMode}
          ariaLabel="Chế độ học ngữ pháp"
          idPrefix="grammar"
        />
      </div>

      {/* Level Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {GRAMMAR_LEVELS.map((level) => {
            const active = levelFilter === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeLevel(level)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {level === 'ALL' ? 'Tất cả trình độ' : level}
              </button>
            );
          })}
        </div>

        {viewMode === 'quiz' && answeredCount > 0 && (
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <span className="font-mono tabular-nums font-semibold text-emerald-800">
              Đúng {correctCount}/{answeredCount} câu đã làm
            </span>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Làm lại</span>
            </button>
          </div>
        )}
      </div>

      <div
        role="tabpanel"
        id={`grammar-panel-${viewMode}`}
        aria-labelledby={`grammar-tab-${viewMode}`}
      >
        {viewMode === 'rules' ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredRules.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl p-6 border border-slate-200 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-700">
                      {item.level}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSpeak(item.exCn)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-800 text-slate-800 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Nghe ví dụ</span>
                    </button>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h2>

                  <div className="p-3 rounded-lg bg-slate-50 text-xs sm:text-sm font-semibold text-emerald-900 font-sans">
                    Công thức: {item.formula}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.usage}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-1">
                  <div
                    lang="zh-Hans"
                    className="chinese-text text-base sm:text-lg font-bold text-slate-900"
                  >
                    {item.exCn}
                  </div>
                  <div className="pinyin-text text-xs sm:text-sm font-medium text-amber-700">
                    {item.exPy}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600">
                    {item.exVi}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredQuizzes.map((quiz, qIdx) => {
              const picked = answers[quiz.id];
              const isAnswered = picked !== undefined;

              return (
                <article
                  key={quiz.id}
                  className="bg-white rounded-xl p-6 border border-slate-200 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-700">
                      Câu {qIdx + 1} · {quiz.level}
                    </span>
                    {quiz.audioText && (
                      <button
                        type="button"
                        onClick={() => onSpeak(quiz.audioText!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-800 text-slate-800 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Nghe đáp án mẫu</span>
                      </button>
                    )}
                  </div>

                  <h2 className="text-base font-bold text-slate-900 leading-snug">
                    {quiz.question}
                  </h2>

                  <div className="space-y-2">
                    {quiz.options.map((opt, oIdx) => {
                      const isSelected = picked === oIdx;
                      const isCorrect = oIdx === quiz.answer;

                      let optionStyle =
                        'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-700';
                      if (isAnswered) {
                        if (isCorrect) {
                          optionStyle =
                            'bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold';
                        } else if (isSelected) {
                          optionStyle =
                            'bg-rose-50 border-rose-500 text-rose-900 font-semibold';
                        } else {
                          optionStyle =
                            'bg-slate-50 border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [quiz.id]: oIdx }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${optionStyle}`}
                        >
                          <span lang="zh-Hans" className="chinese-text">
                            {opt}
                          </span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {isAnswered && isSelected && !isCorrect && (
                            <XCircle
                              className="w-4 h-4 text-rose-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p className="text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
                      Giải thích: {quiz.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default GrammarSection;
