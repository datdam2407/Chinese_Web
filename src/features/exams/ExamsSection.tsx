import {
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileDown,
  FolderOpen,
  Headphones,
  HelpCircle,
  Mic,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { DriveEmbedFrame } from '../../components/ui/DriveEmbedFrame';
import {
  DRIVE_HSK_PACKS,
  DRIVE_HSK_ROOT_FOLDER,
  type DriveLinkItem,
} from '../../data/driveResourcesData';
import { EXAMS_DATA } from '../../data/examsData';
import {
  HSKK_STRUCTURES,
  HSK_30_LEVELS,
  HSK_EXAM_TIPS,
  HSK_SCORE_LOOKUP_STEPS,
} from '../../data/selfStudyData';
import type { ExamItem, ExamLevel } from '../../types/learning';

interface ExamsSectionProps {
  levelFilter: ExamLevel;
  onChangeLevel: (level: ExamLevel) => void;
  onOpenExam: (exam: ExamItem) => void;
  onDownloadExam: (exam: ExamItem) => void;
}

const EXAM_LEVELS: ExamLevel[] = [
  'ALL',
  'HSK 1',
  'HSK 2',
  'HSK 3',
  'HSK 4',
  'HSK 5',
  'HSK 6',
];

const TOTAL_DRIVE_SETS = DRIVE_HSK_PACKS.reduce(
  (sum, p) => sum + p.exams.length,
  0
);

export function ExamsSection({
  levelFilter,
  onChangeLevel,
  onOpenExam,
  onDownloadExam,
}: ExamsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showHskGuide, setShowHskGuide] = useState(false);
  const [selectedDriveExam, setSelectedDriveExam] = useState<{
    level: string;
    item: DriveLinkItem;
  } | null>(null);

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXAMS_DATA.filter((exam) => {
      const matchLevel = levelFilter === 'ALL' || exam.level === levelFilter;
      const matchQuery =
        !q ||
        exam.title.toLowerCase().includes(q) ||
        exam.level.toLowerCase().includes(q) ||
        exam.code.toLowerCase().includes(q);
      return matchLevel && matchQuery;
    });
  }, [levelFilter, searchQuery]);

  // Filter both HSK packs and individual exam items matching the search query
  const visibleDrivePacks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DRIVE_HSK_PACKS.filter(
      (pack) => levelFilter === 'ALL' || pack.level === levelFilter
    )
      .map((pack) => {
        if (!q || pack.level.toLowerCase().includes(q)) {
          return pack;
        }
        const matchedExams = pack.exams.filter((e) =>
          e.label.toLowerCase().includes(q)
        );
        return { ...pack, exams: matchedExams };
      })
      .filter((pack) => pack.exams.length > 0);
  }, [levelFilter, searchQuery]);

  const activeDriveSelection =
    selectedDriveExam &&
    (levelFilter === 'ALL' || selectedDriveExam.level === levelFilter)
      ? selectedDriveExam
      : null;

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-amber-700">
            Kho Google Drive ({TOTAL_DRIVE_SETS} bộ đề PDF + MP3) &amp; Thi thử
            trực tuyến
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Kho đề thi HSK 1 đến HSK 6 và Đáp Án
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Bao gồm {TOTAL_DRIVE_SETS} bộ đề thi đầy đủ file đề PDF, MP3 nghe
            hiểu, lời thoại và đáp án từ Google Drive cùng phần thi thử chấm
            điểm trực tiếp.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm đề (VD: HSK 4, Đề 5, H31002)..."
            aria-label="Tìm kiếm đề thi HSK"
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {EXAM_LEVELS.map((level) => {
            const active = levelFilter === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeLevel(level)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {level === 'ALL' ? 'Tất cả (HSK 1–6)' : level}
              </button>
            );
          })}
        </div>

        <a
          href={DRIVE_HSK_ROOT_FOLDER.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-emerald-700 text-xs sm:text-sm font-semibold text-emerald-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <FolderOpen className="w-4 h-4" aria-hidden="true" />
          <span>Mở toàn bộ kho Drive HSK 1–6</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Google Drive Exam Sets */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-emerald-800">
              Dữ liệu đồng bộ từ Google Drive
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
              Bộ đề thi đầy đủ (PDF Đề · File nghe MP3 · Lời thoại · Đáp án)
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Bấm vào từng đề để xem danh sách tệp bên trong
          </span>
        </div>

        {visibleDrivePacks.length === 0 ? (
          <div className="text-center py-10 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 text-slate-500 text-sm space-y-2">
            <p>
              Không tìm thấy thư mục Google Drive khớp với từ khóa &quot;
              {searchQuery}&quot;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
            >
              Xóa từ khóa tìm kiếm
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {visibleDrivePacks.map((pack) => (
              <div
                key={pack.level}
                className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <h3 className="font-bold text-base text-slate-900">
                      {pack.level}
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-slate-500">
                      {pack.exams.length} bộ đề
                    </span>
                  </div>
                  <a
                    href={pack.folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
                  >
                    <span>Mở thư mục {pack.level}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-8 gap-2">
                  {pack.exams.map((item) => {
                    const isSelected =
                      activeDriveSelection?.item.id === item.id &&
                      activeDriveSelection?.level === pack.level;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedDriveExam(
                            isSelected ? null : { level: pack.level, item }
                          )
                        }
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                          isSelected
                            ? 'bg-emerald-800 text-white border-emerald-800'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-700 hover:text-emerald-800'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Inline Google Drive Embedded Folder Viewer */}
                {activeDriveSelection &&
                  activeDriveSelection.level === pack.level && (
                    <div className="mt-4 bg-white rounded-xl border border-slate-200 overflow-hidden">
                      <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs sm:text-sm font-semibold">
                          {activeDriveSelection.level} —{' '}
                          {activeDriveSelection.item.label} (Danh sách tệp PDF
                          &amp; MP3 trong Google Drive)
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={activeDriveSelection.item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                          >
                            <span>Mở trong Google Drive</span>
                            <ExternalLink
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </a>
                          <button
                            type="button"
                            onClick={() => setSelectedDriveExam(null)}
                            aria-label="Đóng khung xem tệp Drive"
                            className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <DriveEmbedFrame
                        folderId={activeDriveSelection.item.id}
                        folderUrl={activeDriveSelection.item.url}
                        title={`${activeDriveSelection.level} ${activeDriveSelection.item.label}`}
                        heightClass="h-64"
                      />
                    </div>
                  )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Online Practice Cards */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Luyện thi trắc nghiệm nhanh trên trình duyệt
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Làm thử các câu hỏi trích từ đề thi chuẩn kèm phát âm tiếng Trung và
            giải thích đáp án ngay lập tức.
          </p>
        </div>

        {filteredExams.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm">
            Không tìm thấy đề thi thử phù hợp.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <article
                key={exam.id}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-emerald-700 transition-colors flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                    <span className="font-semibold text-emerald-800">
                      {exam.level} · {exam.type}
                    </span>
                    <span className="flex items-center gap-1 tabular-nums">
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      {exam.downloads} lượt tải
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 mb-3 leading-snug">
                    {exam.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-3 border-t border-slate-100 tabular-nums">
                    <span className="flex items-center gap-1">
                      <HelpCircle
                        className="w-3.5 h-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                      {exam.questions} câu
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock
                        className="w-3.5 h-3.5 text-amber-700"
                        aria-hidden="true"
                      />
                      {exam.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Headphones
                        className="w-3.5 h-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                      Nghe chuẩn
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenExam(exam)}
                    className="py-2.5 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Xem thử &amp; Thi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDownloadExam(exam)}
                    className="py-2.5 px-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tải đề nhanh</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* HSKK Structure & Score Lookup Guide */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowHskGuide((prev) => !prev)}
          aria-expanded={showHskGuide}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        >
          <div className="flex items-center gap-3">
            <Mic
              className="w-5 h-5 text-emerald-800 shrink-0"
              aria-hidden="true"
            />
            <div>
              <div className="text-sm sm:text-base font-bold text-slate-900">
                Cẩm nang thi nói HSKK, HSK 3.0 (9 bậc · CEFR), Mẹo làm bài &amp;
                Tra điểm trên chinesetest.cn
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Cấu trúc HSKK, bảng quy đổi HSK 3.0 – CEFR, mẹo Đọc/Viết HSK 3–5
                và 3 bước tra điểm thi
              </div>
            </div>
          </div>
          <ChevronDown
            aria-hidden="true"
            className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
              showHskGuide ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showHskGuide && (
          <div className="px-6 pb-6 pt-3 border-t border-slate-100 space-y-6">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                1. Cấu trúc đề thi khẩu ngữ HSKK (3 cấp độ)
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {HSKK_STRUCTURES.map((hskk) => (
                  <div
                    key={hskk.level}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                  >
                    <div>
                      <div className="font-bold text-sm text-emerald-800">
                        {hskk.level}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {hskk.vocabTarget} · {hskk.duration}
                      </div>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200/80">
                      {hskk.parts.map((part) => (
                        <li key={part} className="flex items-start gap-1.5">
                          <span
                            aria-hidden="true"
                            className="text-emerald-700 font-bold"
                          >
                            •
                          </span>
                          <span>{part}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                2. Hướng dẫn tra cứu điểm thi HSK chính thức (chinesetest.cn)
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {HSK_SCORE_LOOKUP_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono tabular-nums text-xs font-bold text-amber-700">
                        {item.step}
                      </span>
                      <div className="font-bold text-xs sm:text-sm text-slate-900">
                        {item.title}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                3. Khung năng lực HSK 3.0 (9 bậc) &amp; Quy đổi tham chiếu CEFR
                (A1–C2)
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {HSK_30_LEVELS.map((row) => (
                  <div
                    key={row.level}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="text-[11px] font-semibold text-amber-700">
                      {row.stage}
                    </div>
                    <div className="font-bold text-sm text-slate-900">
                      {row.level}
                    </div>
                    <div className="text-xs font-mono font-semibold text-emerald-800">
                      {row.words}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed pt-1">
                      {row.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                4. Mẹo làm bài Đọc hiểu &amp; Viết HSK 3–5 đạt điểm cao
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {HSK_EXAM_TIPS.map((tip) => (
                  <div
                    key={tip.title}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="font-bold text-xs sm:text-sm text-slate-900">
                      {tip.title}
                    </div>
                    <p className="text-xs font-semibold text-emerald-800 leading-relaxed">
                      {tip.summary}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {tip.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ExamsSection;
