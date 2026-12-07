import {
  AlertCircle,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { useState } from 'react';
import {
  HSK20_REFERENCE_PDFS,
  HSK30_OFFICIAL_PDFS,
  HSK30_PDF_SOURCE_URL,
} from '../../data/hskPdfResourcesData';

export function HskPdfLibraryPanel() {
  const [expanded, setExpanded] = useState(false);
  const [activeStd, setActiveStd] = useState<'3.0' | '2.0'>('3.0');

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
      >
        <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
          <FileText
            className="w-4 h-4 text-emerald-800 shrink-0"
            aria-hidden="true"
          />
          <span>
            Kho tải file PDF từ vựng HSK 3.0 chính thức CTI (cấp 1–9) &amp; bản
            HSK 2.0 tham khảo
          </span>
        </div>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Chọn chuẩn tài liệu PDF"
              className="inline-flex p-1 rounded-xl bg-slate-100 self-start"
            >
              <button
                type="button"
                aria-pressed={activeStd === '3.0'}
                onClick={() => setActiveStd('3.0')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeStd === '3.0'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                HSK 3.0 chính thức (CTI 1–9)
              </button>
              <button
                type="button"
                aria-pressed={activeStd === '2.0'}
                onClick={() => setActiveStd('2.0')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeStd === '2.0'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                HSK 2.0 tham khảo (vốn nền)
              </button>
            </div>

            <a
              href={HSK30_PDF_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
            >
              <span>Xem bài tổng hợp gốc tại PrepEdu</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {activeStd === '3.0' ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <caption className="sr-only">
                  Danh sách tải file PDF từ vựng HSK 3.0 chính thức CTI cấp 1 đến 9
                </caption>
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th scope="col" className="py-2.5 px-4">
                      Cấp độ
                    </th>
                    <th scope="col" className="py-2.5 px-4 whitespace-nowrap">
                      Số từ
                    </th>
                    <th scope="col" className="py-2.5 px-4">
                      Nội dung
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-right">
                      Link tải (PDF)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {HSK30_OFFICIAL_PDFS.map((file) => (
                    <tr
                      key={file.id}
                      className={
                        file.isBundle
                          ? 'bg-emerald-50/40 font-medium'
                          : 'hover:bg-slate-50/70'
                      }
                    >
                      <td className="py-2.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {file.level}
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums font-semibold text-emerald-800 whitespace-nowrap">
                        {file.wordCount}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">
                        {file.content}
                      </td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-800 text-emerald-800 hover:text-white border border-emerald-200 hover:border-emerald-800 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{file.label}</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
                <AlertCircle
                  className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>
                  <strong>Lưu ý kỳ thi:</strong> Bộ file HSK 2.0 chỉ còn đúng
                  mục đích với thí sinh đã đăng ký kỳ thi{' '}
                  <strong>17/10</strong> hoặc <strong>07/11/2026</strong>. Từ kỳ
                  thi <strong>13/12/2026</strong> trở đi áp dụng đề cương mới
                  HSK 3.0 — các file dưới đây chỉ nên dùng làm vốn nền tham khảo.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <caption className="sr-only">
                    Danh sách tải file PDF từ vựng HSK 2.0 tham khảo theo từng cấp
                  </caption>
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th scope="col" className="py-2.5 px-4">
                        Cấp
                      </th>
                      <th scope="col" className="py-2.5 px-4">
                        Chuẩn
                      </th>
                      <th scope="col" className="py-2.5 px-4">
                        Nội dung thực tế của file
                      </th>
                      <th scope="col" className="py-2.5 px-4">
                        Lưu ý kiểm tra
                      </th>
                      <th scope="col" className="py-2.5 px-4 text-right">
                        Tài liệu
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {HSK20_REFERENCE_PDFS.map((file) => (
                      <tr key={file.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-4 font-bold text-slate-900 whitespace-nowrap">
                          {file.level}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-semibold text-slate-600 whitespace-nowrap">
                          {file.standard}
                        </td>
                        <td className="py-2.5 px-4 text-slate-700">
                          {file.actualContent}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-amber-800">
                          {file.note}
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-200 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                          >
                            <ExternalLink
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            <span>{file.label}</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
