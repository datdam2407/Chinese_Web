import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileArchive,
  FolderOpen,
  Volume2,
} from 'lucide-react';
import { useState } from 'react';
import { AdSlot } from '../../components/ads/AdSlot';
import { DriveEmbedFrame } from '../../components/ui/DriveEmbedFrame';
import { RouteLink } from '../../components/ui/RouteLink';
import { ADSENSE_SLOTS } from '../../config/site';
import {
  DRIVE_TEXTBOOKS,
  DRIVE_TEXTBOOK_ROOT_FOLDER,
} from '../../data/driveResourcesData';
import { TEXTBOOKS_DATA } from '../../data/textbooksData';
import type { RouteSelection, TextbookId } from '../../types/learning';

interface TextbooksSectionProps {
  activeId: TextbookId;
  onChangeTextbook: (id: TextbookId) => void;
  onSpeak: (text: string) => void;
  onNavigate: (route: RouteSelection) => void;
}

export function TextbooksSection({
  activeId,
  onChangeTextbook,
  onSpeak,
  onNavigate,
}: TextbooksSectionProps) {
  const [previewBookId, setPreviewBookId] = useState<TextbookId | null>(null);

  const activeBook =
    TEXTBOOKS_DATA.find((b) => b.id === activeId) ?? TEXTBOOKS_DATA[0];
  const driveResource = DRIVE_TEXTBOOKS[activeBook.id];
  const showDrivePreview = previewBookId === activeBook.id;

  return (
    <section className="py-5 md:py-6 max-w-7xl mx-auto px-4 sm:px-6 xl:px-0 space-y-6">
      <div>
        <p className="text-xs font-semibold text-emerald-800">
          Hệ thống giáo trình chuẩn · {TEXTBOOKS_DATA.length} đầu sách chuyên
          sâu
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
          Giáo Trình Tiếng Trung
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Chọn từng bộ giáo trình bên trái để xem cấu trúc phân tập, tải sách
          &amp; audio từ Google Drive và nghe mẫu câu trọng tâm.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Textbook Selector */}
        <div className="lg:col-span-4 space-y-2.5">
          {TEXTBOOKS_DATA.map((book) => {
            const isActive = book.id === activeBook.id;
            const hasDrive = Boolean(DRIVE_TEXTBOOKS[book.id]);
            return (
              <button
                key={book.id}
                type="button"
                aria-current={isActive ? 'true' : undefined}
                onClick={() => onChangeTextbook(book.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  isActive
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs'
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
                  <BookMarked className="w-5 h-5" aria-hidden="true" />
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
                  aria-hidden="true"
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Textbook Detail Viewer */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] p-5 sm:p-7 space-y-6">
          {/* Book Title Header */}
          <div className="pb-5 border-b border-slate-100 space-y-1">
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

          {/* Responsive Ad Slot placed directly above Overview (replacing old PDF block position) */}
          <AdSlot
            slotId={ADSENSE_SLOTS.articleInFeed}
            variant="horizontal"
            routeKey={`/giao-trinh/${activeBook.id}`}
            placementLabel={`Quảng cáo Responsive · ${activeBook.title}`}
            className="!my-0"
          />

          {/* Overview & Strengths */}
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
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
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

          {/* Google Drive PDF / Audio & Resources Box (moved right before Spoken Samples) */}
          <div className="pt-4 border-t border-slate-100">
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
                      aria-expanded={showDrivePreview}
                      onClick={() =>
                        setPreviewBookId((prev) =>
                          prev === activeBook.id ? null : activeBook.id
                        )
                      }
                      className="min-h-[40px] px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-emerald-700 text-xs font-semibold text-slate-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      {showDrivePreview
                        ? 'Ẩn danh sách tệp'
                        : 'Xem trực tiếp thư mục'}
                    </button>
                    <a
                      href={driveResource.folderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <FolderOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Mở trong thư mục Drive</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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
                      className="p-3 rounded-lg bg-white border border-slate-200 hover:border-emerald-700 transition-colors flex items-center justify-between gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.kind === 'folder' ? (
                          <FolderOpen
                            className="w-4 h-4 text-amber-700 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <FileArchive
                            className="w-4 h-4 text-emerald-800 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-xs sm:text-sm font-medium text-slate-800 group-hover:text-emerald-800 truncate">
                          {item.label}
                        </span>
                      </div>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-800 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>

                {showDrivePreview && (
                  <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                    <DriveEmbedFrame
                      folderId={driveResource.folderId}
                      folderUrl={driveResource.folderUrl}
                      title={`Drive ${activeBook.title}`}
                      heightClass="h-60"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-emerald-800">
                    Bản PDF / Audio &amp; Tài liệu Google Drive
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    Bản PDF/Audio cho đầu sách này hiện đang được cập nhật. Bạn
                    có thể truy cập trực tiếp kho tài liệu tổng hợp trong thư
                    mục Giáo trình trên Google Drive.
                  </p>
                </div>
                <a
                  href={DRIVE_TEXTBOOK_ROOT_FOLDER.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <FolderOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Mở trong thư mục Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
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
                    <div
                      lang="zh-Hans"
                      className="chinese-text text-base sm:text-lg font-bold text-slate-900"
                    >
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
                    className="min-w-[40px] min-h-[40px] p-2.5 rounded-lg bg-white hover:bg-emerald-800 text-emerald-800 hover:text-white border border-slate-200 transition-colors shrink-0 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cross-navigation */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <RouteLink
              route={{ tab: 'tu-vung', vocabLevel: 'ALL' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
            >
              <span>Luyện từ vựng Flashcard kèm theo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </RouteLink>
            <RouteLink
              route={{ tab: 'de-thi-hsk', examLevel: 'ALL' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-700 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded"
            >
              <span>Kiểm tra trình độ với Đề thi HSK</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </RouteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TextbooksSection;
