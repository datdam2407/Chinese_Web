import { Volume2 } from 'lucide-react';
import { TabList, type TabOption } from '../../components/ui/TabList';
import {
  FINALS_GROUPS,
  HOMOPHONE_PAIRS,
  INITIALS_GROUPS,
  MULTITONE_WORDS,
  PINYIN_SPELLING_RULES,
  SIMILAR_CHARS,
  TONES_OVERVIEW,
  TONE_RULES,
} from '../../data/pronunciationData';
import type { PronunciationSubTab } from '../../types/learning';

interface PronunciationSectionProps {
  subTab: PronunciationSubTab;
  onChangeSubTab: (subTab: PronunciationSubTab) => void;
  onSpeak: (text: string) => void;
}

const SUB_TABS: readonly TabOption<PronunciationSubTab>[] = [
  { id: 'phu-am', label: 'Phụ Âm (Thanh mẫu)' },
  { id: 'nguyen-am', label: 'Nguyên Âm (Vận mẫu)' },
  { id: 'thanh-dieu', label: 'Thanh điệu & Từ đa âm' },
  { id: 'bien-dieu', label: 'Các quy tắc biến điệu' },
];

export function PronunciationSection({
  subTab,
  onChangeSubTab,
  onSpeak,
}: PronunciationSectionProps) {
  const activeGroups =
    subTab === 'phu-am' ? INITIALS_GROUPS : FINALS_GROUPS;

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Thư mục Phát Âm · Pinyin chuẩn Bắc Kinh
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Bảng phát âm, Thanh điệu &amp; Quy tắc biến điệu
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Bấm trực tiếp vào từng âm tiết hoặc chữ đa âm để nghe phát âm mẫu
            chuẩn phổ thông và xem hướng dẫn đặt khẩu hình lưỡi.
          </p>
        </div>

        <TabList
          tabs={SUB_TABS}
          activeId={subTab}
          onChange={onChangeSubTab}
          ariaLabel="Phân mục Phát Âm"
          idPrefix="pronunciation"
        />
      </div>

      <div
        role="tabpanel"
        id={`pronunciation-panel-${subTab}`}
        aria-labelledby={`pronunciation-tab-${subTab}`}
      >
        {(subTab === 'phu-am' || subTab === 'nguyen-am') && (
          <div className="space-y-6">
            {activeGroups.map((group) => (
              <div
                key={group.name}
                className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4"
              >
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {group.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {group.description}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {group.items.map((sound) => (
                    <button
                      key={sound.symbol}
                      type="button"
                      onClick={() => onSpeak(sound.sampleChar)}
                      className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group flex flex-col justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-2xl font-bold text-emerald-800">
                            {sound.symbol}
                          </span>
                          <span className="text-xs font-medium text-amber-700">
                            <span
                              lang="zh-Hans"
                              className="chinese-text text-sm text-slate-800 mr-1"
                            >
                              {sound.sampleChar}
                            </span>
                            <span className="pinyin-text">
                              ({sound.samplePinyin})
                            </span>
                          </span>
                        </div>
                        <Volume2
                          className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {sound.guide}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {subTab === 'thanh-dieu' && (
          <div className="space-y-8">
            {/* 4 Tones + Neutral Tone */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  4 thanh điệu cơ bản &amp; Thanh nhẹ trong tiếng Trung
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Đọc sai thanh điệu sẽ làm thay đổi hoàn toàn nghĩa của từ. Bấm
                  vào từng thẻ để nghe cao độ chuẩn.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {TONES_OVERVIEW.map((item) => (
                  <button
                    key={item.tone}
                    type="button"
                    onClick={() => onSpeak(item.sampleChar)}
                    className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group flex flex-col justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-bold text-emerald-800">
                          {item.mark}
                        </span>
                        <Volume2
                          className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        {item.tone}
                      </div>
                      <div className="text-[11px] font-semibold text-amber-700">
                        {item.contour}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 space-y-1">
                      <div className="flex items-baseline gap-1.5">
                        <span
                          lang="zh-Hans"
                          className="chinese-text text-lg font-bold text-slate-900"
                        >
                          {item.sampleChar}
                        </span>
                        <span className="pinyin-text text-xs text-amber-700 font-medium">
                          ({item.samplePinyin})
                        </span>
                        <span className="text-xs text-slate-700 font-medium">
                          · {item.meaning}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.guide}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Pinyin Spelling Rules */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  4 quy tắc chính tả Pinyin &amp; đánh dấu thanh
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Giúp ghép âm chuẩn, viết đúng vị trí dấu thanh và gõ phím
                  không bị nhầm chữ ü.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {PINYIN_SPELLING_RULES.map((rule) => (
                  <button
                    key={rule.title}
                    type="button"
                    onClick={() => onSpeak(rule.exampleCn)}
                    className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-sm sm:text-base text-slate-900">
                        {rule.title}
                      </h3>
                      <Volume2
                        className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {rule.rule}
                    </p>
                    <div className="pt-2 border-t border-slate-200/80 text-xs">
                      <span
                        lang="zh-Hans"
                        className="chinese-text font-bold text-slate-900 mr-2"
                      >
                        {rule.exampleCn}
                      </span>
                      <span className="pinyin-text text-amber-700 font-medium mr-2">
                        {rule.examplePy}
                      </span>
                      <span className="text-slate-500">({rule.exampleVi})</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Multi-tone Words */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  10 chữ đa âm (
                  <span lang="zh-Hans" className="chinese-text">
                    多音字
                  </span>
                  ) dễ nhầm nhất khi tự học
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Một mặt chữ Hán nhưng thay đổi cách đọc theo ngữ cảnh. Bấm vào
                  thẻ để nghe câu phân biệt trực tiếp.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {MULTITONE_WORDS.map((word) => (
                  <button
                    key={word.hanzi}
                    type="button"
                    onClick={() => onSpeak(word.sentenceCn)}
                    className="text-left p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group space-y-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          lang="zh-Hans"
                          className="chinese-text text-3xl font-bold text-emerald-800 w-10 text-center shrink-0"
                        >
                          {word.hanzi}
                        </span>
                        <div className="space-y-0.5 text-xs">
                          {word.readings.map((r) => (
                            <div key={r.pinyin} className="text-slate-700">
                              <span className="pinyin-text font-bold text-amber-700 mr-1.5">
                                {r.pinyin}
                              </span>
                              <span>{r.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <Volume2
                        className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="pt-2.5 border-t border-slate-200/80 space-y-0.5">
                      <div
                        lang="zh-Hans"
                        className="chinese-text text-sm font-bold text-slate-900"
                      >
                        {word.sentenceCn}
                      </div>
                      <div className="pinyin-text text-xs text-amber-700">
                        {word.sentencePy}
                      </div>
                      <div className="text-xs text-slate-600">
                        {word.sentenceVi}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 10 Look-alike Hanzi Pairs */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  10 cặp chữ Hán gần giống nhau dễ viết nhầm
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  So sánh chi tiết từng nét khác biệt giữa hai chữ và bấm vào
                  từng chữ để nghe phát âm phân biệt.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {SIMILAR_CHARS.map((pair) => (
                  <div
                    key={`${pair.a.cn}-${pair.b.cn}`}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSpeak(pair.a.cn)}
                        className="text-left p-3 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            lang="zh-Hans"
                            className="chinese-text text-2xl font-bold text-slate-900"
                          >
                            {pair.a.cn}
                          </span>
                          <Volume2
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="pinyin-text text-xs font-semibold text-amber-700 mt-0.5">
                          {pair.a.py}
                        </div>
                        <div className="text-xs text-slate-600">{pair.a.vi}</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSpeak(pair.b.cn)}
                        className="text-left p-3 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            lang="zh-Hans"
                            className="chinese-text text-2xl font-bold text-emerald-800"
                          >
                            {pair.b.cn}
                          </span>
                          <Volume2
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="pinyin-text text-xs font-semibold text-amber-700 mt-0.5">
                          {pair.b.py}
                        </div>
                        <div className="text-xs text-slate-600">{pair.b.vi}</div>
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200/80">
                      {pair.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6 Homophone Pairs */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  6 cặp từ đồng âm (hoặc gần âm) dễ nhầm trong giao tiếp
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Âm đọc tương tự nhau nhưng mặt chữ Hán và ý nghĩa hoàn toàn
                  khác biệt. Bấm để nghe đối chiếu.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {HOMOPHONE_PAIRS.map((item) => (
                  <div
                    key={`${item.wordA.cn}-${item.wordB.cn}`}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="pinyin-text text-xs font-bold text-emerald-800">
                      {item.pinyin}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onSpeak(item.wordA.cn)}
                        className="text-left p-2.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            lang="zh-Hans"
                            className="chinese-text text-base font-bold text-slate-900"
                          >
                            {item.wordA.cn}
                          </span>
                          <Volume2
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {item.wordA.vi}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSpeak(item.wordB.cn)}
                        className="text-left p-2.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            lang="zh-Hans"
                            className="chinese-text text-base font-bold text-slate-900"
                          >
                            {item.wordB.cn}
                          </span>
                          <Volume2
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          {item.wordB.vi}
                        </div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {subTab === 'bien-dieu' && (
          <div className="grid md:grid-cols-2 gap-6">
            {TONE_RULES.map((rule) => (
              <article
                key={rule.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4"
              >
                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {rule.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                    {rule.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {rule.detail}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                  {rule.examples.map((ex) => (
                    <button
                      key={ex.hanzi}
                      type="button"
                      onClick={() => onSpeak(ex.hanzi)}
                      className="text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          lang="zh-Hans"
                          className="chinese-text text-xl font-bold text-slate-900"
                        >
                          {ex.hanzi}
                        </span>
                        <Volume2
                          className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="pinyin-text text-xs mt-1">
                        <span className="text-slate-400 line-through mr-1.5">
                          {ex.original}
                        </span>
                        <span className="text-amber-700 font-semibold">
                          → {ex.changed}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {ex.meaning}
                      </div>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PronunciationSection;
