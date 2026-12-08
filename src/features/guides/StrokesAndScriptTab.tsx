import { ArrowRight, PenTool, Sparkles, Volume2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { AdSlot } from '../../components/ads/AdSlot';
import { HanziWriterPad } from '../../components/hanzi/HanziWriterPad';
import { RouteLink } from '../../components/ui/RouteLink';
import { ADSENSE_SLOTS } from '../../config/site';
import {
  EIGHT_BASIC_STROKES,
  SCRIPT_COMPARISON,
  STROKE_ORDER_RULES,
} from '../../data/selfStudyData';
import type { RouteSelection } from '../../types/learning';

interface StrokesAndScriptTabProps {
  onSpeak: (text: string) => void;
  onNavigate: (route: RouteSelection) => void;
}

interface PracticePreset {
  text: string;
  pinyin: string;
  meaning: string;
}

const QUICK_PRACTICE_PRESETS: readonly PracticePreset[] = [
  { text: '永', pinyin: 'yǒng', meaning: 'Vĩnh viễn (hội tụ đủ 8 nét cơ bản)' },
  { text: '杯子', pinyin: 'bēizi', meaning: 'Cái cốc, cái ly' },
  { text: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào' },
  { text: '学习', pinyin: 'xuéxí', meaning: 'Học tập' },
  { text: '中国', pinyin: 'Zhōngguó', meaning: 'Trung Quốc' },
  { text: '爱', pinyin: 'ài', meaning: 'Yêu, thích' },
  { text: '汉', pinyin: 'hàn', meaning: 'Hán (chữ Hán)' },
  { text: '木', pinyin: 'mù', meaning: 'Gỗ, cây (bộ Mộc)' },
  { text: '水', pinyin: 'shuǐ', meaning: 'Nước (bộ Thủy)' },
  { text: '谢谢', pinyin: 'xièxie', meaning: 'Cảm ơn' },
];

export function StrokesAndScriptTab({
  onSpeak,
  onNavigate,
}: StrokesAndScriptTabProps) {
  const [practiceItem, setPracticeItem] = useState<PracticePreset>(
    QUICK_PRACTICE_PRESETS[0]
  );
  const [customInput, setCustomInput] = useState('');
  const studioRef = useRef<HTMLDivElement>(null);

  const loadIntoPractice = (item: PracticePreset, shouldScroll = false) => {
    setPracticeItem(item);
    onSpeak(item.text);
    if (shouldScroll) {
      studioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    setPracticeItem({
      text: trimmed,
      pinyin: '',
      meaning: 'Chữ Hán tự nhập để luyện viết',
    });
  };

  return (
    <div className="space-y-6">
      {/* Interactive Hanzi Stroke-Order & Guided Writing Studio */}
      <div
        id="hanzi-studio"
        ref={studioRef}
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-800 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
              <span>Bảng tập viết chữ Hán tương tác (ô lưới 米字格)</span>
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Xem bút thuận động &amp; Tập viết từng nét trực tiếp
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Chọn mẫu chữ bên dưới, bấm vào bất kỳ chữ mẫu nào trong bài học
              hoặc tự nhập chữ Hán bất kỳ để xem nét chạy từng bước và tô luyện
              trực tiếp bằng chuột hoặc cảm ứng.
            </p>
          </div>

          <form
            onSubmit={handleCustomSubmit}
            className="flex items-center gap-2 w-full lg:w-auto"
          >
            <label htmlFor="custom-hanzi-input" className="sr-only">
              Nhập chữ Hán để tập viết
            </label>
            <input
              id="custom-hanzi-input"
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Nhập chữ Hán (vd: 永, 杯子, 爱)..."
              maxLength={12}
              className="flex-1 lg:w-60 min-w-0 min-h-[40px] px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white"
            />
            <button
              type="submit"
              className="min-h-[40px] px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              Tập viết
            </button>
          </form>
        </div>

        {/* Quick Practice Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 mr-1">
            Chữ mẫu luyện nhanh:
          </span>
          {QUICK_PRACTICE_PRESETS.map((preset) => {
            const active = practiceItem.text === preset.text;
            return (
              <button
                key={preset.text}
                type="button"
                aria-pressed={active}
                onClick={() => loadIntoPractice(preset, false)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg chinese-text text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-800 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {preset.text}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Writer Component */}
        <HanziWriterPad
          text={practiceItem.text}
          pinyin={practiceItem.pinyin}
          meaning={practiceItem.meaning}
          onSpeak={onSpeak}
          canvasSize={236}
        />
      </div>

      {/* 8 Basic Strokes */}
      <div
        id="basic-strokes"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Nền tảng viết chữ Hán
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
              <PenTool
                className="w-5 h-5 text-emerald-800"
                aria-hidden="true"
              />
              <span>8 nét cơ bản cấu tạo nên mọi chữ Hán</span>
            </h2>
          </div>
          <RouteLink
            route={{ tab: 'bo-thu', radicalMode: 'strokes' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 self-start sm:self-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
          >
            <span>Tra cứu 214 Bộ Thủ</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </RouteLink>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {EIGHT_BASIC_STROKES.map((stroke) => (
            <button
              key={stroke.name}
              type="button"
              onClick={() =>
                loadIntoPractice(
                  {
                    text: stroke.cn,
                    pinyin: '',
                    meaning: `Chữ mẫu cho nét ${stroke.name}`,
                  },
                  true
                )
              }
              className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <div className="flex items-center justify-between">
                <span
                  lang="zh-Hans"
                  className="chinese-text text-3xl font-bold text-emerald-800"
                >
                  {stroke.glyph}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span>Tập viết:</span>
                  <span
                    lang="zh-Hans"
                    className="chinese-text text-base font-bold text-slate-900"
                  >
                    {stroke.cn}
                  </span>
                  <PenTool
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="font-bold text-sm text-slate-900">
                {stroke.name}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {stroke.guide}
              </p>
            </button>
          ))}
        </div>
      </div>

      <AdSlot
        slotId={ADSENSE_SLOTS.articleInFeed}
        variant="in-article"
        routeKey="/cam-nang/but-thuan-va-chu-han"
        placementLabel="Quảng cáo giữa bài viết (Cách xa khung tập viết 米字格)"
      />

      {/* 7 Stroke Order Rules */}
      <div
        id="stroke-rules"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Viết đúng từ nét đầu tiên · Bấm vào chữ mẫu để luyện viết ngay
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
            7 quy tắc bút thuận (
            <span lang="zh-Hans" className="chinese-text">
              笔顺
            </span>
            ) bắt buộc phải nhớ
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {STROKE_ORDER_RULES.map((rule) => (
            <div
              key={rule.num}
              className="p-4 sm:p-5 rounded-xl bg-slate-50/80 border border-slate-200/80 flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono tabular-nums text-sm font-bold text-emerald-800">
                    {rule.num}
                  </span>
                  <h3 className="font-bold text-base text-slate-900">
                    {rule.title}
                  </h3>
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
                onClick={() =>
                  loadIntoPractice(
                    {
                      text: rule.sampleChar,
                      pinyin: rule.samplePy,
                      meaning: `Quy tắc ${rule.num}: ${rule.title}`,
                    },
                    true
                  )
                }
                title={`Xem bút thuận & tập viết chữ ${rule.sampleChar}`}
                aria-label={`Tập viết chữ mẫu ${rule.sampleChar}`}
                className="shrink-0 w-24 p-3 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <div
                  lang="zh-Hans"
                  className="chinese-text text-3xl font-bold text-slate-900"
                >
                  {rule.sampleChar}
                </div>
                <div className="pinyin-text text-[11px] font-medium text-emerald-800 mt-1">
                  {rule.samplePy}
                </div>
                <div className="text-[10px] font-semibold text-amber-700 mt-1 inline-flex items-center gap-0.5">
                  <PenTool className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Tập viết</span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Simplified vs Traditional vs Cantonese + Tieng Trung Boi */}
      <div
        id="script-comparison"
        className="scroll-mt-20 grid lg:grid-cols-12 gap-5 items-start"
      >
        <div className="lg:col-span-7 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5">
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
              Đối chiếu mặt chữ Giản thể ↔ Phồn thể (Bấm để nghe hoặc tập viết)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {SCRIPT_COMPARISON.samplePairs.map((pair) => (
                <div
                  key={pair.simplified}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-700 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        lang="zh-Hans"
                        className="chinese-text text-lg font-bold text-slate-900"
                      >
                        {pair.simplified}
                      </span>
                      <span aria-hidden="true" className="text-xs text-slate-400">
                        ↔
                      </span>
                      <span
                        lang="zh-Hant"
                        className="chinese-text text-lg font-medium text-amber-700"
                      >
                        {pair.traditional}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onSpeak(pair.simplified)}
                        aria-label={`Nghe phát âm ${pair.simplified}`}
                        className="p-1 rounded text-slate-500 hover:text-emerald-800 hover:bg-white transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          loadIntoPractice(
                            {
                              text: pair.simplified,
                              pinyin: pair.py,
                              meaning: pair.vi,
                            },
                            true
                          )
                        }
                        aria-label={`Tập viết ${pair.simplified}`}
                        title="Tập viết"
                        className="p-1 rounded text-slate-500 hover:text-emerald-800 hover:bg-white transition-colors"
                      >
                        <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="pinyin-text text-xs text-emerald-800 font-medium">
                    {pair.py}
                  </div>
                  <div className="text-xs text-slate-600">{pair.vi}</div>
                </div>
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
              <p className="text-xs sm:text-sm">
                {SCRIPT_COMPARISON.boiVsStandard.pros}
              </p>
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
          <RouteLink
            route={{ tab: 'phat-am', pronunciationTab: 'phu-am' }}
            onNavigate={onNavigate}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <span>Học bảng Pinyin chuẩn chỉ trong 3 ngày</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </RouteLink>
        </div>
      </div>
    </div>
  );
}
