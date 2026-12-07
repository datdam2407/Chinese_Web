import { ArrowRight, PenTool, Volume2 } from 'lucide-react';
import { RouteLink } from '../../components/ui/RouteLink';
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

export function StrokesAndScriptTab({
  onSpeak,
  onNavigate,
}: StrokesAndScriptTabProps) {
  return (
    <div className="space-y-8">
      {/* 8 Basic Strokes */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Nền tảng viết chữ Hán
            </p>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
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
              onClick={() => onSpeak(stroke.cn)}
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
                  <span>VD:</span>
                  <span
                    lang="zh-Hans"
                    className="chinese-text text-base font-bold text-slate-900"
                  >
                    {stroke.cn}
                  </span>
                  <Volume2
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

      {/* 7 Stroke Order Rules */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Viết đúng từ nét đầu tiên
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">
            7 quy tắc bút thuận (
            <span lang="zh-Hans" className="chinese-text">
              顺笔
            </span>
            ) bắt buộc phải nhớ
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
                onClick={() => onSpeak(rule.sampleChar)}
                title={`Nghe phát âm ${rule.sampleChar}`}
                aria-label={`Nghe phát âm ${rule.sampleChar}`}
                className="shrink-0 w-20 p-3 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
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
                  className="text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <div className="flex items-baseline gap-2">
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
