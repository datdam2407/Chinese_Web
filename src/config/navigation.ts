import {
  BookMarked,
  BookOpen,
  Compass,
  FileCheck2,
  GitBranch,
  GraduationCap,
  Grid,
  Home,
  Library,
  MessagesSquare,
  Volume2,
} from 'lucide-react';
import { VOCAB_LEVEL_COUNTS } from '../data/vocabStats';
import type {
  DialogueTopicId,
  RouteSelection,
  TabId,
  TextbookId,
} from '../types/learning';
import {
  DIALOGUE_ID_TO_LABEL,
  TEXTBOOK_ID_TO_LABEL,
} from '../utils/routing';

export interface NavLinkItem {
  label: string;
  route: RouteSelection;
}

export interface NavGroup {
  id: string;
  label: string;
  matchTabs: TabId[];
  defaultRoute: RouteSelection;
  items: NavLinkItem[];
}

export interface DirectoryCard {
  title: string;
  pathLabel: string;
  icon: typeof Home;
  ctaLabel: string;
  defaultRoute: RouteSelection;
  links: NavLinkItem[];
}

const TEXTBOOK_LINKS: NavLinkItem[] = (
  Object.entries(TEXTBOOK_ID_TO_LABEL) as [TextbookId, string][]
).map(([id, label]) => ({
  label,
  route: { tab: 'giao-trinh', textbookId: id },
}));

const DIALOGUE_LINKS: NavLinkItem[] = (
  Object.entries(DIALOGUE_ID_TO_LABEL) as [DialogueTopicId, string][]
).map(([id, label]) => ({
  label,
  route: { tab: 'giao-tiep', dialogueId: id },
}));

const EXAM_LEVEL_LINKS: NavLinkItem[] = [
  { label: 'Đề Thi HSK 1 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 1' } },
  { label: 'Đề Thi HSK 2 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 2' } },
  { label: 'Đề Thi HSK 3 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 3' } },
  { label: 'Đề Thi HSK 4 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 4' } },
  { label: 'Đề Thi HSK 5 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 5' } },
  { label: 'Đề Thi HSK 6 và Đáp Án', route: { tab: 'de-thi-hsk', examLevel: 'HSK 6' } },
];

const GUIDE_LINKS: NavLinkItem[] = [
  { label: 'Bút thuận & Chữ Hán (Giản/Phồn)', route: { tab: 'cam-nang', guideTab: 'but-thuan' } },
  { label: 'Công cụ, Bộ gõ & Từ điển', route: { tab: 'cam-nang', guideTab: 'cong-cu' } },
  { label: 'Đọc hiểu song ngữ & Bài hát', route: { tab: 'cam-nang', guideTab: 'doc-bai-hat' } },
  { label: 'Văn hóa & Đời sống Trung Quốc', route: { tab: 'cam-nang', guideTab: 'van-hoa' } },
];

const TRAVEL_LINKS: NavLinkItem[] = [
  { label: 'Tự nộp Visa du lịch Trung Quốc', route: { tab: 'du-lich', travelTab: 'visa' } },
  { label: 'Chi phí du lịch tự túc', route: { tab: 'du-lich', travelTab: 'chi-phi' } },
  { label: 'Các mùa cao điểm', route: { tab: 'du-lich', travelTab: 'mua-cao-diem' } },
];

const STUDY_LINKS: NavLinkItem[] = [
  { label: 'Du Học Trung Quốc', route: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' } },
  { label: 'Du Học Tiếng', route: { tab: 'du-hoc', studyTab: 'du-hoc-tieng' } },
];

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'foundation',
    label: 'Học cơ bản',
    matchTabs: ['trang-chu', 'phat-am', 'bo-thu', 'giao-trinh'],
    defaultRoute: { tab: 'phat-am', pronunciationTab: 'phu-am' },
    items: [
      { label: 'Phát âm: Phụ Âm & Nguyên Âm', route: { tab: 'phat-am', pronunciationTab: 'phu-am' } },
      { label: 'Thanh điệu & Từ đa âm', route: { tab: 'phat-am', pronunciationTab: 'thanh-dieu' } },
      { label: 'Các quy tắc biến điệu', route: { tab: 'phat-am', pronunciationTab: 'bien-dieu' } },
      { label: '214 Bộ thủ theo số nét', route: { tab: 'bo-thu', radicalMode: 'strokes' } },
      { label: '214 Bộ thủ theo nhóm ý nghĩa', route: { tab: 'bo-thu', radicalMode: 'meaning' } },
      { label: 'Bút thuận & Tập viết chữ Hán (米字格)', route: { tab: 'cam-nang', guideTab: 'but-thuan' } },
      ...TEXTBOOK_LINKS.slice(0, 3),
    ],
  },
  {
    id: 'vocab-grammar',
    label: 'Từ vựng & Ngữ pháp',
    matchTabs: ['tu-vung', 'ngu-phap'],
    defaultRoute: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
    items: [
      { label: 'Trọn bộ Từ vựng HSK 3.0 (11.084 từ)', route: { tab: 'tu-vung', vocabLevel: 'ALL' } },
      { label: 'HSK 1 (300 từ) · Sơ cấp', route: { tab: 'tu-vung', vocabLevel: 'HSK 1' } },
      { label: 'HSK 2 (277 từ) · Sơ cấp', route: { tab: 'tu-vung', vocabLevel: 'HSK 2' } },
      { label: 'HSK 3 (507 từ) · Sơ cấp', route: { tab: 'tu-vung', vocabLevel: 'HSK 3' } },
      { label: 'HSK 4–6 (Trung cấp) & HSK 7–9', route: { tab: 'tu-vung', vocabLevel: 'HSK 4' } },
      { label: 'Ngữ pháp sơ – trung – cao cấp', route: { tab: 'ngu-phap', grammarLevel: 'ALL' } },
    ],
  },
  {
    id: 'dialogue',
    label: 'Giao tiếp',
    matchTabs: ['giao-tiep'],
    defaultRoute: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' },
    items: DIALOGUE_LINKS,
  },
  {
    id: 'hsk-exams',
    label: 'Đề thi HSK',
    matchTabs: ['de-thi-hsk'],
    defaultRoute: { tab: 'de-thi-hsk', examLevel: 'ALL' },
    items: [
      { label: 'Tất cả Đề Thi HSK 1–6', route: { tab: 'de-thi-hsk', examLevel: 'ALL' } },
      ...EXAM_LEVEL_LINKS,
    ],
  },
  {
    id: 'explore',
    label: 'Khám phá',
    matchTabs: ['cam-nang', 'du-lich', 'du-hoc', 'gioi-thieu'],
    defaultRoute: { tab: 'cam-nang', guideTab: 'but-thuan' },
    items: [
      ...GUIDE_LINKS,
      ...TRAVEL_LINKS,
      ...STUDY_LINKS,
      { label: 'Giới thiệu nền tảng tự học', route: { tab: 'gioi-thieu' } },
    ],
  },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { label: 'Trang chủ', route: { tab: 'trang-chu' } },
  { label: 'Giới thiệu', route: { tab: 'gioi-thieu' } },
  { label: 'Giáo trình', route: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' } },
  { label: 'Từ vựng', route: { tab: 'tu-vung', vocabLevel: 'ALL' } },
  { label: 'Bộ thủ', route: { tab: 'bo-thu', radicalMode: 'strokes' } },
  { label: 'Ngữ pháp', route: { tab: 'ngu-phap', grammarLevel: 'ALL' } },
  { label: 'Phát âm', route: { tab: 'phat-am', pronunciationTab: 'phu-am' } },
  { label: 'Chủ đề giao tiếp', route: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' } },
  { label: 'Đề thi & Đáp án HSK', route: { tab: 'de-thi-hsk', examLevel: 'ALL' } },
  { label: 'Cẩm nang tự học', route: { tab: 'cam-nang', guideTab: 'but-thuan' } },
  { label: 'Du lịch Trung Quốc', route: { tab: 'du-lich', travelTab: 'visa' } },
  { label: 'Du học Trung Quốc', route: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' } },
];

export const DIRECTORY_CARDS: DirectoryCard[] = [
  {
    title: 'Trang Chủ',
    pathLabel: '/trang-chu/',
    icon: Home,
    ctaLabel: 'Mở mục Trang Chủ',
    defaultRoute: { tab: 'gioi-thieu' },
    links: [{ label: 'Giới thiệu', route: { tab: 'gioi-thieu' } }],
  },
  {
    title: 'Giáo Trình Tiếng Trung',
    pathLabel: '/giao-trinh/',
    icon: BookMarked,
    ctaLabel: 'Mở mục Giáo Trình',
    defaultRoute: { tab: 'giao-trinh', textbookId: 'giao-trinh-han-ngu' },
    links: TEXTBOOK_LINKS,
  },
  {
    title: 'Từ Vựng',
    pathLabel: '/tu-vung/',
    icon: BookOpen,
    ctaLabel: 'Mở mục Từ Vựng',
    defaultRoute: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
    links: [
      {
        label: `HSK 1 (Sơ cấp): ${VOCAB_LEVEL_COUNTS['HSK 1'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 1' },
      },
      {
        label: `HSK 2 (Sơ cấp): ${VOCAB_LEVEL_COUNTS['HSK 2'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 2' },
      },
      {
        label: `HSK 3 (Sơ cấp): ${VOCAB_LEVEL_COUNTS['HSK 3'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 3' },
      },
      {
        label: `HSK 4 (Trung cấp): ${VOCAB_LEVEL_COUNTS['HSK 4'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 4' },
      },
      {
        label: `HSK 5 (Trung cấp): ${VOCAB_LEVEL_COUNTS['HSK 5'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 5' },
      },
      {
        label: `HSK 6 (Trung cấp): ${VOCAB_LEVEL_COUNTS['HSK 6'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 6' },
      },
      {
        label: `HSK 7–9 (Cao cấp): ${VOCAB_LEVEL_COUNTS['HSK 7–9'].toLocaleString('vi-VN')} từ`,
        route: { tab: 'tu-vung', vocabLevel: 'HSK 7–9' },
      },
    ],
  },
  {
    title: 'Bộ Thủ',
    pathLabel: '/bo-thu/',
    icon: Grid,
    ctaLabel: 'Mở mục Bộ Thủ',
    defaultRoute: { tab: 'bo-thu', radicalMode: 'strokes' },
    links: [
      { label: 'Bộ Thủ theo số nét', route: { tab: 'bo-thu', radicalMode: 'strokes' } },
      { label: 'Bộ Thủ theo nhóm ý nghĩa', route: { tab: 'bo-thu', radicalMode: 'meaning' } },
    ],
  },
  {
    title: 'Ngữ Pháp',
    pathLabel: '/ngu-phap/',
    icon: GitBranch,
    ctaLabel: 'Mở mục Ngữ Pháp',
    defaultRoute: { tab: 'ngu-phap', grammarLevel: 'Sơ cấp (HSK 1–2)' },
    links: [
      { label: 'Ngữ pháp sơ cấp', route: { tab: 'ngu-phap', grammarLevel: 'Sơ cấp (HSK 1–2)' } },
      { label: 'Ngữ pháp trung cấp', route: { tab: 'ngu-phap', grammarLevel: 'Trung cấp (HSK 3–4)' } },
      { label: 'Ngữ pháp cao cấp', route: { tab: 'ngu-phap', grammarLevel: 'Cao cấp (HSK 5–6)' } },
    ],
  },
  {
    title: 'Phát Âm',
    pathLabel: '/phat-am/',
    icon: Volume2,
    ctaLabel: 'Mở mục Phát Âm',
    defaultRoute: { tab: 'phat-am', pronunciationTab: 'phu-am' },
    links: [
      { label: 'Phụ Âm', route: { tab: 'phat-am', pronunciationTab: 'phu-am' } },
      { label: 'Nguyên Âm', route: { tab: 'phat-am', pronunciationTab: 'nguyen-am' } },
      { label: 'Thanh điệu & Từ đa âm', route: { tab: 'phat-am', pronunciationTab: 'thanh-dieu' } },
      { label: 'Các quy tắc biến điệu', route: { tab: 'phat-am', pronunciationTab: 'bien-dieu' } },
    ],
  },
  {
    title: 'Chủ Đề Giao Tiếp',
    pathLabel: '/giao-tiep/',
    icon: MessagesSquare,
    ctaLabel: 'Mở mục Chủ Đề Giao Tiếp',
    defaultRoute: { tab: 'giao-tiep', dialogueId: 'giao-tiep-hang-ngay' },
    links: DIALOGUE_LINKS,
  },
  {
    title: 'Đề Thi & Đáp Án HSK',
    pathLabel: '/de-thi-hsk/',
    icon: FileCheck2,
    ctaLabel: 'Mở mục Đề Thi & Đáp Án HSK',
    defaultRoute: { tab: 'de-thi-hsk', examLevel: 'ALL' },
    links: EXAM_LEVEL_LINKS,
  },
  {
    title: 'Du Lịch Trung Quốc',
    pathLabel: '/du-lich-trung-quoc/',
    icon: Compass,
    ctaLabel: 'Mở mục Du Lịch Trung Quốc',
    defaultRoute: { tab: 'du-lich', travelTab: 'visa' },
    links: TRAVEL_LINKS,
  },
  {
    title: 'Du Học Trung Quốc',
    pathLabel: '/du-hoc-trung-quoc/',
    icon: GraduationCap,
    ctaLabel: 'Mở mục Du Học Trung Quốc',
    defaultRoute: { tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' },
    links: STUDY_LINKS,
  },
  {
    title: 'Cẩm Nang Tự Học',
    pathLabel: '/cam-nang/',
    icon: Library,
    ctaLabel: 'Mở mục Cẩm Nang Tự Học',
    defaultRoute: { tab: 'cam-nang', guideTab: 'but-thuan' },
    links: GUIDE_LINKS,
  },
];
