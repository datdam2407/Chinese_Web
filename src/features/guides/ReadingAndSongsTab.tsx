import {
  BookOpen,
  CheckCircle2,
  Music,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  COMMON_IDIOMS,
  READING_PASSAGES,
  SONG_LESSONS,
} from '../../data/selfStudyData';

interface ReadingAndSongsTabProps {
  onSpeak: (text: string) => void;
}

export function ReadingAndSongsTab({ onSpeak }: ReadingAndSongsTabProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [hiddenTranslations, setHiddenTranslations] = useState<
    Record<string, boolean>
  >({});

  const toggleTranslation = (id: string) => {
    setHiddenTranslations((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Bilingual Reading Passages */}
      <section id="reading-passages" className="scroll-mt-20 space-y-4">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Luyện đọc hiểu &amp; phản xạ HSK 2–4
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <BookOpen
              className="w-5 h-5 text-emerald-800"
              aria-hidden="true"
            />
            <span>Bài đọc song ngữ kèm trắc nghiệm đọc hiểu</span>
          </h2>
        </div>

        <div className="space-y-5">
          {READING_PASSAGES.map((passage) => {
            const picked = selectedAnswers[passage.id];
            const isTranslationHidden = Boolean(hiddenTranslations[passage.id]);

            return (
              <article
                key={passage.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-semibold text-amber-700">
                      {passage.level}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                      <span lang="zh-Hans" className="chinese-text mr-2">
                        {passage.titleCn}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-slate-400 font-normal"
                      >
                        ·
                      </span>{' '}
                      <span>{passage.titleVi}</span>
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSpeak(passage.cn)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Nghe cả đoạn</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={!isTranslationHidden}
                      onClick={() => toggleTranslation(passage.id)}
                      className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      {isTranslationHidden ? 'Hiện bản dịch' : 'Ẩn bản dịch'}
                    </button>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 space-y-2">
                  <p
                    lang="zh-Hans"
                    className="chinese-text text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed"
                  >
                    {passage.cn}
                  </p>
                  <p className="pinyin-text text-xs sm:text-sm font-medium text-amber-700 leading-relaxed">
                    {passage.py}
                  </p>
                  {!isTranslationHidden && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-200">
                      {passage.vi}
                    </p>
                  )}
                </div>

                {/* Vocab Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {passage.vocab.map((v) => (
                    <button
                      key={v.cn}
                      type="button"
                      onClick={() => onSpeak(v.cn)}
                      className="text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <div className="flex items-baseline gap-2">
                        <span
                          lang="zh-Hans"
                          className="chinese-text font-bold text-sm text-slate-900"
                        >
                          {v.cn}
                        </span>
                        <span className="pinyin-text text-xs text-amber-700">
                          {v.py}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {v.vi}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Comprehension MCQ */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">
                      Câu hỏi đọc hiểu: {passage.question.q}
                    </p>
                    {picked !== undefined && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => {
                            const next = { ...prev };
                            delete next[passage.id];
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Chọn lại</span>
                      </button>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {passage.question.options.map((opt, idx) => {
                      const isAnswered = picked !== undefined;
                      const isSelected = picked === idx;
                      const isCorrect = idx === passage.question.answer;

                      let btnStyle =
                        'bg-white border-slate-200 text-slate-800 hover:border-emerald-700';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold';
                        } else if (isSelected) {
                          btnStyle =
                            'bg-rose-50 border-rose-500 text-rose-900 font-semibold';
                        } else {
                          btnStyle =
                            'bg-slate-50 border-slate-200 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [passage.id]: idx,
                            }))
                          }
                          className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${btnStyle}`}
                        >
                          <span>{opt}</span>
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

                  {picked !== undefined && (
                    <p className="text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                      Giải thích: {passage.question.explanation}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Song Lessons */}
      <section id="song-lessons" className="scroll-mt-20 space-y-4">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Học qua âm nhạc dễ nhớ
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <Music className="w-5 h-5 text-amber-700" aria-hidden="true" />
            <span>Học tiếng Trung qua bài hát kinh điển</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {SONG_LESSONS.map((song) => (
            <article
              key={song.id}
              className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div>
                  <span className="inline-flex px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200/70 text-[11px] font-semibold text-amber-800">
                    {song.level}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1.5">
                    {song.title}
                  </h3>
                  <p
                    lang="zh-Hans"
                    className="chinese-text text-sm font-semibold text-emerald-800 mt-0.5"
                  >
                    {song.cnTitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {song.intro}
                  </p>
                </div>

                <div className="space-y-2">
                  {song.lyrics.map((line) => (
                    <button
                      key={line.cn}
                      type="button"
                      onClick={() => onSpeak(line.cn)}
                      className="w-full text-left p-3 rounded-xl bg-slate-50/80 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-700 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          lang="zh-Hans"
                          className="chinese-text text-sm font-bold text-slate-900"
                        >
                          {line.cn}
                        </span>
                        <Volume2
                          className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="pinyin-text text-xs text-amber-700 mt-0.5">
                        {line.py}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {line.vi}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-700 mb-2">
                  Từ vựng nổi bật trong bài
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {song.vocab.map((v) => (
                    <button
                      key={v.cn}
                      type="button"
                      onClick={() => onSpeak(v.cn)}
                      className="text-left p-2 rounded-lg bg-slate-50/80 hover:bg-emerald-50 border border-slate-200/80 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <div className="flex items-baseline gap-1.5">
                        <span
                          lang="zh-Hans"
                          className="chinese-text font-bold text-slate-900"
                        >
                          {v.cn}
                        </span>
                        <span className="pinyin-text text-[11px] text-amber-700">
                          {v.py}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 truncate">
                        {v.vi}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10 Classic 4-character Idioms */}
      <section
        id="common-idioms"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Mở rộng vốn diễn đạt tự nhiên
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <Sparkles
              className="w-5 h-5 text-emerald-800"
              aria-hidden="true"
            />
            <span>
              10 thành ngữ &amp; tục ngữ (
              <span lang="zh-Hans" className="chinese-text">
                成语
              </span>
              ) thông dụng trong giao tiếp
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Bấm vào từng thẻ thành ngữ để nghe cách đọc chuẩn và đối chiếu nghĩa
            tiếng Việt tương đương.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3.5">
          {COMMON_IDIOMS.map((item) => (
            <button
              key={item.cn}
              type="button"
              onClick={() => onSpeak(item.cn)}
              className="text-left p-4 rounded-xl bg-slate-50/80 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-700 transition-colors group space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  lang="zh-Hans"
                  className="chinese-text text-lg font-bold text-slate-900"
                >
                  {item.cn}
                </span>
                <Volume2
                  className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0"
                  aria-hidden="true"
                />
              </div>
              <div className="pinyin-text text-xs font-medium text-amber-700">
                {item.py}
              </div>
              <div className="text-xs sm:text-sm text-slate-600">{item.vi}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
