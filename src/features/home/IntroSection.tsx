import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Headphones,
} from 'lucide-react';
import { RouteLink } from '../../components/ui/RouteLink';
import { VOCAB_LEVEL_COUNTS } from '../../data/vocabStats';
import type { RouteSelection, VocabLevel } from '../../types/learning';

interface IntroSectionProps {
  onNavigate: (route: RouteSelection) => void;
}

const fmt = (n: number) => n.toLocaleString('vi-VN');

const HSK_OVERVIEW: {
  level: Exclude<VocabLevel, 'ALL'>;
  words: string;
  desc: string;
}[] = [
  {
    level: 'HSK 1',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 1'])} từ (Sơ cấp)`,
    desc: 'Chuẩn CTI HSK 3.0: nắm vững các cụm từ, câu đơn giản để giao tiếp hằng ngày.',
  },
  {
    level: 'HSK 2',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 2'])} từ (Sơ cấp)`,
    desc: 'Mở rộng vốn từ quen thuộc về sinh hoạt, trường lớp, đi lại và mua sắm.',
  },
  {
    level: 'HSK 3',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 3'])} từ (Sơ cấp)`,
    desc: 'Hoàn thiện bậc Sơ cấp (tổng 1.084 từ), giao tiếp tự tin khi học tập và du lịch.',
  },
  {
    level: 'HSK 4',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 4'])} từ (Trung cấp)`,
    desc: 'Thảo luận đa chủ đề và đáp ứng nền tảng xin học bổng Đại học Trung Quốc.',
  },
  {
    level: 'HSK 5',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 5'])} từ (Trung cấp)`,
    desc: 'Đọc báo chí, xem phim tiếng Trung và thuyết trình lưu loát về chủ đề xã hội.',
  },
  {
    level: 'HSK 6',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 6'])} từ (Trung cấp)`,
    desc: 'Hoàn thiện bậc Trung cấp (tổng 4.400 từ mới), diễn đạt linh hoạt cả nói và viết.',
  },
  {
    level: 'HSK 7–9',
    words: `${fmt(VOCAB_LEVEL_COUNTS['HSK 7–9'])} từ (Cao cấp)`,
    desc: 'Bậc Cao cấp HSK 3.0 dành cho nghiên cứu học thuật, biên phiên dịch và chuyên ngành.',
  },
];

export function IntroSection({ onNavigate }: IntroSectionProps) {
  return (
    <section className="py-10 md:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 space-y-6">
        <p className="text-xs font-semibold text-emerald-800">
          Trang Chủ · Giới thiệu công cụ hỗ trợ tự học
        </p>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight max-w-3xl [text-wrap:balance]">
          Công cụ hỗ trợ tự học &amp; Kho tài liệu tra cứu tiếng Trung toàn diện
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
          Hán Ngữ Tự Học là bộ công cụ tra cứu và thực hành miễn phí giúp người
          học tiếng Trung tại Việt Nam chủ động rèn luyện mọi kỹ năng theo nhu
          cầu riêng: Phát âm chuẩn kèm âm thanh, 214 Bộ thủ chiết tự, Flashcard
          Từ vựng, Ngữ pháp &amp; trắc nghiệm, 11 tình huống Giao tiếp, Kho đề
          thi HSK cùng Cẩm nang văn hóa – Du lịch – Du học Trung Quốc.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <RouteLink
            route={{ tab: 'phat-am', pronunciationTab: 'phu-am' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>Bắt đầu từ Phát âm</span>
          </RouteLink>
          <RouteLink
            route={{ tab: 'trang-chu' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
          >
            <span>Xem sơ đồ 11 chuyên mục</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </RouteLink>
        </div>
      </div>

      {/* 3 Pillars */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-bold text-lg text-slate-900">
            Học liệu chuẩn hóa HSK 3.0 (Cấp 1–9)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Phân chia rõ ràng 11.084 từ vựng theo khung năng lực HSK 3.0 (Sơ cấp
            1–3, Trung cấp 4–6, Cao cấp 7–9), tích hợp tập viết bút thuận và
            bật/tắt Pinyin toàn trang.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <Compass className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-bold text-lg text-slate-900">
            Gắn liền thực tế đời sống
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Bao gồm 11 bộ hội thoại giao tiếp &amp; du lịch thiết yếu (Xã giao
            WeChat, Khách sạn, Sân bay, Ăn uống, Hỏi đường, Taxi, Hỏi giá, Đổi
            tiền, Khám bệnh, Phỏng vấn) cùng hướng dẫn tự nộp Visa và dự trù chi
            phí tự túc.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-bold text-lg text-slate-900">
            Thông tin Du học &amp; Học bổng
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Tổng hợp điều kiện học bổng CSC, CIS (Khổng Tử), học bổng tỉnh,
            thông tin hệ Du học tiếng 1 kỳ – 1 năm và các ứng dụng thiết yếu khi
            sang Trung Quốc.
          </p>
        </div>
      </div>

      {/* HSK Table */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Chuẩn năng lực HSK 3.0 (Cấp 1–9)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Tham khảo yêu cầu từ vựng theo khung năng lực HSK 3.0 mới để chọn
            đúng cấp độ ôn luyện Flashcard, tập viết chữ Hán và đề thi thử phù
            hợp.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HSK_OVERVIEW.map((item) => (
            <RouteLink
              key={item.level}
              route={{ tab: 'tu-vung', vocabLevel: item.level }}
              onNavigate={onNavigate}
              className="block text-left p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-700 transition-colors space-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-800 text-sm">
                  {item.level}
                </span>
                <span className="font-mono tabular-nums text-xs font-semibold text-amber-700">
                  {item.words}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </RouteLink>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
          <CheckCircle2
            className="w-4 h-4 text-emerald-700 shrink-0"
            aria-hidden="true"
          />
          <span>
            Mẹo: Bấm nút &quot;Pinyin: Bật / Ẩn&quot; ở góc trên bên phải để
            chuyển đổi chế độ luyện đọc chữ Hán bất cứ lúc nào.
          </span>
        </div>
      </div>

      {/* E-E-A-T Editorial Standards & Transparency */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
          Tiêu chuẩn biên soạn &amp; Cam kết minh bạch (tailieutuhoctiengtrung.com)
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Mọi học liệu tại Hán Ngữ Tự Học đều được kiểm tra chuẩn chữ Hán Giản
          thể, thanh điệu Pinyin, thứ tự nét bút thuận và nghĩa tiếng Việt sát
          ngữ cảnh thực tế. Website vận hành phi lợi nhuận cho người tự học,
          không yêu cầu đăng ký tài khoản và luôn tiếp nhận góp ý sửa lỗi trực
          tiếp từ cộng đồng.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
          <RouteLink
            route={{ tab: 'lien-he' }}
            onNavigate={onNavigate}
            className="text-emerald-800 hover:underline underline-offset-4"
          >
            Liên hệ đội ngũ biên tập →
          </RouteLink>
          <RouteLink
            route={{ tab: 'chinh-sach-bao-mat' }}
            onNavigate={onNavigate}
            className="text-emerald-800 hover:underline underline-offset-4"
          >
            Chính sách bảo mật →
          </RouteLink>
          <RouteLink
            route={{ tab: 'dieu-khoan-su-dung' }}
            onNavigate={onNavigate}
            className="text-emerald-800 hover:underline underline-offset-4"
          >
            Điều khoản &amp; Bản quyền →
          </RouteLink>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
