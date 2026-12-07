import { Film, Headphones, Keyboard, Mic } from 'lucide-react';
import {
  IME_INSTALL_STEPS,
  PODCAST_AND_MOVIES,
  SHADOWING_STEPS,
  TOOL_GUIDES,
} from '../../data/selfStudyData';

export function ToolsAndMediaTab() {
  return (
    <div className="space-y-8">
      {/* IME Install Steps */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Thao tác thiết yếu
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <Keyboard
              className="w-5 h-5 text-emerald-800"
              aria-hidden="true"
            />
            <span>
              Hướng dẫn cài đặt bộ gõ tiếng Trung (Pinyin) trên máy tính &amp;
              điện thoại
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {IME_INSTALL_STEPS.map((osGuide) => (
            <div
              key={osGuide.os}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
            >
              <h3 className="font-bold text-base text-slate-900">
                {osGuide.os}
              </h3>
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
              <Headphones
                className="w-4 h-4 text-emerald-800"
                aria-hidden="true"
              />
              <span>Podcast luyện nghe theo cấp độ</span>
            </h3>
            <div className="space-y-3">
              {PODCAST_AND_MOVIES.podcasts.map((pod) => (
                <div
                  key={pod.name}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900">
                      {pod.name}
                    </span>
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
              <Film className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>Phim &amp; Hoạt hình khẩu ngữ chuẩn</span>
            </h3>
            <div className="space-y-3">
              {PODCAST_AND_MOVIES.movies.map((m) => (
                <div
                  key={m.type}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="font-bold text-sm text-slate-900">
                    {m.type}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {m.titles.map((title) => (
                      <li key={title} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-emerald-700 font-bold"
                        >
                          •
                        </span>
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
            <Mic className="w-5 h-5 text-emerald-800" aria-hidden="true" />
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
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
