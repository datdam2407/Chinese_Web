import { BookOpen, Keyboard, Landmark, PenTool } from 'lucide-react';
import {
  ExplorePageHeader,
  type ExploreTabItem,
} from '../../components/ui/ExplorePageHeader';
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

const SUB_TABS: readonly ExploreTabItem<GuideSubTab>[] = [
  { id: 'but-thuan', label: 'Bút thuận & Chữ Hán', icon: PenTool },
  { id: 'cong-cu', label: 'Công cụ & Phần mềm', icon: Keyboard },
  { id: 'doc-bai-hat', label: 'Đọc hiểu & Bài hát', icon: BookOpen },
  { id: 'van-hoa', label: 'Văn hóa & Đời sống', icon: Landmark },
];

const CONTEXT_BADGES: Record<GuideSubTab, string> = {
  'but-thuan': 'Kiến thức nền tảng từ số 0 · Thực hành tương tác',
  'cong-cu': 'Kiến thức nền tảng từ số 0 · Đọc 3 phút',
  'doc-bai-hat': 'Luyện đọc & nghe HSK 2–4 · Có âm thanh',
  'van-hoa': 'Văn hóa & ứng xử bản địa · Đọc 4 phút',
};

const PAGE_LABELS: Record<GuideSubTab, string> = {
  'but-thuan': 'Bút thuận & Chữ Hán',
  'cong-cu': 'Công cụ & Phần mềm',
  'doc-bai-hat': 'Đọc hiểu & Bài hát',
  'van-hoa': 'Văn hóa & Đời sống',
};

export function SelfStudyGuideSection({
  subTab,
  onChangeSubTab,
  onSpeak,
  onNavigate,
}: SelfStudyGuideSectionProps) {
  return (
    <section className="py-4 md:py-5 max-w-7xl mx-auto px-4 sm:px-6 xl:px-0 space-y-6">
      <ExplorePageHeader
        categoryLabel="Cẩm nang tự học"
        pageLabel={PAGE_LABELS[subTab]}
        contextBadge={CONTEXT_BADGES[subTab]}
        title="Cẩm nang tự học tiếng Trung toàn diện"
        description="Tổng hợp quy tắc viết chữ Hán, phân biệt Giản thể – Phồn thể, cài bộ gõ & từ điển, luyện đọc song ngữ – bài hát và văn hóa ứng xử Trung Quốc."
        onNavigate={onNavigate}
        tabs={SUB_TABS}
        activeTabId={subTab}
        onChangeTab={onChangeSubTab}
        tabListAriaLabel="Phân mục Cẩm nang tự học"
        tabIdPrefix="guide"
      />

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
