import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  Volume2,
} from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import { TabList, type TabOption } from '../../components/ui/TabList';
import {
  KANGXI_RADICALS_214,
  type KangxiRadical,
} from '../../data/radicals214Data';
import { RADICALS_DATA } from '../../data/radicalsFeaturedData';
import type {
  RadicalItem,
  RadicalSemanticGroup,
  RadicalStrokeGroup,
  RadicalViewMode,
} from '../../types/learning';

interface RadicalsSectionProps {
  viewMode: RadicalViewMode;
  onChangeViewMode: (mode: RadicalViewMode) => void;
  onSelectRadical: (radical: RadicalItem) => void;
  onSpeak: (text: string) => void;
}

const VIEW_MODE_TABS: readonly TabOption<RadicalViewMode>[] = [
  { id: 'strokes', label: 'Bộ Thủ theo số nét' },
  { id: 'meaning', label: 'Bộ Thủ theo nhóm ý nghĩa' },
];

const STROKE_NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
] as const;

const SEMANTIC_GROUPS: RadicalSemanticGroup[] = [
  'Con người & Cơ thể',
  'Thiên nhiên & Thời gian',
  'Động vật & Thực vật',
  'Nhà cửa & Vật dụng',
  'Hành động & Giao tiếp',
  'Ký hiệu nét & Khái niệm',
];

const DECOMPOSITION_EXAMPLES = [
  {
    hanzi: '人',
    pinyin: 'rén',
    title: 'Nhân — Chữ đơn thể',
    breakdown: 'Tự thân là 1 bộ thủ (STT #9)',
    note: 'Mô phỏng dáng người đang bước đi, là một trong những bộ thủ cơ bản nhất.',
  },
  {
    hanzi: '要',
    pinyin: 'yào',
    title: 'Yếu — Muốn, cần',
    breakdown: '女 (Nữ · #38) + 覀 (Á · #146)',
    note: 'Ghép từ hai bộ thủ: bộ Á ở trên và bộ Nữ ở dưới tạo thành chữ hợp thể.',
  },
  {
    hanzi: '坐',
    pinyin: 'zuò',
    title: 'Tọa — Ngồi',
    breakdown: '人 (Nhân) + 人 (Nhân) + 土 (Thổ · #32)',
    note: 'Hình tượng hai người cùng ngồi trên nền đất, giúp nhớ mặt chữ và nghĩa ngay lập tức.',
  },
];

const POEM_STANZAS = [
  {
    title: 'Thiên nhiên & Ngũ hành',
    lines: [
      'Mộc – cây, Thủy – nước, Kim – vàng',
      'Hỏa – lửa, Thổ – đất, Nguyệt – trăng, Nhật – trời',
      'Xuyên – sông, Sơn – núi, Phụ – đồi',
      'Vũ – mưa, Phong – gió, Hắc – đen, Bạch – ngần',
    ],
  },
  {
    title: 'Con người & Cơ thể',
    lines: [
      'Tử – con, Phụ – bố, Nhân – người, Sĩ – quan',
      'Khẩu – mồm, Nhĩ – tai, Mục – mắt, Thiệt – lưỡi',
      'Thủ – tay, Túc – chân, Tâm – tim, Huyết – máu',
      'Cốt – xương, Nhục – thịt, Đầu – đầu, Diện – khuôn',
    ],
  },
  {
    title: 'Đời sống & Vạn vật',
    lines: [
      'Khuyển – chó, Ngưu – trâu, Dương – dê, Mã – ngựa',
      'Ngư – cá, Điểu – chim, Trùng – sâu, Long – rồng',
      'Thực – ăn, Y – áo, Xa – xe, Môn – cửa',
      'Mễ – gạo, Hòa – lúa, Thảo – cỏ, Trúc – tre',
    ],
  },
];

const RADICAL_VARIANTS = [
  { base: '人', variant: '亻', name: 'Nhân đứng', note: 'Đứng bên trái' },
  { base: '水', variant: '氵', name: 'Chấm thủy', note: 'Đứng bên trái' },
  { base: '心', variant: '忄', name: 'Tâm đứng', note: 'Đứng bên trái' },
  { base: '手', variant: '扌', name: 'Tài gảy', note: 'Đứng bên trái' },
  { base: '言', variant: '讠', name: 'Ngôn giản thể', note: 'Đứng bên trái' },
  { base: '金', variant: '钅', name: 'Kim giản thể', note: 'Đứng bên trái' },
  { base: '火', variant: '灬', name: 'Chấm hỏa', note: 'Nằm phía dưới' },
  { base: '刀', variant: '刂', name: 'Đao đứng', note: 'Đứng bên phải' },
  { base: '犬', variant: '犭', name: 'Khuyển đứng', note: 'Đứng bên trái' },
  { base: '食', variant: '饣', name: 'Thực giản thể', note: 'Đứng bên trái' },
  { base: '衣', variant: '衤', name: 'Y đứng', note: 'Đứng bên trái' },
  { base: '示', variant: '礻', name: 'Thị đứng', note: 'Đứng bên trái' },
  { base: '艸', variant: '艹', name: 'Thảo đầu', note: 'Nằm phía trên' },
  { base: '辵', variant: '辶', name: 'Quai xước', note: 'Ôm góc trái–dưới' },
  { base: '阜', variant: '阝', name: 'Phụ / Ấp', note: 'Trái (Phụ) · Phải (Ấp)' },
];

function extractVariantsDisplay(rawChar: string, baseChar: string): string {
  const match = rawChar.match(/\(([^)]+)\)/);
  if (match && match[1]) {
    const parts = match[1]
      .split(/[,、]/)
      .map((s) => s.trim())
      .filter(Boolean);
    return [baseChar, ...parts].join(' · ');
  }
  if (rawChar.includes('、')) {
    return rawChar
      .split('、')
      .map((s) => s.trim())
      .join(' · ');
  }
  return baseChar;
}

function toStrokeGroup(strokes: number): Exclude<RadicalStrokeGroup, 'ALL'> {
  if (strokes === 1) return '1';
  if (strokes === 2) return '2';
  if (strokes === 3) return '3';
  if (strokes === 4) return '4';
  return '5+';
}

function toRadicalItem(k: KangxiRadical): RadicalItem {
  const matched = RADICALS_DATA.find(
    (d) =>
      d.char === k.baseChar ||
      k.char.includes(d.char) ||
      d.variants.split('·').some((v) => v.trim() === k.baseChar)
  );

  const variants = extractVariantsDisplay(k.char, k.baseChar);

  return {
    stt: k.stt,
    char: k.baseChar,
    baseChar: k.baseChar,
    name: `Bộ ${k.name}`,
    pinyin: k.pinyin,
    strokes: k.strokes,
    strokeGroup: toStrokeGroup(k.strokes),
    semanticGroup: k.semanticGroup,
    meaning: k.meaning,
    variants,
    tip:
      matched?.tip ??
      `Bộ ${k.name} (STT #${k.stt}, ${k.strokes} nét, thuộc nhóm ${k.semanticGroup}) biểu thị nghĩa gốc "${k.meaning}". Khi bắt gặp bộ thủ này trong chữ hợp thể, hãy liên hệ trường nghĩa "${k.meaning.toLowerCase()}" để suy đoán ý nghĩa và ghi nhớ mặt chữ nhanh hơn.`,
    examples: matched?.examples ?? [],
  };
}

const COMMON_RADICALS_COUNT = KANGXI_RADICALS_214.filter(
  (r) => r.isCommon
).length;

export function RadicalsSection({
  viewMode,
  onChangeViewMode,
  onSelectRadical,
  onSpeak,
}: RadicalsSectionProps) {
  const [strokeFilter, setStrokeFilter] = useState<number | 'ALL'>('ALL');
  const [scope, setScope] = useState<'all' | 'common'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredQuery = useDeferredValue(searchQuery);
  const [showFoundation, setShowFoundation] = useState(true);

  const filteredRadicals = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return KANGXI_RADICALS_214.filter((r) => {
      const matchScope = scope === 'all' || r.isCommon;
      const matchStroke =
        viewMode === 'meaning' ||
        strokeFilter === 'ALL' ||
        r.strokes === strokeFilter;
      const matchQuery =
        !q ||
        String(r.stt) === q ||
        `#${r.stt}` === q ||
        r.char.toLowerCase().includes(q) ||
        r.baseChar.includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.pinyin.toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q);
      return matchScope && matchStroke && matchQuery;
    });
  }, [scope, strokeFilter, deferredQuery, viewMode]);

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header & View Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-800">
            Nền tảng chiết tự chữ Hán Khang Hy
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            214 Bộ thủ tiếng Trung — Ý nghĩa, Phiên âm &amp; Cách nhớ
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Tra cứu trọn bộ 214 bộ thủ chuẩn Khang Hy từ 1 đến 17 nét, lọc nhanh{' '}
            {COMMON_RADICALS_COUNT} bộ thủ thông dụng nhất và bấm vào từng thẻ
            để nghe phát âm cùng mẹo chiết tự.
          </p>
        </div>

        <TabList
          tabs={VIEW_MODE_TABS}
          activeId={viewMode}
          onChange={onChangeViewMode}
          ariaLabel="Cách phân loại Bộ thủ"
          idPrefix="radicals"
          className="shrink-0"
        />
      </div>

      {/* Standardized Foundation Knowledge */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowFoundation((prev) => !prev)}
          aria-expanded={showFoundation}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <div className="flex items-center gap-3">
            <BookOpen
              className="w-5 h-5 text-emerald-800 shrink-0"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Tổng quan về Bộ thủ tiếng Trung &amp; Nguyên tắc chiết tự
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Khái niệm{' '}
                <span lang="zh-Hans" className="chinese-text">
                  部首
                </span>
                , lịch sử từ 540 đến 214 bộ Khang Hy và 2 chức năng cốt lõi khi
                học chữ Hán
              </p>
            </div>
          </div>
          {showFoundation ? (
            <ChevronUp
              className="w-5 h-5 text-slate-400 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <ChevronDown
              className="w-5 h-5 text-slate-400 shrink-0"
              aria-hidden="true"
            />
          )}
        </button>

        {showFoundation && (
          <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900">
                  1. Bộ thủ là gì &amp; Lịch sử hình thành
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong>Bộ thủ</strong> (
                  <span
                    lang="zh-Hans"
                    className="chinese-text font-semibold text-slate-900"
                  >
                    部首
                  </span>{' '}
                  <span className="pinyin-text text-amber-700 font-medium">
                    bùshǒu
                  </span>
                  ) là những thành phần cơ bản cấu tạo nên chữ Hán. Năm 121 SCN,
                  học giả Hứa Thận lập hệ thống 540 bộ trong{' '}
                  <em>Thuyết văn giải tự</em>. Đến năm 1716, bộ{' '}
                  <em>Khang Hy tự điển</em> tinh giản và chuẩn hóa thành{' '}
                  <strong>214 bộ thủ Khang Hy</strong> sử dụng rộng rãi đến
                  ngày nay.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Một bộ thủ có thể tự đứng độc lập thành chữ đơn thể (như{' '}
                  <span lang="zh-Hans" className="chinese-text font-semibold">
                    人
                  </span>
                  ,{' '}
                  <span lang="zh-Hans" className="chinese-text font-semibold">
                    水
                  </span>
                  ,{' '}
                  <span lang="zh-Hans" className="chinese-text font-semibold">
                    木
                  </span>
                  ) hoặc kết hợp cùng các bộ khác để tạo thành chữ hợp thể.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900">
                  2. Hai chức năng cốt lõi của Bộ thủ
                </h3>
                <ul className="text-sm text-slate-700 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-emerald-900">
                      Tra cứu từ điển chữ Hán:
                    </strong>{' '}
                    Xác định bộ thủ chính rồi đếm số nét dư còn lại để tìm đúng
                    chữ, phiên âm và giải nghĩa trong từ điển giấy hoặc tra bộ.
                  </li>
                  <li>
                    <strong className="text-emerald-900">
                      Đoán nghĩa gốc &amp; hệ thống hóa từ vựng:
                    </strong>{' '}
                    Bộ thủ thường mang trường nghĩa biểu ý (ví dụ: bộ{' '}
                    <span lang="zh-Hans" className="chinese-text font-semibold">
                      氵
                    </span>{' '}
                    chỉ nước,{' '}
                    <span lang="zh-Hans" className="chinese-text font-semibold">
                      木
                    </span>{' '}
                    chỉ cây gỗ,{' '}
                    <span lang="zh-Hans" className="chinese-text font-semibold">
                      口
                    </span>{' '}
                    chỉ miệng), giúp người học suy đoán và nhớ lâu theo cụm chủ
                    đề.
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-700">
                Ví dụ cấu tạo chữ Hán từ bộ thủ (bấm để nghe phát âm)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DECOMPOSITION_EXAMPLES.map((ex) => (
                  <button
                    key={ex.hanzi}
                    type="button"
                    onClick={() => onSpeak(ex.hanzi)}
                    className="p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-700 text-left transition-colors group flex items-start gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <div
                      lang="zh-Hans"
                      className="w-14 h-14 rounded-xl bg-emerald-50 group-hover:bg-emerald-800 text-emerald-900 group-hover:text-white chinese-text text-3xl font-bold flex items-center justify-center shrink-0 transition-colors"
                    >
                      {ex.hanzi}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {ex.title}
                        </span>
                        <Volume2
                          className="w-4 h-4 text-slate-400 group-hover:text-emerald-800 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="pinyin-text text-xs font-semibold text-amber-700 mt-0.5">
                        {ex.pinyin}
                      </div>
                      <div className="text-xs font-medium text-emerald-800 mt-1 chinese-text">
                        {ex.breakdown}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {ex.note}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filters & Search */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={scope === 'all'}
              onClick={() => setScope('all')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                scope === 'all'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Tất cả 214 bộ thủ
            </button>
            <button
              type="button"
              aria-pressed={scope === 'common'}
              onClick={() => setScope('common')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                scope === 'common'
                  ? 'bg-emerald-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {COMMON_RADICALS_COUNT} bộ thủ thông dụng nhất
            </button>
            <span className="text-xs font-mono tabular-nums text-slate-500 ml-1">
              Hiển thị {filteredRadicals.length} / {KANGXI_RADICALS_214.length}{' '}
              bộ
            </span>
          </div>

          <div className="relative w-full lg:w-96">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo STT (85), chữ Hán (水), Hán-Việt (Thủy), Pinyin..."
              aria-label="Tìm kiếm 214 bộ thủ"
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
            />
          </div>
        </div>

        {viewMode === 'strokes' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-pressed={strokeFilter === 'ALL'}
              onClick={() => setStrokeFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                strokeFilter === 'ALL'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Tất cả số nét
            </button>
            {STROKE_NUMBERS.map((n) => {
              const active = strokeFilter === n;
              return (
                <button
                  key={n}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStrokeFilter(n)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono tabular-nums transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {n} nét
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-sm font-medium text-slate-600">
            Phân loại {filteredRadicals.length} bộ thủ theo 6 nhóm ngữ nghĩa cốt
            lõi
          </div>
        )}
      </div>

      {/* Radicals Directory */}
      <div
        role="tabpanel"
        id={`radicals-panel-${viewMode}`}
        aria-labelledby={`radicals-tab-${viewMode}`}
      >
        {filteredRadicals.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm">
            Không tìm thấy bộ thủ phù hợp với từ khóa &quot;{searchQuery}&quot;.
          </div>
        ) : viewMode === 'strokes' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
            {filteredRadicals.map((r) => {
              const variants = extractVariantsDisplay(r.char, r.baseChar);
              const hasVariants = variants !== r.baseChar;
              return (
                <div
                  key={r.stt}
                  className="bg-white rounded-xl p-3.5 border border-slate-200 hover:border-emerald-700 transition-colors group flex flex-col"
                >
                  <div className="w-full flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 mb-1.5">
                    <span>
                      #{r.stt} · {r.strokes} nét
                    </span>
                    <button
                      type="button"
                      aria-label={`Nghe phát âm bộ ${r.name}`}
                      onClick={() => onSpeak(r.baseChar)}
                      className="p-1 rounded-md text-slate-400 hover:text-emerald-800 hover:bg-emerald-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRadical(toRadicalItem(r))}
                    className="flex-1 flex flex-col items-center justify-between text-center w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <div
                      lang="zh-Hans"
                      className="w-14 h-14 rounded-xl bg-slate-50 group-hover:bg-emerald-800 text-slate-900 group-hover:text-white chinese-text text-3xl font-bold flex items-center justify-center mb-2 transition-colors"
                    >
                      {r.baseChar}
                    </div>

                    <div className="w-full">
                      <div className="font-bold text-sm text-slate-900">
                        {r.name}
                      </div>
                      <div className="pinyin-text text-xs font-semibold text-amber-700 mt-0.5">
                        {r.pinyin}
                      </div>
                      {hasVariants && (
                        <div className="text-[11px] text-slate-500 chinese-text mt-0.5">
                          Biến thể:{' '}
                          <span lang="zh-Hans">
                            {variants.replace(`${r.baseChar} · `, '')}
                          </span>
                        </div>
                      )}
                      <div className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                        {r.meaning}
                      </div>
                    </div>

                    <div className="w-full pt-2 mt-2.5 border-t border-slate-100 text-[11px] font-medium flex items-center justify-center gap-1">
                      {r.isCommon ? (
                        <span className="text-emerald-800 font-semibold">
                          Thông dụng
                        </span>
                      ) : (
                        <span className="text-slate-400">Xem chi tiết</span>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-6">
            {SEMANTIC_GROUPS.map((groupName) => {
              const items = filteredRadicals.filter(
                (r) => r.semanticGroup === groupName
              );
              if (items.length === 0) return null;

              return (
                <div
                  key={groupName}
                  className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h2 className="text-lg font-bold text-slate-900">
                      {groupName}
                    </h2>
                    <span className="text-xs font-mono tabular-nums text-slate-500">
                      {items.length} bộ thủ
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
                    {items.map((r) => (
                      <div
                        key={r.stt}
                        className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 hover:border-emerald-700 hover:bg-white transition-colors group flex flex-col"
                      >
                        <div className="w-full flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 mb-1.5">
                          <span>
                            #{r.stt} · {r.strokes} nét
                          </span>
                          <button
                            type="button"
                            aria-label={`Nghe phát âm bộ ${r.name}`}
                            onClick={() => onSpeak(r.baseChar)}
                            className="p-1 rounded-md text-slate-400 hover:text-emerald-800 hover:bg-emerald-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                          >
                            <Volume2
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectRadical(toRadicalItem(r))}
                          className="flex-1 flex flex-col items-center text-center w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                        >
                          <div
                            lang="zh-Hans"
                            className="w-13 h-13 rounded-xl bg-white group-hover:bg-emerald-800 text-slate-900 group-hover:text-white chinese-text text-3xl font-bold flex items-center justify-center mb-2 border border-slate-200 transition-colors"
                          >
                            {r.baseChar}
                          </div>

                          <div className="font-bold text-sm text-slate-900">
                            {r.name}
                          </div>
                          <div className="pinyin-text text-xs font-semibold text-amber-700 mt-0.5">
                            {r.pinyin}
                          </div>
                          <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                            {r.meaning}
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Standardized Memory Methods & Variant Forms */}
      <div className="space-y-6 pt-4 border-t border-slate-200">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Chiến lược học nhanh
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Phương pháp ghi nhớ 214 bộ thủ hiệu quả
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Kết hợp thơ vần điệu theo cặp tương quan và nắm vững dạng biến thể
            khi bộ thủ đứng trong chữ ghép.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {POEM_STANZAS.map((stanza) => (
            <div
              key={stanza.title}
              className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3"
            >
              <h3 className="text-sm font-bold text-emerald-900">
                Thơ vần: {stanza.title}
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                {stanza.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                15 biến thể bộ thủ thường gặp khi ghép chữ
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Khi tham gia cấu tạo chữ hợp thể, nhiều bộ thủ sẽ thu gọn hình
                dáng theo vị trí trái, phải, trên hoặc dưới (bấm vào thẻ để nghe
                âm).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {RADICAL_VARIANTS.map((item) => (
              <button
                key={`${item.base}-${item.variant}`}
                type="button"
                onClick={() => onSpeak(item.base)}
                className="p-3.5 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-700 text-left transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <div className="flex items-center justify-between">
                  <div className="chinese-text text-lg font-bold text-slate-900">
                    <span lang="zh-Hans">{item.base}</span>{' '}
                    <span className="text-slate-400 font-normal">→</span>{' '}
                    <span lang="zh-Hans" className="text-emerald-800">
                      {item.variant}
                    </span>
                  </div>
                  <Volume2
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800"
                    aria-hidden="true"
                  />
                </div>
                <div className="text-xs font-bold text-slate-800 mt-1">
                  {item.name}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {item.note}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default RadicalsSection;
