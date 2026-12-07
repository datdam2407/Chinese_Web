import { TabList, type TabOption } from '../../components/ui/TabList';
import type { GuideSubTab, RouteSelection } from '../../types/learning';
import { CultureTab } from './CultureTab';
import { ReadingAndSongsTab } from './ReadingAndSongsTab';
import { StrokesAndScriptTab } from './StrokesAndScriptTab';
import { ToolsAndMediaTab } from './ToolsAndMediaTab';

interface SelfStudyGuideSectionProps {
  subTab: GuideSubTab;
  onChangeSubTab: (subTab: GuideSubTab) => void;
  onSpeak: (text: string) => void;
  onNavigate: (route: RouteSelection) => void;
}

const SUB_TABS: readonly TabOption<GuideSubTab>[] = [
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
            Tổng hợp quy tắc viết chữ Hán, phân biệt Giản thể – Phồn thể, cài bộ
            gõ &amp; từ điển, luyện đọc song ngữ – bài hát và văn hóa ứng xử
            Trung Quốc.
          </p>
        </div>

        <TabList
          tabs={SUB_TABS}
          activeId={subTab}
          onChange={onChangeSubTab}
          ariaLabel="Phân mục Cẩm nang tự học"
          idPrefix="guide"
        />
      </div>

      <div
        role="tabpanel"
        id={`guide-panel-${subTab}`}
        aria-labelledby={`guide-tab-${subTab}`}
      >
        {subTab === 'but-thuan' && (
          <StrokesAndScriptTab onSpeak={onSpeak} onNavigate={onNavigate} />
        )}
        {subTab === 'cong-cu' && <ToolsAndMediaTab />}
        {subTab === 'doc-bai-hat' && <ReadingAndSongsTab onSpeak={onSpeak} />}
        {subTab === 'van-hoa' && <CultureTab onSpeak={onSpeak} />}
      </div>
    </section>
  );
}

export default SelfStudyGuideSection;
