export type TabId =
  | 'trang-chu'
  | 'gioi-thieu'
  | 'giao-trinh'
  | 'tu-vung'
  | 'bo-thu'
  | 'ngu-phap'
  | 'phat-am'
  | 'giao-tiep'
  | 'de-thi-hsk'
  | 'cam-nang'
  | 'du-lich'
  | 'du-hoc'
  | 'chinh-sach-bao-mat'
  | 'dieu-khoan-su-dung'
  | 'lien-he';

export type TextbookId =
  | 'giao-trinh-han-ngu'
  | 'hsk-standard-course'
  | 'boya-chinese'
  | 'tieng-trung-thuong-mai'
  | '301-cau-dam-thoai'
  | 'modern-chinese-grammar'
  | 'tieng-trung-cong-xuong';

export interface TextbookVolume {
  label: string;
  lessons: string;
  target: string;
}

export interface TextbookSample {
  cn: string;
  py: string;
  vi: string;
  note: string;
}

export interface TextbookItem {
  id: TextbookId;
  title: string;
  shortDesc: string;
  publisher: string;
  levelRange: string;
  audience: string;
  overview: string;
  highlights: string[];
  volumes: TextbookVolume[];
  samples: TextbookSample[];
}

export type VocabLevel =
  | 'ALL'
  | 'HSK 1'
  | 'HSK 2'
  | 'HSK 3'
  | 'HSK 4'
  | 'HSK 5'
  | 'HSK 6'
  | 'HSK 7–9';

export interface VocabItem {
  id: string;
  level: Exclude<VocabLevel, 'ALL'>;
  topic?: string;
  hanzi: string;
  pinyin: string;
  pos: string;
  meaning: string;
  exCn: string;
  exPy: string;
  exVi: string;
  imageUrl?: string;
  imageKeyword?: string;
}

export type GrammarLevel =
  | 'ALL'
  | 'Sơ cấp (HSK 1–2)'
  | 'Trung cấp (HSK 3–4)'
  | 'Cao cấp (HSK 5–6)';

export interface GrammarItem {
  id: string;
  level: Exclude<GrammarLevel, 'ALL'>;
  title: string;
  formula: string;
  usage: string;
  exCn: string;
  exPy: string;
  exVi: string;
}

export interface GrammarExercise {
  id: string;
  level: Exclude<GrammarLevel, 'ALL'>;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  audioText?: string;
}

export interface DialogueLine {
  speaker: 'A' | 'B';
  cn: string;
  py: string;
  vi: string;
}

export interface DialogueVocab {
  cn: string;
  py: string;
  vi: string;
}

export type DialogueTopicId =
  | 'giao-tiep-hang-ngay'
  | 'xa-giao'
  | 'khach-san'
  | 'san-bay'
  | 'an-uong'
  | 'hoi-duong'
  | 'taxi'
  | 'hoi-gia'
  | 'doi-tien'
  | 'kham-benh'
  | 'phong-van';

export interface DialogueTopic {
  id: DialogueTopicId;
  title: string;
  level: string;
  icon:
    | 'hand'
    | 'users'
    | 'building'
    | 'plane'
    | 'utensils'
    | 'map-pin'
    | 'tag'
    | 'banknote'
    | 'car'
    | 'stethoscope'
    | 'briefcase';
  lines: DialogueLine[];
  vocab: DialogueVocab[];
}

export type ExamLevel =
  | 'ALL'
  | 'HSK 1'
  | 'HSK 2'
  | 'HSK 3'
  | 'HSK 4'
  | 'HSK 5'
  | 'HSK 6';

export interface MiniQuizQuestion {
  q: string;
  audioText?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ExamItem {
  id: string;
  code: string;
  level: Exclude<ExamLevel, 'ALL'>;
  title: string;
  type: string;
  questions: number;
  duration: string;
  downloads: string;
  structure: string;
  miniQuiz: MiniQuizQuestion[];
}

export type RadicalStrokeGroup = 'ALL' | '1' | '2' | '3' | '4' | '5+';

export type RadicalViewMode = 'strokes' | 'meaning';

export type RadicalSemanticGroup =
  | 'Con người & Cơ thể'
  | 'Thiên nhiên & Thời gian'
  | 'Động vật & Thực vật'
  | 'Nhà cửa & Vật dụng'
  | 'Hành động & Giao tiếp'
  | 'Ký hiệu nét & Khái niệm';

export interface RadicalExample {
  cn: string;
  py: string;
  vi: string;
}

export interface RadicalItem {
  stt?: number;
  char: string;
  baseChar?: string;
  name: string;
  pinyin?: string;
  strokes: number;
  strokeGroup: Exclude<RadicalStrokeGroup, 'ALL'>;
  semanticGroup: RadicalSemanticGroup;
  meaning: string;
  variants: string;
  tip: string;
  examples: RadicalExample[];
}

export type PronunciationSubTab =
  | 'phu-am'
  | 'nguyen-am'
  | 'thanh-dieu'
  | 'bien-dieu';

export interface PinyinSoundItem {
  symbol: string;
  sampleChar: string;
  samplePinyin: string;
  guide: string;
}

export interface PinyinGroup {
  name: string;
  description: string;
  items: PinyinSoundItem[];
}

export interface ToneRuleExample {
  original: string;
  changed: string;
  hanzi: string;
  meaning: string;
}

export interface ToneRule {
  id: string;
  title: string;
  summary: string;
  detail: string;
  examples: ToneRuleExample[];
}

export type GuideSubTab = 'but-thuan' | 'cong-cu' | 'doc-bai-hat' | 'van-hoa';

export type TravelSubTab = 'visa' | 'chi-phi' | 'mua-cao-diem';

export type StudySubTab = 'du-hoc-trung-quoc' | 'du-hoc-tieng';

export interface RouteSelection {
  tab: TabId;
  textbookId?: TextbookId;
  vocabLevel?: VocabLevel;
  radicalMode?: RadicalViewMode;
  grammarLevel?: GrammarLevel;
  pronunciationTab?: PronunciationSubTab;
  dialogueId?: DialogueTopicId;
  examLevel?: ExamLevel;
  guideTab?: GuideSubTab;
  travelTab?: TravelSubTab;
  studyTab?: StudySubTab;
}

export interface ToastMessage {
  id: number;
  text: string;
}
