import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  FileArchive,
  FolderOpen,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DRIVE_TEXTBOOKS,
  DRIVE_TEXTBOOK_ROOT_FOLDER,
} from '../data/driveResourcesData';
import { TEXTBOOKS_DATA } from '../data/textbooksData';
import type { RouteSelection, TextbookId, TextbookItem } from '../types/learning';

interface TextbooksSectionProps {
  activeId: TextbookId;
  onChangeTextbook: (id: TextbookId) => void;
  onSpeak: (text: string) => void;
  onDownloadSummary: (book: TextbookItem) => void;
  onNavigate: (route: RouteSelection) => void;
}

export function TextbooksSection({
  activeId,
  onChangeTextbook,
  onSpeak,
  onDownloadSummary,
  onNavigate,
}: TextbooksSectionProps) {
  const [showDrivePreview, setShowDrivePreview] = useState(false);

  const activeBook =
    TEXTBOOKS_DATA.find((b) => b.id === activeId) ?? TEXTBOOKS_DATA[0];
  const driveResource = DRIVE_TEXTBOOKS[activeBook.id];

  useEffect(() => {
    setShowDrivePreview(false);
  }, [activeBook.id]);

  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="text-xs font-semibold text-emerald-800">
          Hệ thống giáo trình chuẩn · 7 đầu sách chuyên sâu
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
          Giáo Trình Tiếng Trung
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Chọn từng bộ giáo trình bên trái để xem cấu trúc phân tập, tải sách &amp;
          audio từ Google Drive, nghe mẫu câu trọng tâm và tải đề cương tham khảo.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Textbook Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {TEXTBOOKS_DATA.map((book) => {
            const isActive = book.id === activeBook.id;
            const hasDrive = Boolean(DRIVE_TEXTBOOKS[book.id]);
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onChangeTextbook(book.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3.5 ${
                  isActive
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-700'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'bg-slate-100 text-emerald-800'
                  }`}
                >
                  <BookMarked className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{book.title}</div>
                  <div
                    className={`text-xs mt-0.5 truncate ${
                      isActive ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {book.levelRange}
                    {hasDrive ? ' · Có tệp Drive' : ''}
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Textbook Detail Viewer */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500">
                <span className="text-emerald-800 font-semibold">
                  {activeBook.levelRange}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{activeBook.publisher}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {activeBook.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Đối tượng phù hợp: {activeBook.audience}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onDownloadSummary(activeBook)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Tải đề cương</span>
            </button>
          </div>

          {/* Google Drive Resources Box */}
          {driveResource ? (
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-800">
                    Tài liệu đính kèm trên Google Drive
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                    Tải sách PDF, bài tập &amp; file nghe MP3
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDrivePreview((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-emerald-700 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap"
                  >
                    {showDrivePreview
                      ? 'Ẩn danh sách tệp'
                      : 'Xem trực tiếp thư mục'}
                  </button>
                  <a
                    href={driveResource.folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Mở Drive</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {driveResource.items.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-white border border-slate-200 hover:border-emerald-700 transition-colors flex items-center justify-between gap-2.5 group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.kind === 'folder' ? (
                        <FolderOpen className="w-4 h-4 text-amber-700 shrink-0" />
                      ) : (
                        <FileArchive className="w-4 h-4 text-emerald-800 shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-emerald-800 truncate">
                        {item.label}
                      </span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0" />
                  </a>
                ))}
              </div>

              {showDrivePreview && (
                <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                  <iframe
                    title={`Drive ${activeBook.title}`}
                    src={`https://drive.google.com/embeddedfolderview?id=${driveResource.folderId}#list`}
                    className="w-full h-60 border-0"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <span className="text-slate-600">
                Thư mục Google Drive hiện chưa có tệp riêng cho đầu sách này.
                Bạn có thể bổ sung vào thư mục gốc Giáo trình trên Drive.
              </span>
              <a
                href={DRIVE_TEXTBOOK_ROOT_FOLDER.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Mở thư mục Giáo trình Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Tổng quan &amp; Điểm mạnh giáo trình
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {activeBook.overview}
            </p>
            <ul className="space-y-2 pt-1">
              {activeBook.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Volumes Breakdown */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              Cấu trúc phân tập &amp; Mục tiêu đầu ra
            </h3>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-slate-50">
              {activeBook.volumes.map((vol) => (
                <div
                  key={vol.label}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm"
                >
                  <span className="font-semibold text-slate-900">
                    {vol.label}
                  </span>
                  <div className="text-slate-600 flex items-center gap-2">
                    <span className="font-mono tabular-nums text-amber-700 font-medium">
                      {vol.lessons}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{vol.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spoken Samples */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              Mẫu câu &amp; Thuật ngữ tiêu biểu (bấm để nghe phát âm)
            </h3>
            <div className="space-y-3">
              {activeBook.samples.map((sample) => (
                <div
                  key={sample.cn}
                  className="p-4 rounded-xl bg-slate-50 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-emerald-800">
                      {sample.note}
                    </div>
                    <div className="chinese-text text-base sm:text-lg font-bold text-slate-900">
                      {sample.cn}
                    </div>
                    <div className="pinyin-text text-xs sm:text-sm font-medium text-amber-700">
                      {sample.py}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600">
                      {sample.vi}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeak(sample.cn)}
                    aria-label={`Nghe phát âm ${sample.cn}`}
                    className="p-2.5 rounded-lg bg-white hover:bg-emerald-800 text-emerald-800 hover:text-white border border-slate-200 transition-colors shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cross-navigation */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ tab: 'tu-vung', vocabLevel: 'ALL' })}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:underline underline-offset-4"
            >
              <span>Luyện từ vựng Flashcard kèm theo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ tab: 'de-thi-hsk', examLevel: 'ALL' })}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-700 hover:underline underline-offset-4"
            >
              <span>Kiểm tra trình độ với Đề thi HSK</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
