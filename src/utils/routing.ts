import type {
  DialogueTopicId,
  ExamLevel,
  GrammarLevel,
  GuideSubTab,
  PronunciationSubTab,
  RadicalViewMode,
  RouteSelection,
  StudySubTab,
  TextbookId,
  TravelSubTab,
  VocabLevel,
} from '../types/learning';

export interface BreadcrumbInfo {
  category: string;
  page: string;
  hash: string;
}

const VOCAB_HASH_TO_LEVEL: Record<string, VocabLevel> = {
  'tat-ca': 'ALL',
  'hsk-1-150-tu': 'HSK 1',
  'hsk-2-300-tu': 'HSK 2',
  'hsk-3-600-tu': 'HSK 3',
  'hsk-4-1200-tu': 'HSK 4',
  'hsk-5-2500-tu': 'HSK 5',
  'hsk-6-5000-tu': 'HSK 6',
};

const VOCAB_LEVEL_TO_HASH: Record<VocabLevel, string> = {
  ALL: 'tat-ca',
  'HSK 1': 'hsk-1-150-tu',
  'HSK 2': 'hsk-2-300-tu',
  'HSK 3': 'hsk-3-600-tu',
  'HSK 4': 'hsk-4-1200-tu',
  'HSK 5': 'hsk-5-2500-tu',
  'HSK 6': 'hsk-6-5000-tu',
};

const TEXTBOOK_ID_TO_LABEL: Record<TextbookId, string> = {
  'giao-trinh-han-ngu': 'Giáo Trình Hán Ngữ',
  'hsk-standard-course': 'HSK Standard Course',
  'boya-chinese': 'Boya Chinese',
  'tieng-trung-thuong-mai': 'Tiếng Trung Thương Mại',
  '301-cau-dam-thoai': '301 Câu Đàm Thoại Tiếng Trung',
  'modern-chinese-grammar': 'Modern Chinese Grammar',
  'tieng-trung-cong-xuong': 'Tiếng Trung Công Xưởng',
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

export function routeToHash(route: RouteSelection): string {
  switch (route.tab) {
    case 'trang-chu':
      return '#/';
    case 'gioi-thieu':
      return '#/trang-chu/gioi-thieu';
    case 'giao-trinh':
      return `#/giao-trinh/${route.textbookId ?? 'giao-trinh-han-ngu'}`;
    case 'tu-vung':
      return `#/tu-vung/${VOCAB_LEVEL_TO_HASH[route.vocabLevel ?? 'ALL']}`;
    case 'bo-thu':
      return `#/bo-thu/${
        (route.radicalMode ?? 'strokes') === 'meaning'
          ? 'bo-thu-theo-nhom-y-nghia'
          : 'bo-thu-theo-so-net'
      }`;
    case 'ngu-phap':
      return `#/ngu-phap/${GRAMMAR_LEVEL_TO_HASH[route.grammarLevel ?? 'ALL']}`;
    case 'phat-am': {
      const sub = route.pronunciationTab ?? 'phu-am';
      const slug =
        sub === 'bien-dieu'
          ? 'cac-quy-tac-bien-dieu'
          : sub === 'thanh-dieu'
          ? 'thanh-dieu-va-tu-da-am'
          : sub;
      return `#/phat-am/${slug}`;
    }
    case 'giao-tiep':
      return `#/giao-tiep/${route.dialogueId ?? 'giao-tiep-hang-ngay'}`;
    case 'de-thi-hsk':
      return `#/de-thi-hsk/${EXAM_LEVEL_TO_HASH[route.examLevel ?? 'ALL']}`;
    case 'cam-nang':
      return `#/cam-nang/${GUIDE_TAB_TO_HASH[route.guideTab ?? 'but-thuan']}`;
    case 'du-lich': {
      const sub = route.travelTab ?? 'visa';
      const slug =
        sub === 'visa'
          ? 'tu-nop-visa-du-lich-trung-quoc'
          : sub === 'chi-phi'
          ? 'chi-phi-du-lich-tu-tuc'
          : 'cac-mua-cao-diem';
      return `#/du-lich-trung-quoc/${slug}`;
    }
    case 'du-hoc':
      return `#/du-hoc-trung-quoc/${route.studyTab ?? 'du-hoc-trung-quoc'}`;
  }
}

export function hashToRoute(hash: string): RouteSelection | null {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean) return { tab: 'trang-chu' };

  const [folder, sub] = clean.split('/');
  switch (folder) {
    case 'trang-chu':
      return { tab: 'gioi-thieu' };
    case 'giao-trinh': {
      const textbookId =
        sub && sub in TEXTBOOK_ID_TO_LABEL
          ? (sub as TextbookId)
          : 'giao-trinh-han-ngu';
      return { tab: 'giao-trinh', textbookId };
    }
    case 'tu-vung':
      return {
        tab: 'tu-vung',
        vocabLevel: VOCAB_HASH_TO_LEVEL[sub ?? ''] ?? 'ALL',
      };
    case 'bo-thu':
      return {
        tab: 'bo-thu',
        radicalMode:
          sub === 'bo-thu-theo-nhom-y-nghia'
            ? ('meaning' as RadicalViewMode)
            : ('strokes' as RadicalViewMode),
      };
    case 'ngu-phap':
      return {
        tab: 'ngu-phap',
        grammarLevel: GRAMMAR_HASH_TO_LEVEL[sub ?? ''] ?? 'ALL',
      };
    case 'phat-am': {
      let pronunciationTab: PronunciationSubTab = 'phu-am';
      if (sub === 'nguyen-am') pronunciationTab = 'nguyen-am';
      else if (sub === 'thanh-dieu' || sub === 'thanh-dieu-va-tu-da-am')
        pronunciationTab = 'thanh-dieu';
      else if (sub === 'cac-quy-tac-bien-dieu') pronunciationTab = 'bien-dieu';
      return { tab: 'phat-am', pronunciationTab };
    }
    case 'giao-tiep': {
      const validDialogues: DialogueTopicId[] = [
        'giao-tiep-hang-ngay',
        'xa-giao',
        'khach-san',
        'san-bay',
        'an-uong',
        'hoi-duong',
        'taxi',
        'hoi-gia',
        'doi-tien',
        'kham-benh',
        'phong-van',
      ];
      const dialogueId = validDialogues.includes(sub as DialogueTopicId)
        ? (sub as DialogueTopicId)
        : 'giao-tiep-hang-ngay';
      return { tab: 'giao-tiep', dialogueId };
    }
    case 'de-thi-hsk':
      return {
        tab: 'de-thi-hsk',
        examLevel: EXAM_HASH_TO_LEVEL[sub ?? ''] ?? 'ALL',
      };
    case 'cam-nang':
      return {
        tab: 'cam-nang',
        guideTab: GUIDE_HASH_TO_TAB[sub ?? ''] ?? 'but-thuan',
      };
    case 'du-lich-trung-quoc': {
      let travelTab: TravelSubTab = 'visa';
      if (sub === 'chi-phi-du-lich-tu-tuc') travelTab = 'chi-phi';
      else if (sub === 'cac-mua-cao-diem') travelTab = 'mua-cao-diem';
      return { tab: 'du-lich', travelTab };
    }
    case 'du-hoc-trung-quoc': {
      const studyTab: StudySubTab =
        sub === 'du-hoc-tieng' ? 'du-hoc-tieng' : 'du-hoc-trung-quoc';
      return { tab: 'du-hoc', studyTab };
    }
    default:
      return null;
  }
}

export function getBreadcrumbInfo(state: {
  tab: RouteSelection['tab'];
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
}): BreadcrumbInfo | null {
  switch (state.tab) {
    case 'trang-chu':
      return null;
    case 'gioi-thieu':
      return {
        category: 'Trang Chủ',
        page: 'Giới thiệu',
        hash: '/trang-chu/gioi-thieu',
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
          state.grammarLevel === 'ALL'
            ? 'Tất cả trình độ'
            : state.grammarLevel,
        hash: `/ngu-phap/${GRAMMAR_LEVEL_TO_HASH[state.grammarLevel]}`,
      };
    case 'phat-am': {
      const map: Record<PronunciationSubTab, string> = {
        'phu-am': 'Phụ Âm',
        'nguyen-am': 'Nguyên Âm',
        'thanh-dieu': 'Thanh điệu & Từ đa âm',
        'bien-dieu': 'Các quy tắc biến điệu',
      };
      const slug =
        state.pronunciationTab === 'bien-dieu'
          ? 'cac-quy-tac-bien-dieu'
          : state.pronunciationTab === 'thanh-dieu'
          ? 'thanh-dieu-va-tu-da-am'
          : state.pronunciationTab;
      return {
        category: 'Phát Âm',
        page: map[state.pronunciationTab],
        hash: `/phat-am/${slug}`,
      };
    }
    case 'giao-tiep': {
      const map: Record<DialogueTopicId, string> = {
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
      return {
        category: 'Chủ Đề Giao Tiếp',
        page: map[state.dialogueId],
        hash: `/giao-tiep/${state.dialogueId}`,
      };
    }
    case 'de-thi-hsk':
      return {
        category: 'Đề Thi & Đáp Án HSK',
        page:
          state.examLevel === 'ALL'
            ? 'Tất cả đề thi HSK 1–6'
            : `Đề Thi ${state.examLevel} và Đáp Án`,
        hash: `/de-thi-hsk/${EXAM_LEVEL_TO_HASH[state.examLevel]}`,
      };
    case 'cam-nang': {
      const map: Record<GuideSubTab, string> = {
        'but-thuan': 'Bút thuận & Chữ Hán',
        'cong-cu': 'Công cụ & Phần mềm',
        'doc-bai-hat': 'Đọc hiểu & Bài hát',
        'van-hoa': 'Văn hóa & Đời sống',
      };
      return {
        category: 'Cẩm Nang Tự Học',
        page: map[state.guideTab],
        hash: `/cam-nang/${GUIDE_TAB_TO_HASH[state.guideTab]}`,
      };
    }
    case 'du-lich': {
      const map: Record<TravelSubTab, string> = {
        visa: 'Tự nộp Visa du lịch Trung Quốc',
        'chi-phi': 'Chi phí du lịch tự túc',
        'mua-cao-diem': 'Các mùa cao điểm',
      };
      return {
        category: 'Du Lịch Trung Quốc',
        page: map[state.travelTab],
        hash: `/du-lich-trung-quoc/${
          state.travelTab === 'visa'
            ? 'tu-nop-visa-du-lich-trung-quoc'
            : state.travelTab === 'chi-phi'
            ? 'chi-phi-du-lich-tu-tuc'
            : 'cac-mua-cao-diem'
        }`,
      };
    }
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
