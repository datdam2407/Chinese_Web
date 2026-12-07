import {
  ArrowRight,
  Award,
  BookOpenCheck,
  GraduationCap,
  Smartphone,
} from 'lucide-react';
import { RouteLink } from '../../components/ui/RouteLink';
import { TabList, type TabOption } from '../../components/ui/TabList';
import { CHINA_ESSENTIAL_APPS, SCHOLARSHIPS } from '../../data/guidesData';
import type { RouteSelection, StudySubTab } from '../../types/learning';

interface StudyAbroadSectionProps {
  subTab: StudySubTab;
  onChangeSubTab: (subTab: StudySubTab) => void;
  onNavigate: (route: RouteSelection) => void;
}

const SUB_TABS: readonly TabOption<StudySubTab>[] = [
  { id: 'du-hoc-trung-quoc', label: 'Du Học Trung Quốc' },
  { id: 'du-hoc-tieng', label: 'Du Học Tiếng' },
];

export function StudyAbroadSection({
  subTab,
  onChangeSubTab,
  onNavigate,
}: StudyAbroadSectionProps) {
  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-emerald-800">
            Cẩm nang Du Học Trung Quốc
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Thông tin Học bổng &amp; Du học Tiếng Trung Quốc
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tổng hợp các chương trình học bổng phổ biến (CSC, CIS, học bổng
            tỉnh), thông tin hệ Du học tiếng 1 kỳ – 1 năm và ứng dụng thiết yếu
            tại Trung Quốc.
          </p>
        </div>

        <TabList
          tabs={SUB_TABS}
          activeId={subTab}
          onChange={onChangeSubTab}
          ariaLabel="Phân mục Du Học Trung Quốc"
          idPrefix="study"
        />
      </div>

      <div
        role="tabpanel"
        id={`study-panel-${subTab}`}
        aria-labelledby={`study-tab-${subTab}`}
      >
        {subTab === 'du-hoc-trung-quoc' ? (
          <div className="space-y-8">
            <div className="grid md:grid-cols-3 gap-6">
              {SCHOLARSHIPS.map((item) => (
                <article
                  key={item.name}
                  className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>{item.sponsor}</span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 leading-snug">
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
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Chuẩn bị chứng chỉ tiếng Trung</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Yêu cầu tối thiểu: HSK 4 (180+ điểm) cho hệ Đại học
                </h2>
                <p className="text-sm text-slate-600 max-w-2xl">
                  Phần lớn hồ sơ học bổng mở cổng từ tháng 11 đến tháng 4 năm
                  sau. Bạn có thể luyện đề thi thử HSK 4 và HSK 5 ngay trên
                  website để kiểm tra năng lực hiện tại.
                </p>
              </div>
              <RouteLink
                route={{ tab: 'de-thi-hsk', examLevel: 'HSK 4' }}
                onNavigate={onNavigate}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                <span>Luyện đề HSK 4 ngay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </RouteLink>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <article className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  Hệ ngắn hạn · 1 học kỳ (5 tháng) hoặc 1 năm (10 tháng)
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Chương trình Du học Tiếng là gì?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Đây là khóa học tập trung 100% vào 4 kỹ năng Nghe – Nói – Đọc –
                Viết tiếng Trung tại các trường đại học Trung Quốc. Phù hợp với
                người muốn tăng tốc khả năng giao tiếp bản xứ hoặc làm bước đệm
                trước khi học lên chuyên ngành.
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-2 border-t border-slate-100">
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

            <article className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
              <h2 className="text-xl font-bold text-slate-900">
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
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <RouteLink
                  route={{ tab: 'de-thi-hsk', examLevel: 'HSK 3' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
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

      {/* Essential Apps for Living & Studying in China */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Chuẩn bị trước khi sang Trung Quốc
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5 flex items-center gap-2">
            <Smartphone
              className="w-5 h-5 text-emerald-800"
              aria-hidden="true"
            />
            <span>
              8 ứng dụng thiết yếu dành cho du học sinh &amp; khách du lịch
            </span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHINA_ESSENTIAL_APPS.map((app) => (
            <div
              key={app.name}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-bold text-sm text-slate-900">{app.name}</h3>
                <span
                  lang="zh-Hans"
                  className="chinese-text text-xs font-semibold text-emerald-800"
                >
                  {app.cnName}
                </span>
              </div>
              <div className="text-xs font-semibold text-amber-700">
                {app.role}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {app.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StudyAbroadSection;
