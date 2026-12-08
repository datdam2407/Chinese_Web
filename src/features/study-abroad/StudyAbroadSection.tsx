import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Check,
  Copy,
  GraduationCap,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import {
  ExplorePageHeader,
  type ExploreTabItem,
} from '../../components/ui/ExplorePageHeader';
import { RouteLink } from '../../components/ui/RouteLink';
import { CHINA_ESSENTIAL_APPS, SCHOLARSHIPS } from '../../data/guidesData';
import type { RouteSelection, StudySubTab } from '../../types/learning';

interface StudyAbroadSectionProps {
  subTab: StudySubTab;
  onChangeSubTab: (subTab: StudySubTab) => void;
  onNavigate: (route: RouteSelection) => void;
}

const SUB_TABS: readonly ExploreTabItem<StudySubTab>[] = [
  { id: 'du-hoc-trung-quoc', label: 'Học bổng & Du học Trung Quốc', icon: Award },
  { id: 'du-hoc-tieng', label: 'Hệ Du học Tiếng (1 kỳ – 1 năm)', icon: BookOpenCheck },
];

const CONTEXT_BADGES: Record<StudySubTab, string> = {
  'du-hoc-trung-quoc': 'Học bổng CSC · CIS · Tỉnh · Đọc 4 phút',
  'du-hoc-tieng': 'Dự trù chi phí & Điều kiện · Đọc 3 phút',
};

const PAGE_LABELS: Record<StudySubTab, string> = {
  'du-hoc-trung-quoc': 'Du học Trung Quốc',
  'du-hoc-tieng': 'Du học Tiếng',
};

export function StudyAbroadSection({
  subTab,
  onChangeSubTab,
  onNavigate,
}: StudyAbroadSectionProps) {
  const [copiedApp, setCopiedApp] = useState<string | null>(null);

  const handleCopyAppName = async (cnName: string) => {
    try {
      await navigator.clipboard.writeText(cnName);
      setCopiedApp(cnName);
      window.setTimeout(() => setCopiedApp(null), 1600);
    } catch {
      setCopiedApp(null);
    }
  };

  return (
    <section className="py-4 md:py-5 max-w-7xl mx-auto px-4 sm:px-6 xl:px-0 space-y-6">
      <ExplorePageHeader
        categoryLabel="Du học Trung Quốc"
        pageLabel={PAGE_LABELS[subTab]}
        contextBadge={CONTEXT_BADGES[subTab]}
        title="Thông tin Học bổng & Du học Tiếng Trung Quốc"
        description="Tổng hợp các chương trình học bổng phổ biến (CSC, CIS, học bổng tỉnh), thông tin hệ Du học tiếng 1 kỳ – 1 năm và ứng dụng thiết yếu tại Trung Quốc."
        onNavigate={onNavigate}
        tabs={SUB_TABS}
        activeTabId={subTab}
        onChangeTab={onChangeSubTab}
        tabListAriaLabel="Phân mục Du Học Trung Quốc"
        tabIdPrefix="study"
      />

      <div
        role="tabpanel"
        id={`study-panel-${subTab}`}
        aria-labelledby={`study-tab-${subTab}`}
      >
        {subTab === 'du-hoc-trung-quoc' ? (
          <div className="space-y-6">
            <section
              id="scholarships"
              className="scroll-mt-20 grid md:grid-cols-3 gap-5"
            >
              {SCHOLARSHIPS.map((item) => (
                <article
                  key={item.name}
                  className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200/70 text-[11px] font-semibold text-amber-800">
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.sponsor}</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {item.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">Quyền lợi: </strong>
                      {item.coverage}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    <strong className="text-emerald-800">Điều kiện: </strong>
                    {item.requirement}
                  </div>
                </article>
              ))}
            </section>

            <section
              id="hsk-requirement"
              className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Chuẩn bị chứng chỉ tiếng Trung</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Yêu cầu tối thiểu: HSK 4 (180+ điểm) cho hệ Đại học
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                  Phần lớn hồ sơ học bổng mở cổng từ tháng 11 đến tháng 4 năm
                  sau. Bạn có thể luyện đề thi thử HSK 4 và HSK 5 ngay trên
                  website để kiểm tra năng lực hiện tại.
                </p>
              </div>
              <RouteLink
                route={{ tab: 'de-thi-hsk', examLevel: 'HSK 4' }}
                onNavigate={onNavigate}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span>Luyện đề HSK 4 ngay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </RouteLink>
            </section>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5">
            <article
              id="language-program"
              className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-4"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-800">
                <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hệ ngắn hạn · 1 học kỳ (5 tháng) hoặc 1 năm (10 tháng)</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Chương trình Du học Tiếng là gì?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Đây là khóa học tập trung 100% vào 4 kỹ năng Nghe – Nói – Đọc –
                Viết tiếng Trung tại các trường đại học Trung Quốc. Phù hợp với
                người muốn tăng tốc khả năng giao tiếp bản xứ hoặc làm bước đệm
                trước khi học lên chuyên ngành.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-3 border-t border-slate-100">
                <li>
                  • Không bắt buộc HSK cao đối với diện tự túc (có thể bắt đầu
                  từ sơ cấp).
                </li>
                <li>
                  • Diện học bổng CIS 1 năm tiếng thường yêu cầu tối thiểu HSK 3
                  (210–270 điểm).
                </li>
                <li>
                  • Thời khóa biểu thường học buổi sáng (20 tiết/tuần), chiều tự
                  học hoặc tham gia CLB.
                </li>
              </ul>
            </article>

            <article
              id="study-budget"
              className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-4"
            >
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Dự trù chi phí Du học Tiếng tự túc (1 năm)
              </h2>
              <div className="divide-y divide-slate-100 text-sm">
                {[
                  {
                    label: 'Học phí 1 năm (2 học kỳ)',
                    value: '14.000 – 22.000 RMB',
                  },
                  {
                    label: 'Ký túc xá sinh viên quốc tế',
                    value: '6.000 – 12.000 RMB',
                  },
                  {
                    label: 'Sinh hoạt phí ăn uống tại căng tin',
                    value: '1.200 – 2.000 RMB/tháng',
                  },
                  {
                    label: 'Bảo hiểm & khám sức khỏe gia hạn Visa',
                    value: '1.200 – 1.500 RMB',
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
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <RouteLink
                  route={{ tab: 'de-thi-hsk', examLevel: 'HSK 3' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                >
                  <span>
                    Ôn luyện đề HSK 3 chuẩn bị săn học bổng 1 năm tiếng
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </RouteLink>
              </div>
            </article>
          </div>
        )}
      </div>

      {/* Essential Apps for Living & Studying in China (with 1-click Copy Chinese app name) */}
      <section
        id="essential-apps"
        className="scroll-mt-20 bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] space-y-5"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-amber-700">
              Chuẩn bị trước khi sang Trung Quốc
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
              <Smartphone
                className="w-5 h-5 text-emerald-800 shrink-0"
                aria-hidden="true"
              />
              <span>
                8 ứng dụng thiết yếu dành cho du học sinh &amp; khách du lịch
              </span>
            </h2>
          </div>
          <span className="text-[11px] text-slate-500">
            Bấm tên tiếng Trung để sao chép tìm trên App Store / CH Play
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CHINA_ESSENTIAL_APPS.map((app) => {
            const isCopied = copiedApp === app.cnName;
            return (
              <div
                key={app.name}
                className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <h3 className="font-bold text-sm text-slate-900">
                      {app.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleCopyAppName(app.cnName)}
                      title={`Sao chép tên ứng dụng ${app.cnName}`}
                      aria-label={`Sao chép ${app.cnName}`}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                        isCopied
                          ? 'bg-emerald-800 text-white'
                          : 'bg-white hover:bg-emerald-50 text-emerald-800 border border-slate-200'
                      }`}
                    >
                      <span lang="zh-Hans" className="chinese-text">
                        {isCopied ? 'Đã chép' : app.cnName}
                      </span>
                      {isCopied ? (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-60" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <div className="text-[11px] font-semibold text-amber-700">
                    {app.role}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {app.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}

export default StudyAbroadSection;
