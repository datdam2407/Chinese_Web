import type {
  DialogueTopicId,
  ExamLevel,
  GrammarLevel,
  GuideSubTab,
  PronunciationSubTab,
  RadicalViewMode,
  RouteSelection,
  StudySubTab,
  TabId,
  TextbookId,
  TravelSubTab,
  VocabLevel,
} from '../types/learning';

export interface BreadcrumbInfo {
  category: string;
  page: string;
  hash: string;
}

export interface NormalizedRoute {
  tab: TabId;
  textbookId: TextbookId;
  vocabLevel: VocabLevel;
  radicalMode: RadicalViewMode;
  grammarLevel: GrammarLevel;
  pronunciationTab: PronunciationSubTab;
  dialogueId: DialogueTopicId;
  examLevel: ExamLevel;
  guideTab: GuideSubTab;
  travelTab: TravelSubTab;
  studyTab: StudySubTab;
}

export const DEFAULT_ROUTE: NormalizedRoute = {
  tab: 'trang-chu',
  textbookId: 'giao-trinh-han-ngu',
  vocabLevel: 'ALL',
  radicalMode: 'strokes',
  grammarLevel: 'ALL',
  pronunciationTab: 'phu-am',
  dialogueId: 'giao-tiep-hang-ngay',
  examLevel: 'ALL',
  guideTab: 'but-thuan',
  travelTab: 'visa',
  studyTab: 'du-hoc-trung-quoc',
};

const BASE_DOCUMENT_TITLE =
  'Hán Ngữ Tự Học — Nền Tảng Tự Học & Kho Đề Thi HSK Miễn Phí';

const VOCAB_HASH_TO_LEVEL: Record<string, VocabLevel> = {
  'tat-ca': 'ALL',
  'hsk-1-300-tu': 'HSK 1',
  'hsk-2-277-tu': 'HSK 2',
  'hsk-3-507-tu': 'HSK 3',
  'hsk-4-1000-tu': 'HSK 4',
  'hsk-5-1600-tu': 'HSK 5',
  'hsk-6-1800-tu': 'HSK 6',
  'hsk-7-9-5600-tu': 'HSK 7–9',
  // Legacy aliases kept for backward-compatible bookmarks
  'hsk-1-150-tu': 'HSK 1',
  'hsk-1-500-tu': 'HSK 1',
  'hsk-2-200-tu': 'HSK 2',
  'hsk-2-300-tu': 'HSK 2',
  'hsk-2-771-tu': 'HSK 2',
  'hsk-3-301-tu': 'HSK 3',
  'hsk-3-600-tu': 'HSK 3',
  'hsk-4-600-tu': 'HSK 4',
  'hsk-4-1200-tu': 'HSK 4',
  'hsk-5-1300-tu': 'HSK 5',
  'hsk-5-2500-tu': 'HSK 5',
  'hsk-6-2500-tu': 'HSK 6',
  'hsk-6-5000-tu': 'HSK 6',
  'hsk-7-9': 'HSK 7–9',
};

const VOCAB_LEVEL_TO_HASH: Record<VocabLevel, string> = {
  ALL: 'tat-ca',
  'HSK 1': 'hsk-1-300-tu',
  'HSK 2': 'hsk-2-277-tu',
  'HSK 3': 'hsk-3-507-tu',
  'HSK 4': 'hsk-4-1000-tu',
  'HSK 5': 'hsk-5-1600-tu',
  'HSK 6': 'hsk-6-1800-tu',
  'HSK 7–9': 'hsk-7-9-5600-tu',
};

export const TEXTBOOK_ID_TO_LABEL: Record<TextbookId, string> = {
  'giao-trinh-han-ngu': 'Giáo Trình Hán Ngữ',
  'hsk-standard-course': 'HSK Standard Course',
  'boya-chinese': 'Boya Chinese',
  'tieng-trung-thuong-mai': 'Tiếng Trung Thương Mại',
  '301-cau-dam-thoai': '301 Câu Đàm Thoại Tiếng Trung',
  'modern-chinese-grammar': 'Modern Chinese Grammar',
  'tieng-trung-cong-xuong': 'Tiếng Trung Công Xưởng',
};

export const DIALOGUE_ID_TO_LABEL: Record<DialogueTopicId, string> = {
  'giao-tiep-hang-ngay': 'Giao tiếp hằng ngày',
  'xa-giao': 'Xã giao & Kết bạn WeChat',
  'khach-san': 'Khách sạn',
  'san-bay': 'Sân bay',
  'an-uong': 'Ăn uống',
  'hoi-duong': 'Hỏi đường',
  taxi: 'Gọi Taxi & Đi lại',
  'hoi-gia': 'Hỏi giá',
  'doi-tien': 'Đổi tiền & Ngân hàng',
  'kham-benh': 'Đi khám bệnh & Nhà thuốc',
  'phong-van': 'Phỏng vấn xin việc tiếng Trung',
};

const GRAMMAR_HASH_TO_LEVEL: Record<string, GrammarLevel> = {
  'tat-ca': 'ALL',
  'ngu-phap-so-cap': 'Sơ cấp (HSK 1–2)',
  'ngu-phap-trung-cap': 'Trung cấp (HSK 3–4)',
  'ngu-phap-cao-cap': 'Cao cấp (HSK 5–6)',
};

const GRAMMAR_LEVEL_TO_HASH: Record<GrammarLevel, string> = {
  ALL: 'tat-ca',
  'Sơ cấp (HSK 1–2)': 'ngu-phap-so-cap',
  'Trung cấp (HSK 3–4)': 'ngu-phap-trung-cap',
  'Cao cấp (HSK 5–6)': 'ngu-phap-cao-cap',
};

const EXAM_HASH_TO_LEVEL: Record<string, ExamLevel> = {
  'tat-ca': 'ALL',
  'de-thi-hsk-1-va-dap-an': 'HSK 1',
  'de-thi-hsk-2-va-dap-an': 'HSK 2',
  'de-thi-hsk-3-va-dap-an': 'HSK 3',
  'de-thi-hsk-4-va-dap-an': 'HSK 4',
  'de-thi-hsk-5-va-dap-an': 'HSK 5',
  'de-thi-hsk-6-va-dap-an': 'HSK 6',
};

const EXAM_LEVEL_TO_HASH: Record<ExamLevel, string> = {
  ALL: 'tat-ca',
  'HSK 1': 'de-thi-hsk-1-va-dap-an',
  'HSK 2': 'de-thi-hsk-2-va-dap-an',
  'HSK 3': 'de-thi-hsk-3-va-dap-an',
  'HSK 4': 'de-thi-hsk-4-va-dap-an',
  'HSK 5': 'de-thi-hsk-5-va-dap-an',
  'HSK 6': 'de-thi-hsk-6-va-dap-an',
};

const GUIDE_TAB_TO_HASH: Record<GuideSubTab, string> = {
  'but-thuan': 'but-thuan-va-chu-han',
  'cong-cu': 'cong-cu-tu-hoc',
  'doc-bai-hat': 'luyen-doc-va-bai-hat',
  'van-hoa': 'van-hoa-trung-quoc',
};

const GUIDE_HASH_TO_TAB: Record<string, GuideSubTab> = {
  'but-thuan-va-chu-han': 'but-thuan',
  'cong-cu-tu-hoc': 'cong-cu',
  'luyen-doc-va-bai-hat': 'doc-bai-hat',
  'van-hoa-trung-quoc': 'van-hoa',
};

const PRONUNCIATION_TAB_TO_HASH: Record<PronunciationSubTab, string> = {
  'phu-am': 'phu-am',
  'nguyen-am': 'nguyen-am',
  'thanh-dieu': 'thanh-dieu-va-tu-da-am',
  'bien-dieu': 'cac-quy-tac-bien-dieu',
};

const PRONUNCIATION_TAB_TO_LABEL: Record<PronunciationSubTab, string> = {
  'phu-am': 'Phụ Âm',
  'nguyen-am': 'Nguyên Âm',
  'thanh-dieu': 'Thanh điệu & Từ đa âm',
  'bien-dieu': 'Các quy tắc biến điệu',
};

const GUIDE_TAB_TO_LABEL: Record<GuideSubTab, string> = {
  'but-thuan': 'Bút thuận & Chữ Hán',
  'cong-cu': 'Công cụ & Phần mềm',
  'doc-bai-hat': 'Đọc hiểu & Bài hát',
  'van-hoa': 'Văn hóa & Đời sống',
};

const TRAVEL_TAB_TO_HASH: Record<TravelSubTab, string> = {
  visa: 'tu-nop-visa-du-lich-trung-quoc',
  'chi-phi': 'chi-phi-du-lich-tu-tuc',
  'mua-cao-diem': 'cac-mua-cao-diem',
};

const TRAVEL_TAB_TO_LABEL: Record<TravelSubTab, string> = {
  visa: 'Tự nộp Visa du lịch Trung Quốc',
  'chi-phi': 'Chi phí du lịch tự túc',
  'mua-cao-diem': 'Các mùa cao điểm',
};

/**
 * Normalize any partial RouteSelection into a complete NormalizedRoute
 * so URL hash, Breadcrumb, and component props stay 100% in sync.
 */
export function normalizeRoute(route: RouteSelection): NormalizedRoute {
  return {
    tab: route.tab,
    textbookId: route.textbookId ?? DEFAULT_ROUTE.textbookId,
    vocabLevel: route.vocabLevel ?? DEFAULT_ROUTE.vocabLevel,
    radicalMode: route.radicalMode ?? DEFAULT_ROUTE.radicalMode,
    grammarLevel: route.grammarLevel ?? DEFAULT_ROUTE.grammarLevel,
    pronunciationTab: route.pronunciationTab ?? DEFAULT_ROUTE.pronunciationTab,
    dialogueId: route.dialogueId ?? DEFAULT_ROUTE.dialogueId,
    examLevel: route.examLevel ?? DEFAULT_ROUTE.examLevel,
    guideTab: route.guideTab ?? DEFAULT_ROUTE.guideTab,
    travelTab: route.travelTab ?? DEFAULT_ROUTE.travelTab,
    studyTab: route.studyTab ?? DEFAULT_ROUTE.studyTab,
  };
}

export function routeToPath(route: RouteSelection): string {
  const normalized = normalizeRoute(route);
  switch (normalized.tab) {
    case 'trang-chu':
      return '/';
    case 'gioi-thieu':
      return '/trang-chu/gioi-thieu';
    case 'giao-trinh':
      return `/giao-trinh/${normalized.textbookId}`;
    case 'tu-vung':
      return `/tu-vung/${VOCAB_LEVEL_TO_HASH[normalized.vocabLevel]}`;
    case 'bo-thu':
      return `/bo-thu/${
        normalized.radicalMode === 'meaning'
          ? 'bo-thu-theo-nhom-y-nghia'
          : 'bo-thu-theo-so-net'
      }`;
    case 'ngu-phap':
      return `/ngu-phap/${GRAMMAR_LEVEL_TO_HASH[normalized.grammarLevel]}`;
    case 'phat-am':
      return `/phat-am/${PRONUNCIATION_TAB_TO_HASH[normalized.pronunciationTab]}`;
    case 'giao-tiep':
      return `/giao-tiep/${normalized.dialogueId}`;
    case 'de-thi-hsk':
      return `/de-thi-hsk/${EXAM_LEVEL_TO_HASH[normalized.examLevel]}`;
    case 'cam-nang':
      return `/cam-nang/${GUIDE_TAB_TO_HASH[normalized.guideTab]}`;
    case 'du-lich':
      return `/du-lich-trung-quoc/${TRAVEL_TAB_TO_HASH[normalized.travelTab]}`;
    case 'du-hoc':
      return `/du-hoc-trung-quoc/${normalized.studyTab}`;
    case 'chinh-sach-bao-mat':
      return '/chinh-sach-bao-mat';
    case 'dieu-khoan-su-dung':
      return '/dieu-khoan-su-dung';
    case 'lien-he':
      return '/lien-he';
  }
}

export function routeToHash(route: RouteSelection): string {
  return `#${routeToPath(route)}`;
}

export function pathToRoute(pathOrHash: string): NormalizedRoute | null {
  const clean = pathOrHash
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .trim();
  if (!clean) return normalizeRoute({ tab: 'trang-chu' });

  const parts = clean.split('/');
  if (parts.length > 2) return null;
  const [folder, sub] = parts;

  switch (folder) {
    case 'trang-chu':
      if (!sub) return normalizeRoute({ tab: 'trang-chu' });
      if (sub === 'gioi-thieu') return normalizeRoute({ tab: 'gioi-thieu' });
      return null;
    case 'gioi-thieu':
      if (!sub) return normalizeRoute({ tab: 'gioi-thieu' });
      return null;
    case 'chinh-sach-bao-mat':
      if (!sub) return normalizeRoute({ tab: 'chinh-sach-bao-mat' });
      return null;
    case 'dieu-khoan-su-dung':
      if (!sub) return normalizeRoute({ tab: 'dieu-khoan-su-dung' });
      return null;
    case 'lien-he':
      if (!sub) return normalizeRoute({ tab: 'lien-he' });
      return null;
    case 'giao-trinh': {
      if (!sub) return normalizeRoute({ tab: 'giao-trinh' });
      if (!(sub in TEXTBOOK_ID_TO_LABEL)) return null;
      return normalizeRoute({
        tab: 'giao-trinh',
        textbookId: sub as TextbookId,
      });
    }
    case 'tu-vung': {
      if (!sub) return normalizeRoute({ tab: 'tu-vung', vocabLevel: 'ALL' });
      const vocabLevel = VOCAB_HASH_TO_LEVEL[sub];
      if (!vocabLevel) return null;
      return normalizeRoute({ tab: 'tu-vung', vocabLevel });
    }
    case 'bo-thu': {
      if (!sub || sub === 'bo-thu-theo-so-net') {
        return normalizeRoute({ tab: 'bo-thu', radicalMode: 'strokes' });
      }
      if (sub === 'bo-thu-theo-nhom-y-nghia') {
        return normalizeRoute({ tab: 'bo-thu', radicalMode: 'meaning' });
      }
      return null;
    }
    case 'ngu-phap': {
      if (!sub) return normalizeRoute({ tab: 'ngu-phap', grammarLevel: 'ALL' });
      const grammarLevel = GRAMMAR_HASH_TO_LEVEL[sub];
      if (!grammarLevel) return null;
      return normalizeRoute({ tab: 'ngu-phap', grammarLevel });
    }
    case 'phat-am': {
      if (!sub || sub === 'phu-am') {
        return normalizeRoute({ tab: 'phat-am', pronunciationTab: 'phu-am' });
      }
      if (sub === 'nguyen-am') {
        return normalizeRoute({ tab: 'phat-am', pronunciationTab: 'nguyen-am' });
      }
      if (sub === 'thanh-dieu' || sub === 'thanh-dieu-va-tu-da-am') {
        return normalizeRoute({
          tab: 'phat-am',
          pronunciationTab: 'thanh-dieu',
        });
      }
      if (sub === 'cac-quy-tac-bien-dieu') {
        return normalizeRoute({ tab: 'phat-am', pronunciationTab: 'bien-dieu' });
      }
      return null;
    }
    case 'giao-tiep': {
      if (!sub) return normalizeRoute({ tab: 'giao-tiep' });
      if (!(sub in DIALOGUE_ID_TO_LABEL)) return null;
      return normalizeRoute({
        tab: 'giao-tiep',
        dialogueId: sub as DialogueTopicId,
      });
    }
    case 'de-thi-hsk': {
      if (!sub) return normalizeRoute({ tab: 'de-thi-hsk', examLevel: 'ALL' });
      const examLevel = EXAM_HASH_TO_LEVEL[sub];
      if (!examLevel) return null;
      return normalizeRoute({ tab: 'de-thi-hsk', examLevel });
    }
    case 'cam-nang': {
      if (!sub) return normalizeRoute({ tab: 'cam-nang' });
      const guideTab = GUIDE_HASH_TO_TAB[sub];
      if (!guideTab) return null;
      return normalizeRoute({ tab: 'cam-nang', guideTab });
    }
    case 'du-lich-trung-quoc': {
      if (!sub || sub === 'tu-nop-visa-du-lich-trung-quoc') {
        return normalizeRoute({ tab: 'du-lich', travelTab: 'visa' });
      }
      if (sub === 'chi-phi-du-lich-tu-tuc') {
        return normalizeRoute({ tab: 'du-lich', travelTab: 'chi-phi' });
      }
      if (sub === 'cac-mua-cao-diem') {
        return normalizeRoute({ tab: 'du-lich', travelTab: 'mua-cao-diem' });
      }
      return null;
    }
    case 'du-hoc-trung-quoc': {
      if (!sub || sub === 'du-hoc-trung-quoc') {
        return normalizeRoute({ tab: 'du-hoc', studyTab: 'du-hoc-trung-quoc' });
      }
      if (sub === 'du-hoc-tieng') {
        return normalizeRoute({ tab: 'du-hoc', studyTab: 'du-hoc-tieng' });
      }
      return null;
    }
    default:
      return null;
  }
}

export function hashToRoute(hash: string): NormalizedRoute | null {
  return pathToRoute(hash);
}

export function getBreadcrumbInfo(state: NormalizedRoute): BreadcrumbInfo | null {
  switch (state.tab) {
    case 'trang-chu':
      return null;
    case 'gioi-thieu':
      return {
        category: 'Trang Chủ',
        page: 'Giới thiệu',
        hash: '/trang-chu/gioi-thieu',
      };
    case 'chinh-sach-bao-mat':
      return {
        category: 'Thông tin & Pháp lý',
        page: 'Chính sách bảo mật',
        hash: '/chinh-sach-bao-mat',
      };
    case 'dieu-khoan-su-dung':
      return {
        category: 'Thông tin & Pháp lý',
        page: 'Điều khoản sử dụng & Bản quyền',
        hash: '/dieu-khoan-su-dung',
      };
    case 'lien-he':
      return {
        category: 'Thông tin & Pháp lý',
        page: 'Liên hệ & Góp ý',
        hash: '/lien-he',
      };
    case 'giao-trinh':
      return {
        category: 'Giáo Trình Tiếng Trung',
        page: TEXTBOOK_ID_TO_LABEL[state.textbookId],
        hash: `/giao-trinh/${state.textbookId}`,
      };
    case 'tu-vung':
      return {
        category: 'Từ Vựng',
        page: state.vocabLevel === 'ALL' ? 'Tất cả cấp độ' : state.vocabLevel,
        hash: `/tu-vung/${VOCAB_LEVEL_TO_HASH[state.vocabLevel]}`,
      };
    case 'bo-thu':
      return {
        category: 'Bộ Thủ',
        page:
          state.radicalMode === 'meaning'
            ? 'Bộ Thủ theo nhóm ý nghĩa'
            : 'Bộ Thủ theo số nét',
        hash: `/bo-thu/${
          state.radicalMode === 'meaning'
            ? 'bo-thu-theo-nhom-y-nghia'
            : 'bo-thu-theo-so-net'
        }`,
      };
    case 'ngu-phap':
      return {
        category: 'Ngữ Pháp',
        page:
          state.grammarLevel === 'ALL' ? 'Tất cả trình độ' : state.grammarLevel,
        hash: `/ngu-phap/${GRAMMAR_LEVEL_TO_HASH[state.grammarLevel]}`,
      };
    case 'phat-am':
      return {
        category: 'Phát Âm',
        page: PRONUNCIATION_TAB_TO_LABEL[state.pronunciationTab],
        hash: `/phat-am/${PRONUNCIATION_TAB_TO_HASH[state.pronunciationTab]}`,
      };
    case 'giao-tiep':
      return {
        category: 'Chủ Đề Giao Tiếp',
        page: DIALOGUE_ID_TO_LABEL[state.dialogueId],
        hash: `/giao-tiep/${state.dialogueId}`,
      };
    case 'de-thi-hsk':
      return {
        category: 'Đề Thi & Đáp Án HSK',
        page:
          state.examLevel === 'ALL'
            ? 'Tất cả đề thi HSK 1–6'
            : `Đề Thi ${state.examLevel} và Đáp Án`,
        hash: `/de-thi-hsk/${EXAM_LEVEL_TO_HASH[state.examLevel]}`,
      };
    case 'cam-nang':
      return {
        category: 'Cẩm Nang Tự Học',
        page: GUIDE_TAB_TO_LABEL[state.guideTab],
        hash: `/cam-nang/${GUIDE_TAB_TO_HASH[state.guideTab]}`,
      };
    case 'du-lich':
      return {
        category: 'Du Lịch Trung Quốc',
        page: TRAVEL_TAB_TO_LABEL[state.travelTab],
        hash: `/du-lich-trung-quoc/${TRAVEL_TAB_TO_HASH[state.travelTab]}`,
      };
    case 'du-hoc':
      return {
        category: 'Du Học Trung Quốc',
        page:
          state.studyTab === 'du-hoc-tieng'
            ? 'Du Học Tiếng'
            : 'Du Học Trung Quốc',
        hash: `/du-hoc-trung-quoc/${state.studyTab}`,
      };
  }
}

export function getPageTitle(
  state: NormalizedRoute,
  isNotFound = false
): string {
  if (isNotFound) {
    return 'Không tìm thấy trang — Hán Ngữ Tự Học';
  }
  const breadcrumb = getBreadcrumbInfo(state);
  if (!breadcrumb) {
    return BASE_DOCUMENT_TITLE;
  }
  return `${breadcrumb.page} · ${breadcrumb.category} — Hán Ngữ Tự Học`;
}

export function getPageDescription(
  state: NormalizedRoute,
  isNotFound = false
): string {
  if (isNotFound) {
    return 'Trang bạn tìm kiếm không tồn tại trên Hán Ngữ Tự Học (tailieutuhoctiengtrung.com). Quay về trang chủ để tra cứu 11.084 từ vựng HSK 3.0 và đề thi miễn phí.';
  }

  switch (state.tab) {
    case 'trang-chu':
      return 'Nền tảng tự học tiếng Trung bài bản cho người Việt tại tailieutuhoctiengtrung.com: 11.084 từ vựng Flashcard HSK 3.0 (Cấp 1–9), tập viết bút thuận, 214 bộ thủ, ngữ pháp và đề thi HSK miễn phí.';
    case 'gioi-thieu':
      return 'Tìm hiểu sứ mệnh, lộ trình học HSK 3.0 (Cấp 1–9) và quy trình kiểm duyệt học liệu tiếng Trung miễn phí tại Hán Ngữ Tự Học.';
    case 'chinh-sach-bao-mat':
      return 'Chính sách bảo mật, quản lý lưu trữ cục bộ (localStorage) và quy định cookie quảng cáo Google AdSense tại tailieutuhoctiengtrung.com.';
    case 'dieu-khoan-su-dung':
      return 'Điều khoản sử dụng, miễn trừ trách nhiệm học thuật và chính sách tôn trọng bản quyền tài liệu học tiếng Trung tại Hán Ngữ Tự Học.';
    case 'lien-he':
      return 'Liên hệ đội ngũ biên tập Hán Ngữ Tự Học (lienhe@tailieutuhoctiengtrung.com) để góp ý nội dung, báo lỗi phiên âm hoặc yêu cầu bản quyền.';
    case 'giao-trinh':
      return `Tổng quan, lộ trình học và mẫu câu trọng tâm của ${TEXTBOOK_ID_TO_LABEL[state.textbookId]} dành cho người tự học tiếng Trung tại Việt Nam.`;
    case 'tu-vung':
      return state.vocabLevel === 'ALL'
        ? 'Trọn bộ 11.084 từ vựng HSK 3.0 (Cấp 1–9) kèm phiên âm Pinyin, nghĩa tiếng Việt, câu ví dụ song ngữ, phát âm bản xứ, Flashcard minh họa và tập viết bút thuận.'
        : `Danh sách từ vựng ${state.vocabLevel} chuẩn HSK 3.0 có Pinyin, nghĩa tiếng Việt, câu ví dụ, phát âm chuẩn, Flashcard hình ảnh và khung tập viết chữ Hán.`;
    case 'bo-thu':
      return 'Tra cứu đầy đủ 214 bộ thủ chữ Hán theo số nét và nhóm ý nghĩa, kèm mẹo chiết tự, chữ ví dụ, phát âm và khung tập viết nét bút thuận 米字格.';
    case 'ngu-phap':
      return `Hệ thống điểm ngữ pháp tiếng Trung ${state.grammarLevel === 'ALL' ? 'từ sơ cấp đến cao cấp' : state.grammarLevel} với công thức, ví dụ song ngữ và bài tập trắc nghiệm.`;
    case 'phat-am':
      return `Hướng dẫn luyện phát âm tiếng Trung (${PRONUNCIATION_TAB_TO_LABEL[state.pronunciationTab]}) chuẩn phổ thông với âm thanh mẫu, mẹo đặt lưỡi và cặp âm dễ nhầm lẫn.`;
    case 'giao-tiep':
      return `Hội thoại giao tiếp tiếng Trung chủ đề ${DIALOGUE_ID_TO_LABEL[state.dialogueId]} có phát âm tự động từng câu, Pinyin, dịch tiếng Việt và từ vựng cốt lõi.`;
    case 'de-thi-hsk':
      return `Luyện đề thi thử ${state.examLevel === 'ALL' ? 'HSK 1–6' : state.examLevel} trực tuyến kèm giải thích đáp án chi tiết, cấu trúc bài thi và tài liệu ôn luyện miễn phí.`;
    case 'cam-nang':
      return `Cẩm nang tự học tiếng Trung — ${GUIDE_TAB_TO_LABEL[state.guideTab]}: bảng tập viết bút thuận động 米字格, quy tắc viết chữ Hán, công cụ gõ và văn hóa Trung Quốc.`;
    case 'du-lich':
      return `Kinh nghiệm du lịch Trung Quốc tự túc: ${TRAVEL_TAB_TO_LABEL[state.travelTab]}, dự trù chi phí, ứng dụng cần cài và mẹo giao tiếp thực tế.`;
    case 'du-hoc':
      return `Thông tin ${state.studyTab === 'du-hoc-tieng' ? 'Du học tiếng Trung Quốc ngắn hạn' : 'Du học Trung Quốc & Học bổng CSC, CIS'} cập nhật điều kiện hồ sơ và ứng dụng cần thiết.`;
  }
}
