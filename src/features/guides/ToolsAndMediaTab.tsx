import {
  Check,
  ChevronRight,
  Copy,
  Film,
  Headphones,
  Keyboard,
  Laptop,
  LayoutGrid,
  Mic,
  RotateCcw,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import {
  IME_PLATFORM_GUIDES,
  PODCAST_AND_MOVIES,
  SHADOWING_STEPS,
  TOOL_GUIDES,
  type ImeOsId,
  type ImePlatformGuide,
} from '../../data/selfStudyData';

interface PinyinCandidate {
  input: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
}

const PINYIN_SANDBOX_DICT: readonly PinyinCandidate[] = [
  { input: 'nv', hanzi: '女', pinyin: 'nǚ', meaning: 'nữ, phụ nữ (v → ü)' },
  { input: 'nver', hanzi: '女儿', pinyin: 'nǚ’ér', meaning: 'con gái (v → ü)' },
  { input: 'lv', hanzi: '绿', pinyin: 'lǜ', meaning: 'màu xanh lá (v → ü)' },
  { input: 'lvyou', hanzi: '旅游', pinyin: 'lǚyóu', meaning: 'du lịch (v → ü)' },
  { input: 'lvshi', hanzi: '律师', pinyin: 'lǜshī', meaning: 'luật sư (v → ü)' },
  { input: 'nihao', hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'xin chào' },
  { input: 'xiexie', hanzi: '谢谢', pinyin: 'xièxie', meaning: 'cảm ơn' },
  { input: 'zhongguo', hanzi: '中国', pinyin: 'Zhōngguó', meaning: 'Trung Quốc' },
  { input: 'hanyu', hanzi: '汉语', pinyin: 'Hànyǔ', meaning: 'tiếng Hán' },
  { input: 'xuexi', hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập' },
  { input: 'woai', hanzi: '我爱', pinyin: 'wǒ ài', meaning: 'tôi yêu' },
  { input: 'pengyou', hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè' },
  { input: 'laoshi', hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên' },
  { input: 'xuesheng', hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh' },
  { input: 'beijing', hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh' },
  { input: 'shanghai', hanzi: '上海', pinyin: 'Shànghǎi', meaning: 'Thượng Hải' },
  { input: 'zaijian', hanzi: '再见', pinyin: 'zàijiàn', meaning: 'tạm biệt' },
  { input: 'duibuqi', hanzi: '对不起', pinyin: 'duìbuqǐ', meaning: 'xin lỗi' },
  { input: 'kaixin', hanzi: '开心', pinyin: 'kāixīn', meaning: 'vui vẻ' },
];

const SANDBOX_PRESETS = [
  { key: 'nv', label: 'nv → 女' },
  { key: 'lv', label: 'lv → 绿' },
  { key: 'lvyou', label: 'lvyou → 旅游' },
  { key: 'nihao', label: 'nihao → 你好' },
  { key: 'zhongguo', label: 'zhongguo → 中国' },
] as const;

const OS_ICONS: Record<ImeOsId, typeof Laptop> = {
  windows: Laptop,
  macos: Laptop,
  ios: Smartphone,
  android: Smartphone,
};

function CopyChip({
  value,
  subLabel,
}: {
  value: string;
  subLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-white border border-slate-200 px-2.5 py-1.5 shadow-2xs max-w-full">
      <code className="font-mono text-xs font-semibold text-emerald-900 break-all">
        {value}
      </code>
      {subLabel && (
        <span className="text-[11px] text-slate-500 font-medium">
          ({subLabel})
        </span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Sao chép ${value}`}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
          copied
            ? 'bg-emerald-800 text-white'
            : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80'
        }`}
      >
        {copied ? (
          <>
            <Check className="w-3 h-3" aria-hidden="true" />
            <span>Đã chép</span>
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" aria-hidden="true" />
            <span>Sao chép</span>
          </>
        )}
      </button>
    </div>
  );
}

function OsGuideCard({
  guide,
  compact = false,
}: {
  guide: ImePlatformGuide;
  compact?: boolean;
}) {
  const Icon = OS_ICONS[guide.id];

  return (
    <div
      className={`rounded-xl border border-slate-200/90 bg-slate-50/70 ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      } space-y-4`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-emerald-800 inline-flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 leading-tight">
              {guide.label}{' '}
              <span className="font-medium text-slate-500 text-xs">
                · {guide.subtitle}
              </span>
            </h3>
            <p className="text-[11px] text-emerald-800 font-medium">
              {guide.recommendedIme}
            </p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-mono font-semibold text-slate-600 tabular-nums">
          3 bước tuần tự
        </span>
      </div>

      <ol className="space-y-4">
        {guide.steps.map((step) => (
          <li key={step.num} className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-emerald-800 text-white font-mono text-xs font-bold tabular-nums inline-flex items-center justify-center shrink-0 mt-0.5">
              {step.num}
            </span>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="font-bold text-xs sm:text-sm text-slate-900">
                {step.title}
              </div>

              {/* Menu-Path Chips */}
              {step.menuPath && step.menuPath.length > 0 && (
                <div className="flex flex-wrap items-center gap-1">
                  {step.menuPath.map((crumb, idx) => (
                    <Fragment key={`${step.num}-${crumb}-${idx}`}>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-semibold text-slate-800 shadow-2xs">
                        {crumb}
                      </span>
                      {idx < step.menuPath!.length - 1 && (
                        <ChevronRight
                          className="w-3.5 h-3.5 text-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </Fragment>
                  ))}
                </div>
              )}

              {/* Copyable Language / Query Chip */}
              {step.copyText && (
                <CopyChip
                  value={step.copyText}
                  subLabel={step.copySubLabel}
                />
              )}

              {/* Styled <kbd> Keyboard Shortcut Chips */}
              {step.shortcuts && step.shortcuts.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {step.shortcuts.map((combo, cIdx) => (
                    <span
                      key={`${step.num}-combo-${cIdx}`}
                      className="inline-flex items-center gap-1"
                    >
                      {combo.map((keyLabel, kIdx) => (
                        <Fragment key={`${keyLabel}-${kIdx}`}>
                          <kbd className="px-2 py-0.5 rounded-md bg-white border border-slate-300 border-b-2 text-[11px] font-mono font-bold text-slate-800 shadow-2xs">
                            {keyLabel}
                          </kbd>
                          {kIdx < combo.length - 1 && (
                            <span className="text-[11px] text-slate-400 font-bold">
                              +
                            </span>
                          )}
                        </Fragment>
                      ))}
                      {cIdx < step.shortcuts!.length - 1 && (
                        <span className="text-[11px] text-slate-400 ml-1">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ToolsAndMediaTab() {
  const [selectedOs, setSelectedOs] = useState<ImeOsId>('windows');
  const [showAllOs, setShowAllOs] = useState(false);

  // Interactive Pinyin v -> ü typing sandbox state
  const [sandboxRaw, setSandboxRaw] = useState('nv');
  const [sandboxOutput, setSandboxOutput] = useState('');

  const activeGuide =
    IME_PLATFORM_GUIDES.find((g) => g.id === selectedOs) ??
    IME_PLATFORM_GUIDES[0];

  const normalizedQuery = sandboxRaw.trim().toLowerCase().replace(/\s+/g, '');
  const visualUmlautPreview = normalizedQuery.replace(/v/g, 'ü');

  const candidates = useMemo(() => {
    if (!normalizedQuery) return PINYIN_SANDBOX_DICT.slice(0, 5);
    const exactOrPrefix = PINYIN_SANDBOX_DICT.filter(
      (item) =>
        item.input.startsWith(normalizedQuery) ||
        normalizedQuery.startsWith(item.input)
    );
    return exactOrPrefix.slice(0, 5);
  }, [normalizedQuery]);

  const commitCandidate = (candidate: PinyinCandidate) => {
    setSandboxOutput((prev) => `${prev}${candidate.hanzi}`);
    setSandboxRaw('');
  };

  const handleSandboxKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (candidates.length === 0) return;
    if (e.key === 'Enter' || e.key === ' ') {
      if (normalizedQuery) {
        e.preventDefault();
        commitCandidate(candidates[0]);
      }
      return;
    }
    const digit = Number(e.key);
    if (digit >= 1 && digit <= candidates.length && normalizedQuery) {
      e.preventDefault();
      commitCandidate(candidates[digit - 1]);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. IME Install Steps (4 Dedicated OS Tabs + Menu-Path Chips + <kbd> + Copy + Sandbox) */}
      <section
        id="ime-setup"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Thao tác thiết yếu · 4 hệ điều hành độc lập
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-start gap-2">
              <Keyboard
                className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5 sm:mt-1"
                aria-hidden="true"
              />
              <span>
                Hướng dẫn cài bộ gõ tiếng Trung (Pinyin) trên máy tính &amp; điện
                thoại
              </span>
            </h2>
          </div>

          <button
            type="button"
            aria-pressed={showAllOs}
            onClick={() => setShowAllOs((prev) => !prev)}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap self-start sm:self-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
              showAllOs
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showAllOs ? 'Thu gọn 1 nền tảng' : 'Xem tất cả (4 OS)'}</span>
          </button>
        </div>

        {/* 4 OS Tabs Strip */}
        {!showAllOs && (
          <div
            role="tablist"
            aria-label="Chọn hệ điều hành cài bộ gõ tiếng Trung"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-xl bg-slate-100/90 sm:grid sm:grid-cols-4"
          >
            {IME_PLATFORM_GUIDES.map((os) => {
              const Icon = OS_ICONS[os.id];
              const active = selectedOs === os.id;
              return (
                <button
                  key={os.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedOs(os.id)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    active
                      ? 'bg-white text-emerald-900 shadow-xs ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{os.label}</span>
                  <span className="hidden lg:inline text-[10px] font-normal text-slate-400">
                    ({os.subtitle.split('/')[0].trim()})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Single OS Card OR Symmetric 2x2 Comparison Grid */}
        {showAllOs ? (
          <div className="grid md:grid-cols-2 gap-4">
            {IME_PLATFORM_GUIDES.map((guide) => (
              <OsGuideCard key={guide.id} guide={guide} compact />
            ))}
          </div>
        ) : (
          <OsGuideCard guide={activeGuide} />
        )}

        {/* Interactive Pinyin Typing Sandbox (Test v -> ü right on page!) */}
        <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles
                className="w-4 h-4 text-emerald-800 shrink-0"
                aria-hidden="true"
              />
              <h3 className="text-sm font-bold text-emerald-950">
                Ô gõ thử mẹo Pinyin &amp; quy tắc{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-emerald-300 font-mono text-xs text-emerald-900">
                  v
                </kbd>{' '}
                →{' '}
                <span className="font-mono font-bold text-amber-700">ü</span>{' '}
                ngay tại chỗ
              </h3>
            </div>
            <span className="text-[11px] text-emerald-800 font-medium">
              Gõ không cần dấu thanh · Nhấn{' '}
              <kbd className="px-1 py-0.5 rounded bg-white border border-emerald-200 font-mono text-[10px]">
                Space
              </kbd>{' '}
              hoặc{' '}
              <kbd className="px-1 py-0.5 rounded bg-white border border-emerald-200 font-mono text-[10px]">
                1–5
              </kbd>{' '}
              để chọn chữ
            </span>
          </div>

          {/* Quick sample preset chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-600 mr-0.5">
              Thử nhanh:
            </span>
            {SANDBOX_PRESETS.map((preset) => (
              <button
                key={preset.key}
                type="button"
                onClick={() => setSandboxRaw(preset.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  normalizedQuery === preset.key
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white text-slate-700 border-emerald-200 hover:border-emerald-500'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {/* Input side */}
            <div className="space-y-2">
              <label htmlFor="pinyin-sandbox-input" className="sr-only">
                Nhập Pinyin không dấu để thử gợi ý chữ Hán
              </label>
              <div className="relative">
                <input
                  id="pinyin-sandbox-input"
                  type="text"
                  value={sandboxRaw}
                  onChange={(e) => setSandboxRaw(e.target.value)}
                  onKeyDown={handleSandboxKeyDown}
                  placeholder="Gõ thử: nv, lv, nihao, zhongguo..."
                  className="w-full min-h-[42px] px-3.5 py-2 pr-20 rounded-lg bg-white border border-emerald-300 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
                />
                {normalizedQuery.includes('v') && (
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-mono text-[11px] font-bold">
                    → {visualUmlautPreview}
                  </span>
                )}
              </div>

              {/* Candidate bar simulating Chinese IME */}
              <div className="flex flex-wrap items-center gap-1.5 min-h-[34px]">
                {candidates.length > 0 ? (
                  candidates.map((cand, idx) => (
                    <button
                      key={`${cand.input}-${cand.hanzi}`}
                      type="button"
                      onClick={() => commitCandidate(cand)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-800 hover:text-white border border-slate-200 hover:border-emerald-800 text-xs transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <span className="font-mono text-[10px] font-bold text-slate-400 group-hover:text-emerald-200">
                        {idx + 1}.
                      </span>
                      <span
                        lang="zh-Hans"
                        className="chinese-text text-sm font-bold text-slate-900 group-hover:text-white"
                      >
                        {cand.hanzi}
                      </span>
                      <span className="text-[11px] text-amber-700 group-hover:text-amber-200">
                        {cand.pinyin}
                      </span>
                    </button>
                  ))
                ) : (
                  <span className="text-xs text-slate-500">
                    Chưa có từ mẫu khớp &ldquo;{sandboxRaw}&rdquo; — thử gõ{' '}
                    <code className="font-mono font-semibold text-emerald-800">
                      nv
                    </code>
                    ,{' '}
                    <code className="font-mono font-semibold text-emerald-800">
                      lv
                    </code>{' '}
                    hoặc{' '}
                    <code className="font-mono font-semibold text-emerald-800">
                      nihao
                    </code>
                    .
                  </span>
                )}
              </div>
            </div>

            {/* Output preview box */}
            <div className="rounded-lg bg-white border border-emerald-200/80 p-3 flex flex-col justify-between gap-2 min-h-[84px]">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="font-semibold">Kết quả chữ Hán đã gõ:</span>
                {sandboxOutput && (
                  <button
                    type="button"
                    onClick={() => setSandboxOutput('')}
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Xóa</span>
                  </button>
                )}
              </div>
              <div
                lang="zh-Hans"
                className="chinese-text text-xl font-bold text-slate-900 min-h-[28px] tracking-wide"
              >
                {sandboxOutput || (
                  <span className="text-xs font-sans font-normal text-slate-400">
                    Bấm 1 chữ gợi ý bên trái hoặc nhấn Space để chèn vào đây…
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dictionary & App Tools */}
      <section id="dictionaries-apps" className="scroll-mt-20 grid md:grid-cols-2 gap-5">
        {TOOL_GUIDES.map((group) => (
          <div
            key={group.category}
            className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-4"
          >
            <h2 className="text-base sm:text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              {group.category}
            </h2>
            <div className="space-y-3">
              {group.items.map((tool) => (
                <div
                  key={tool.name}
                  className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900">
                      {tool.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200/70 text-[11px] font-semibold text-amber-800 whitespace-nowrap">
                      {tool.platform}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* 3. Podcasts & Movies */}
      <section
        id="podcasts-movies"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Tắm ngôn ngữ tự nhiên
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
            Nguồn Podcast &amp; Phim luyện nghe tiếng Trung thụ động
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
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
                  className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900">
                      {pod.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-800">
                      {pod.level}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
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
                  className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2"
                >
                  <div className="font-bold text-sm text-slate-900">
                    {m.type}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-600">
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
      </section>

      {/* 4. 4-Step Shadowing Method */}
      <section
        id="shadowing-method"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Phương pháp tự luyện nói phản xạ
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <Mic className="w-5 h-5 text-emerald-800 shrink-0" aria-hidden="true" />
            <span>4 bước luyện nghe nói bằng kỹ thuật Shadowing (Nói đuổi)</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SHADOWING_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2"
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
      </section>
    </div>
  );
}
