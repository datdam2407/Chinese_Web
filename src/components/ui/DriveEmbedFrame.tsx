import { ExternalLink, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface DriveEmbedFrameProps {
  folderId: string;
  folderUrl: string;
  title: string;
  heightClass?: string;
}

export function DriveEmbedFrame({
  folderId,
  folderUrl,
  title,
  heightClass = 'h-64',
}: DriveEmbedFrameProps) {
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const isLoaded = loadedId === folderId;

  return (
    <div className="relative bg-white">
      {!isLoaded && (
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-50 text-slate-600 text-xs px-4 text-center`}
        >
          <Loader2
            className="w-5 h-5 animate-spin text-emerald-800"
            aria-hidden="true"
          />
          <span>Đang tải danh sách tệp từ Google Drive...</span>
        </div>
      )}
      <iframe
        title={title}
        src={`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`}
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        onLoad={() => setLoadedId(folderId)}
        className={`w-full ${heightClass} border-0 bg-white`}
      />
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <span>
          Nếu khung xem trước không hiển thị do trình duyệt chặn cookie bên thứ
          ba:
        </span>
        <a
          href={folderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap"
        >
          <span>Mở trực tiếp trên Google Drive</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
