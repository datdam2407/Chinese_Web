import {
  Calendar,
  CheckSquare,
  FileCheck2,
  RotateCcw,
  Square,
  Wallet,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ExplorePageHeader,
  type ExploreTabItem,
} from '../../components/ui/ExplorePageHeader';
import {
  COST_PRESETS,
  TRAVEL_SEASONS,
  VISA_CHECKLIST,
  VISA_STEPS,
} from '../../data/guidesData';
import { isNumberArray, useLocalStorage } from '../../hooks/useLocalStorage';
import type { RouteSelection, TravelSubTab } from '../../types/learning';

interface TravelSectionProps {
  subTab: TravelSubTab;
  onChangeSubTab: (subTab: TravelSubTab) => void;
  onNavigate: (route: RouteSelection) => void;
}

const SUB_TABS: readonly ExploreTabItem<TravelSubTab>[] = [
  { id: 'visa', label: 'Tự nộp Visa du lịch', icon: FileCheck2 },
  { id: 'chi-phi', label: 'Dự trù chi phí tự túc', icon: Wallet },
  { id: 'mua-cao-diem', label: 'Các mùa cao điểm', icon: Calendar },
];

const CONTEXT_BADGES: Record<TravelSubTab, string> = {
  visa: 'Hồ sơ Visa Loại L · Checklist tương tác',
  'chi-phi': 'Công cụ ước tính ngân sách · Theo tuyến điểm',
  'mua-cao-diem': 'Lịch tránh đông · Kinh nghiệm tự túc',
};

const PAGE_LABELS: Record<TravelSubTab, string> = {
  visa: 'Tự nộp Visa du lịch',
  'chi-phi': 'Chi phí du lịch tự túc',
  'mua-cao-diem': 'Các mùa cao điểm',
};

const VISA_CHECKLIST_STORAGE_KEY = 'hanngutuhoc_visa_checklist';

const formatVnd = (value: number): string =>
  `${new Intl.NumberFormat('vi-VN').format(value)} đ`;

export function TravelSection({
  subTab,
  onChangeSubTab,
  onNavigate,
}: TravelSectionProps) {
  const [checkedDocs, setCheckedDocs] = useLocalStorage<number[]>(
    VISA_CHECKLIST_STORAGE_KEY,
    [],
    isNumberArray
  );
  const [presetId, setPresetId] = useState<string>(COST_PRESETS[0].id);
  const [days, setDays] = useState<number>(6);
  const [hotelTier, setHotelTier] = useState<'budget' | 'mid' | 'comfort'>(
    'mid'
  );

  const activePreset =
    COST_PRESETS.find((p) => p.id === presetId) ?? COST_PRESETS[0];

  const costBreakdown = useMemo(() => {
    const hotelMultiplier =
      hotelTier === 'budget' ? 0.7 : hotelTier === 'mid' ? 1 : 1.55;
    const visaFee = 1850000;
    const flight = activePreset.flightRoundTripVnd;
    const nights = Math.max(1, days - 1);
    const hotel = Math.round(
      activePreset.hotelPerNightVnd * hotelMultiplier * nights
    );
    const food = activePreset.foodPerDayVnd * days;
    const transportAndTickets =
      activePreset.transportAndTicketsPerDayVnd * days;
    const total = visaFee + flight + hotel + food + transportAndTickets;

    return { visaFee, flight, hotel, food, transportAndTickets, total, nights };
  }, [activePreset, days, hotelTier]);

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const checklistPct = Math.round(
    (checkedDocs.length / Math.max(1, VISA_CHECKLIST.length)) * 100
  );

  return (
    <section className="py-4 md:py-5 max-w-7xl mx-auto px-4 sm:px-6 xl:px-0 space-y-6">
      <ExplorePageHeader
        categoryLabel="Du lịch Trung Quốc"
        pageLabel={PAGE_LABELS[subTab]}
        contextBadge={CONTEXT_BADGES[subTab]}
        title="Hướng dẫn du lịch Trung Quốc tự túc từ A–Z"
        description="Từ quy trình tự nộp Visa du lịch Loại L, công cụ dự trù chi phí theo từng tuyến điểm đến lịch các mùa cao điểm cần lưu ý."
        onNavigate={onNavigate}
        tabs={SUB_TABS}
        activeTabId={subTab}
        onChangeTab={onChangeSubTab}
        tabListAriaLabel="Phân mục Du Lịch Trung Quốc"
        tabIdPrefix="travel"
      />

      <div
        role="tabpanel"
        id={`travel-panel-${subTab}`}
        aria-labelledby={`travel-tab-${subTab}`}
      >
        {/* Sub-tab 1: Visa */}
        {subTab === 'visa' && (
          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <section
              id="visa-steps"
              className="scroll-mt-20 lg:col-span-7 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
            >
              <div className="flex items-center gap-2.5">
                <FileCheck2
                  className="w-5 h-5 text-emerald-800 shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  4 bước tự nộp Visa du lịch (Loại L)
                </h2>
              </div>

              <ol className="divide-y divide-slate-100 border-t border-b border-slate-100">
                {VISA_STEPS.map((item) => (
                  <li key={item.step} className="py-4 flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-lg bg-emerald-800 text-white font-mono tabular-nums text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                      {item.step.replace('.', '')}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-bold text-sm sm:text-base text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 text-xs sm:text-sm text-slate-700 space-y-1">
                <div className="font-bold text-emerald-950">
                  Chi phí tham khảo khi tự nộp (Visa 1 lần nhập cảnh)
                </div>
                <p>
                  Lệ phí lãnh sự + phí dịch vụ trung tâm CVASC tổng cộng khoảng{' '}
                  <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                    1.700.000 – 1.950.000 đ
                  </span>{' '}
                  (tùy tỷ giá và thời điểm nộp).
                </p>
              </div>
            </section>

            <section
              id="visa-checklist"
              className="scroll-mt-20 lg:col-span-5 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Checklist hồ sơ tự chuẩn bị
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-mono tabular-nums font-semibold text-emerald-800">
                      {checkedDocs.length}/{VISA_CHECKLIST.length}
                    </span>
                    {checkedDocs.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setCheckedDocs([])}
                        title="Đặt lại danh sách"
                        aria-label="Đặt lại checklist hồ sơ"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div
                  role="progressbar"
                  aria-label="Tiến độ chuẩn bị hồ sơ Visa"
                  aria-valuenow={checklistPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-emerald-700 transition-all duration-300"
                    style={{ width: `${checklistPct}%` }}
                  />
                </div>
              </div>

              <div
                role="group"
                aria-label="Danh sách giấy tờ cần chuẩn bị"
                className="space-y-2"
              >
                {VISA_CHECKLIST.map((doc, idx) => {
                  const checked = checkedDocs.includes(idx);
                  return (
                    <button
                      key={doc}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleDoc(idx)}
                      className={`w-full min-h-[44px] text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                        checked
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-slate-50/80 border-slate-200/80 text-slate-700 hover:border-emerald-700'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare
                          className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span className={checked ? 'line-through opacity-80' : ''}>
                        {doc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Sub-tab 2: Chi phi */}
        {subTab === 'chi-phi' && (
          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <section
              id="cost-calculator"
              className="scroll-mt-20 lg:col-span-5 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
            >
              <div className="flex items-center gap-2.5">
                <Wallet
                  className="w-5 h-5 text-emerald-800 shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  Công cụ dự trù chi phí chuyến đi
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="destination-select"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Tuyến điểm tham quan
                  </label>
                  <select
                    id="destination-select"
                    value={presetId}
                    onChange={(e) => setPresetId(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
                  >
                    {COST_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                    <label htmlFor="travel-days-range">Số ngày đi</label>
                    <span className="font-mono tabular-nums text-emerald-800">
                      {days} ngày {costBreakdown.nights} đêm
                    </span>
                  </div>
                  <input
                    id="travel-days-range"
                    type="range"
                    min={3}
                    max={14}
                    value={days}
                    aria-valuetext={`${days} ngày ${costBreakdown.nights} đêm`}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full accent-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Hạng phòng lưu trú
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'budget', label: 'Tiết kiệm' },
                        { id: 'mid', label: '3–4 sao' },
                        { id: 'comfort', label: 'Cao cấp' },
                      ] as const
                    ).map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={hotelTier === tier.id}
                        onClick={() => setHotelTier(tier.id)}
                        className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                          hotelTier === tier.id
                            ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {tier.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                  {activePreset.note}
                </p>
              </div>
            </section>

            <section
              id="cost-breakdown"
              className="scroll-mt-20 lg:col-span-7 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-amber-700">
                    Dự toán tham khảo / 1 người
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                    {activePreset.city}
                  </h2>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-emerald-800 font-mono tabular-nums">
                  {formatVnd(costBreakdown.total)}
                </div>
              </div>

              <div className="divide-y divide-slate-100 text-sm">
                {[
                  {
                    label: 'Vé máy bay khứ hồi ước tính',
                    value: costBreakdown.flight,
                  },
                  {
                    label: 'Lệ phí tự nộp Visa Trung Quốc',
                    value: costBreakdown.visaFee,
                  },
                  {
                    label: `Lưu trú khách sạn (${costBreakdown.nights} đêm)`,
                    value: costBreakdown.hotel,
                  },
                  {
                    label: `Ăn uống (${days} ngày)`,
                    value: costBreakdown.food,
                  },
                  {
                    label: `Di chuyển nội địa, tàu cao tốc & vé tham quan (${days} ngày)`,
                    value: costBreakdown.transportAndTickets,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <span className="text-slate-600 text-xs sm:text-sm">
                      {row.label}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {formatVnd(row.value)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Sub-tab 3: Mua cao diem */}
        {subTab === 'mua-cao-diem' && (
          <section
            id="travel-seasons"
            className="scroll-mt-20 grid md:grid-cols-2 gap-5"
          >
            {TRAVEL_SEASONS.map((s) => (
              <article
                key={s.season}
                className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/70 text-emerald-800 font-semibold text-xs">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{s.months}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200/80 text-[11px] font-semibold text-amber-800">
                    {s.rating}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {s.season}
                </h2>

                <div className="space-y-2 text-xs sm:text-sm leading-relaxed">
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Điểm nổi bật: </strong>
                    {s.highlights}
                  </p>
                  <p className="text-slate-600 pt-2 border-t border-slate-100">
                    <strong className="text-amber-800">Lưu ý cao điểm: </strong>
                    {s.caution}
                  </p>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </section>
  );
}

export default TravelSection;
