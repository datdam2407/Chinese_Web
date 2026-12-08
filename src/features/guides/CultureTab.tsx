import { Landmark, Utensils, Volume2 } from 'lucide-react';
import {
  CULTURE_TOPICS,
  SLANG_AND_FOOD_CULTURE,
} from '../../data/selfStudyData';

interface CultureTabProps {
  onSpeak: (text: string) => void;
}

export function CultureTab({ onSpeak }: CultureTabProps) {
  return (
    <div className="space-y-6">
      <section
        id="culture-topics"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Hiểu văn hóa để giao tiếp tinh tế
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <Landmark
              className="w-5 h-5 text-emerald-800"
              aria-hidden="true"
            />
            <span>Lễ hội, Di sản &amp; Văn hóa ứng xử Trung Quốc</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {CULTURE_TOPICS.map((topic) => (
            <article
              key={topic.title}
              className="p-5 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3"
            >
              <div>
                <span className="inline-flex px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200/70 text-[11px] font-semibold text-amber-800">
                  {topic.category}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1.5">
                  {topic.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {topic.summary}
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {topic.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="text-emerald-700 font-bold"
                    >
                      •
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Everyday Slang & Breakfast Culture */}
      <div className="grid lg:grid-cols-2 gap-5">
        <section
          id="everyday-slang"
          className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-4"
        >
          <div>
            <p className="text-xs font-semibold text-amber-700">
              Khẩu ngữ đời thường
            </p>
            <h2 className="text-lg font-bold text-slate-900 mt-0.5">
              Từ lóng quen thuộc không nên dịch theo nghĩa đen
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {SLANG_AND_FOOD_CULTURE.slang.map((item) => (
              <button
                key={item.cn}
                type="button"
                onClick={() => onSpeak(item.cn)}
                className="text-left p-3.5 rounded-xl bg-slate-50/80 hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-700 transition-colors group space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    lang="zh-Hans"
                    className="chinese-text text-base font-bold text-slate-900"
                  >
                    {item.cn}
                  </span>
                  <Volume2
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="pinyin-text text-xs font-medium text-amber-700">
                  {item.py}
                </div>
                <div className="text-xs text-slate-500">
                  Nghĩa đen: {item.literal}
                </div>
                <div className="text-xs font-semibold text-emerald-800">
                  Nghĩa thực: {item.meaning}
                </div>
              </button>
            ))}
          </div>
        </section>

        <section
          id="breakfast-culture"
          className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-4"
        >
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Ẩm thực bản địa
            </p>
            <h2 className="text-lg font-bold text-slate-900 mt-0.5 flex items-center gap-2">
              <Utensils
                className="w-5 h-5 text-emerald-800"
                aria-hidden="true"
              />
              <span>Văn hóa bữa sáng phổ biến tại Trung Quốc</span>
            </h2>
          </div>

          <div className="space-y-3">
            {SLANG_AND_FOOD_CULTURE.breakfastComparison.map((dish) => (
              <button
                key={dish.cn}
                type="button"
                onClick={() => onSpeak(dish.cn)}
                className="w-full text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      lang="zh-Hans"
                      className="chinese-text text-base font-bold text-slate-900"
                    >
                      {dish.cn}
                    </span>
                    <span className="pinyin-text text-xs font-medium text-amber-700">
                      {dish.py}
                    </span>
                  </div>
                  <Volume2
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {dish.vi}
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
