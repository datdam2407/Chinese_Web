import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Film,
  Headphones,
  Keyboard,
  Landmark,
  Mic,
  Music,
  PenTool,
  RotateCcw,
  Sparkles,
  Utensils,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  COMMON_IDIOMS,
  CULTURE_TOPICS,
  EIGHT_BASIC_STROKES,
  IME_INSTALL_STEPS,
  PODCAST_AND_MOVIES,
  READING_PASSAGES,
  SCRIPT_COMPARISON,
  SHADOWING_STEPS,
  SLANG_AND_FOOD_CULTURE,
  SONG_LESSONS,
  STROKE_ORDER_RULES,
  TOOL_GUIDES,
} from '../data/selfStudyData';
import type { GuideSubTab, RouteSelection } from '../types/learning';

interface SelfStudyGuideSectionProps {
  subTab: GuideSubTab;
  onChangeSubTab: (subTab: GuideSubTab) => void;
  onSpeak: (text: string) => void;
  onNavigate: (route: RouteSelection) => void;
}

const SUB_TABS: { id: GuideSubTab; label: string }[] = [
  { id: 'but-thuan', label: 'Bút thuận & Chữ Hán' },
  { id: 'cong-cu', label: 'Công cụ & Phần mềm' },
  { id: 'doc-bai-hat', label: 'Đọc hiểu & Bài hát' },
  { id: 'van-hoa', label: 'Văn hóa & Đời sống' },
];

export function SelfStudyGuideSection({
  subTab,
  onChangeSubTab,
  onSpeak,
  onNavigate,
}: SelfStudyGuideSectionProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [hiddenTranslations, setHiddenTranslations] = useState<Record<string, boolean>>({});

  const toggleTranslation = (id: string) => {
    setHiddenTranslations((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Thư mục Cẩm Nang Tự Học · Kiến thức nền tảng từ số 0
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Cẩm nang tự học tiếng Trung toàn diện
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Tổng hợp quy tắc viết chữ Hán, phân biệt Giản thể – Phồn thể, cài bộ gõ &amp; từ điển, luyện đọc song ngữ – bài hát và văn hóa ứng xử Trung Quốc.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Phân mục Cẩm nang tự học"
          className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/70 self-start gap-1"
        >
          {SUB_TABS.map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeSubTab(t.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-tab 1: Bút thuận & Chữ Hán */}
      {subTab === 'but-thuan' && (
        <div className="space-y-8">
          {/* 8 Basic Strokes */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Nền tảng viết chữ Hán
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                  <PenTool className="w-5 h-5 text-emerald-800" />
                  <span>8 nét cơ bản cấu tạo nên mọi chữ Hán</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ tab: 'bo-thu', radicalMode: 'strokes' })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 self-start sm:self-center whitespace-nowrap"
              >
                <span>Tra cứu 214 Bộ Thủ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {EIGHT_BASIC_STROKES.map((stroke) => (
                <button
                  key={stroke.name}
                  type="button"
                  onClick={() => onSpeak(stroke.cn)}
                  className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="chinese-text text-3xl font-bold text-emerald-800">
                      {stroke.glyph}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span>VD:</span>
                      <span className="chinese-text text-base font-bold text-slate-900">
                        {stroke.cn}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800" />
                    </div>
                  </div>
                  <div className="font-bold text-sm text-slate-900">{stroke.name}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{stroke.guide}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 7 Stroke Order Rules */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
            <div>
              <p className="text-xs font-semibold text-amber-700">
                Viết đúng từ nét đầu tiên
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                7 quy tắc bút thuận (顺笔) bắt buộc phải nhớ
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {STROKE_ORDER_RULES.map((rule) => (
                <div
                  key={rule.num}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono tabular-nums text-sm font-bold text-emerald-800">
                        {rule.num}
                      </span>
                      <h3 className="font-bold text-base text-slate-900">{rule.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {rule.desc}
                    </p>
                    <p className="text-xs font-medium text-amber-700 pt-1">
                      Thứ tự mẫu: {rule.orderHint}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSpeak(rule.sampleChar)}
                    title={`Nghe phát âm ${rule.sampleChar}`}
                    className="shrink-0 w-20 p-3 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 text-center transition-colors group"
                  >
                    <div className="chinese-text text-3xl font-bold text-slate-900">
                      {rule.sampleChar}
                    </div>
                    <div className="pinyin-text text-[11px] font-medium text-emerald-800 mt-1">
                      {rule.samplePy}
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Simplified vs Traditional vs Cantonese + Tieng Trung Boi */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Định hướng đúng ngay từ đầu
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                  Phân biệt Giản thể · Phồn thể · Quảng Đông
                </h2>
              </div>

              <div className="space-y-3.5">
                {SCRIPT_COMPARISON.variants.map((v) => (
                  <div
                    key={v.name}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-sm sm:text-base text-slate-900">
                        {v.name}
                      </h3>
                      <span className="text-xs font-semibold text-emerald-800">
                        {v.region}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Chữ viết: {v.script} · Ngữ âm: {v.pronunciation}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {v.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="text-xs font-bold text-slate-800">
                  Đối chiếu mặt chữ Giản thể ↔ Phồn thể (Bấm để nghe)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SCRIPT_COMPARISON.samplePairs.map((pair) => (
                    <button
                      key={pair.simplified}
                      type="button"
                      onClick={() => onSpeak(pair.simplified)}
                      className="text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="chinese-text text-lg font-bold text-slate-900">
                          {pair.simplified}
                        </span>
                        <span className="text-xs text-slate-400">↔</span>
                        <span className="chinese-text text-lg font-medium text-amber-700">
                          {pair.traditional}
                        </span>
                      </div>
                      <div className="pinyin-text text-xs text-emerald-800 font-medium mt-0.5">
                        {pair.py}
                      </div>
                      <div className="text-xs text-slate-600">{pair.vi}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
              <p className="text-xs font-semibold text-amber-700">
                Giải đáp cho người mới
              </p>
              <h2 className="text-xl font-bold text-slate-900">
                {SCRIPT_COMPARISON.boiVsStandard.title}
              </h2>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-emerald-800 mb-1">
                    Ưu điểm tạm thời
                  </div>
                  <p className="text-xs sm:text-sm">{SCRIPT_COMPARISON.boiVsStandard.pros}</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <div className="text-xs font-bold text-amber-800 mb-1">
                    Hạn chế nghiêm trọng
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700">
                    {SCRIPT_COMPARISON.boiVsStandard.cons}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs font-bold text-emerald-900 mb-1">
                    Khuyến nghị phương pháp tự học
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-950">
                    {SCRIPT_COMPARISON.boiVsStandard.advice}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ tab: 'phat-am', pronunciationTab: 'phu-am' })}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Học bảng Pinyin chuẩn chỉ trong 3 ngày</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Công cụ & Phần mềm */}
      {subTab === 'cong-cu' && (
        <div className="space-y-8">
          {/* IME Install Steps */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
            <div>
              <p className="text-xs font-semibold text-emerald-800">
                Thao tác thiết yếu
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-emerald-800" />
                <span>Hướng dẫn cài đặt bộ gõ tiếng Trung (Pinyin) trên máy tính &amp; điện thoại</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {IME_INSTALL_STEPS.map((osGuide) => (
                <div
                  key={osGuide.os}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <h3 className="font-bold text-base text-slate-900">{osGuide.os}</h3>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {osGuide.steps.map((step, idx) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-mono tabular-nums text-xs font-bold text-emerald-800 mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          {/* Dictionary & App Tools */}
          <div className="grid md:grid-cols-2 gap-6">
            {TOOL_GUIDES.map((group) => (
              <div
                key={group.category}
                className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4"
              >
                <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                  {group.category}
                </h2>
                <div className="space-y-3.5">
                  {group.items.map((tool) => (
                    <div
                      key={tool.name}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-bold text-sm sm:text-base text-slate-900">
                          {tool.name}
                        </h3>
                        <span className="text-xs font-semibold text-amber-700">
                          {tool.platform}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Podcasts & Movies */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
            <div>
              <p className="text-xs font-semibold text-amber-700">
                Tắm ngôn ngữ tự nhiên
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                Nguồn Podcast &amp; Phim luyện nghe tiếng Trung thụ động
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-emerald-800" />
                  <span>Podcast luyện nghe theo cấp độ</span>
                </h3>
                <div className="space-y-3">
                  {PODCAST_AND_MOVIES.podcasts.map((pod) => (
                    <div
                      key={pod.name}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900">{pod.name}</span>
                        <span className="text-xs font-semibold text-emerald-800">
                          {pod.level}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {pod.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Film className="w-4 h-4 text-amber-700" />
                  <span>Phim &amp; Hoạt hình khẩu ngữ chuẩn</span>
                </h3>
                <div className="space-y-3">
                  {PODCAST_AND_MOVIES.movies.map((m) => (
                    <div
                      key={m.type}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                    >
                      <div className="font-bold text-sm text-slate-900">{m.type}</div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                        {m.titles.map((title) => (
                          <li key={title} className="flex items-start gap-2">
                            <span className="text-emerald-700 font-bold">•</span>
                            <span>{title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Step Shadowing Method */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
            <div>
              <p className="text-xs font-semibold text-emerald-800">
                Phương pháp tự luyện nói phản xạ
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                <Mic className="w-5 h-5 text-emerald-800" />
                <span>4 bước luyện nghe nói bằng kỹ thuật Shadowing (Nói đuổi)</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SHADOWING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-sm font-bold text-amber-700">
                      {item.step}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 3: Đọc hiểu & Bài hát */}
      {subTab === 'doc-bai-hat' && (
        <div className="space-y-10">
          {/* Bilingual Reading Passages */}
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-emerald-800">
                Luyện đọc hiểu &amp; phản xạ HSK 2–4
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-800" />
                <span>Bài đọc song ngữ kèm trắc nghiệm đọc hiểu</span>
              </h2>
            </div>

            <div className="space-y-6">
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
                          <span className="chinese-text mr-2">{passage.titleCn}</span>
                          <span className="text-slate-400 font-normal">·</span>{' '}
                          <span>{passage.titleVi}</span>
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSpeak(passage.cn)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Nghe cả đoạn</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleTranslation(passage.id)}
                          className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          {isTranslationHidden ? 'Hiện bản dịch' : 'Ẩn bản dịch'}
                        </button>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 rounded-xl bg-slate-50 space-y-2">
                      <p className="chinese-text text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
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
                          className="text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors"
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="chinese-text font-bold text-sm text-slate-900">
                              {v.cn}
                            </span>
                            <span className="pinyin-text text-xs text-amber-700">
                              {v.py}
                            </span>
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">{v.vi}</div>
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
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 whitespace-nowrap"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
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
                              btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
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
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-colors flex items-center justify-between gap-2 ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {isAnswered && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                              )}
                              {isAnswered && isSelected && !isCorrect && (
                                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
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
          </div>

          {/* Song Lessons */}
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-amber-700">
                Học qua âm nhạc dễ nhớ
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                <Music className="w-5 h-5 text-amber-700" />
                <span>Học tiếng Trung qua bài hát kinh điển</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {SONG_LESSONS.map((song) => (
                <article
                  key={song.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-amber-700">
                        {song.level}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                        {song.title}
                      </h3>
                      <p className="chinese-text text-sm font-semibold text-emerald-800 mt-0.5">
                        {song.cnTitle}
                      </p>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {song.intro}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {song.lyrics.map((line) => (
                        <button
                          key={line.cn}
                          type="button"
                          onClick={() => onSpeak(line.cn)}
                          className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="chinese-text text-sm font-bold text-slate-900">
                              {line.cn}
                            </span>
                            <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0 mt-0.5" />
                          </div>
                          <div className="pinyin-text text-xs text-amber-700 mt-0.5">
                            {line.py}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">{line.vi}</div>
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
                          className="text-left p-2 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-xs transition-colors"
                        >
                          <div className="flex items-baseline gap-1.5">
                            <span className="chinese-text font-bold text-slate-900">
                              {v.cn}
                            </span>
                            <span className="pinyin-text text-[11px] text-amber-700">
                              {v.py}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600 truncate">{v.vi}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 10 Classic 4-character Idioms */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
            <div>
              <p className="text-xs font-semibold text-emerald-800">
                Mở rộng vốn diễn đạt tự nhiên
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-800" />
                <span>10 thành ngữ &amp; tục ngữ (成语) thông dụng trong giao tiếp</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Bấm vào từng thẻ thành ngữ để nghe cách đọc chuẩn và đối chiếu nghĩa tiếng Việt tương đương.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {COMMON_IDIOMS.map((item) => (
                <button
                  key={item.cn}
                  type="button"
                  onClick={() => onSpeak(item.cn)}
                  className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="chinese-text text-lg font-bold text-slate-900">
                      {item.cn}
                    </span>
                    <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0" />
                  </div>
                  <div className="pinyin-text text-xs font-medium text-amber-700">
                    {item.py}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600">{item.vi}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 4: Văn hóa & Đời sống */}
      {subTab === 'van-hoa' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
            <div>
              <p className="text-xs font-semibold text-emerald-800">
                Hiểu văn hóa để giao tiếp tinh tế
              </p>
              <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-emerald-800" />
                <span>Lễ hội, Di sản &amp; Văn hóa ứng xử Trung Quốc</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {CULTURE_TOPICS.map((topic) => (
                <article
                  key={topic.title}
                  className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <div>
                    <span className="text-xs font-semibold text-amber-700">
                      {topic.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      {topic.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {topic.summary}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {topic.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-emerald-700 font-bold">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Everyday Slang & Breakfast Culture */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
              <div>
                <p className="text-xs font-semibold text-amber-700">
                  Khẩu ngữ đời thường
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                  Từ lóng quen thuộc không nên dịch theo nghĩa đen
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {SLANG_AND_FOOD_CULTURE.slang.map((item) => (
                  <button
                    key={item.cn}
                    type="button"
                    onClick={() => onSpeak(item.cn)}
                    className="text-left p-3.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="chinese-text text-base font-bold text-slate-900">
                        {item.cn}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0" />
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
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Ẩm thực bản địa
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-emerald-800" />
                  <span>Văn hóa bữa sáng phổ biến tại Trung Quốc</span>
                </h2>
              </div>

              <div className="space-y-3">
                {SLANG_AND_FOOD_CULTURE.breakfastComparison.map((dish) => (
                  <button
                    key={dish.cn}
                    type="button"
                    onClick={() => onSpeak(dish.cn)}
                    className="w-full text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="chinese-text text-base font-bold text-slate-900">
                          {dish.cn}
                        </span>
                        <span className="pinyin-text text-xs font-medium text-amber-700">
                          {dish.py}
                        </span>
                      </div>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {dish.vi}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
