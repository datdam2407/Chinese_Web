import {
  CheckCircle2,
  FileText,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { RouteLink } from '../../components/ui/RouteLink';
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from '../../config/site';
import { useToast } from '../../hooks/useToast';
import type { RouteSelection } from '../../types/learning';

interface LegalPageProps {
  onNavigate: (route: RouteSelection) => void;
}

const LAST_UPDATED = '08/12/2026';

export function PrivacyPolicySection({ onNavigate }: LegalPageProps) {
  return (
    <article className="py-10 md:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 space-y-6">
        <div className="space-y-2 pb-5 border-b border-slate-100">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Chính sách bảo mật · Cập nhật lần cuối: {LAST_UPDATED}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Chính sách bảo mật thông tin ({SITE_DOMAIN})
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {SITE_NAME} ({SITE_DOMAIN}) tôn trọng và cam kết bảo vệ quyền riêng
            tư của người học. Tài liệu này giải thích rõ những loại dữ liệu nào
            được sử dụng khi bạn truy cập website và cách bạn kiểm soát hoàn
            toàn dữ liệu của mình.
          </p>
        </div>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            1. Dữ liệu học tập lưu trữ cục bộ (Local Storage)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Website hoạt động hoàn toàn miễn phí và{' '}
            <strong>không yêu cầu đăng ký tài khoản hay mật khẩu</strong>. Toàn
            bộ tiến độ học cá nhân — bao gồm danh sách từ vựng đã thuộc, từ cần
            ôn lại, trạng thái bật/tắt phiên âm Pinyin, giọng đọc và tốc độ phát
            âm — chỉ được lưu trực tiếp trong trình duyệt của bạn thông qua{' '}
            <code className="text-xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">
              localStorage
            </code>{' '}
            và không bao giờ được gửi về máy chủ của chúng tôi.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            2. Cookie, Google AdSense và dịch vụ phân tích bên thứ ba
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Để duy trì máy chủ và cung cấp học liệu miễn phí lâu dài,{' '}
            <strong>{SITE_DOMAIN}</strong> có thể hiển thị quảng cáo thông qua{' '}
            <strong>Google AdSense</strong> và đo lường hiệu năng truy cập ẩn
            danh:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
            <li>
              Các nhà cung cấp bên thứ ba, bao gồm Google, sử dụng cookie (như
              cookie quảng cáo của Google / DoubleClick) để phân phối quảng cáo
              dựa trên các lần truy cập trước đây của người dùng vào{' '}
              {SITE_DOMAIN} hoặc các trang web khác.
            </li>
            <li>
              Việc Google sử dụng cookie quảng cáo cho phép Google và đối tác
              hiển thị quảng cáo phù hợp với nhu cầu học tập của bạn.
            </li>
            <li>
              Bạn có thể tắt hoàn toàn quảng cáo được cá nhân hóa bất kỳ lúc nào
              tại{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-800 font-semibold hover:underline underline-offset-4"
              >
                Cài đặt quảng cáo của Google (Google Ad Settings)
              </a>{' '}
              hoặc thông qua{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-800 font-semibold hover:underline underline-offset-4"
              >
                aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            3. Tài nguyên ngoài (Phát âm, Nét chữ &amp; Phông chữ)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Để hiển thị chuẩn chữ Hán, nét bút thuận động và giọng đọc tiếng
            Trung bản xứ, trình duyệt có thể tải phông chữ từ Google Fonts, dữ
            liệu vector nét chữ từ jsDelivr CDN và âm thanh MP3 qua cổng phát âm
            tích hợp. Các yêu cầu này không thu thập thông tin định danh cá nhân
            của bạn.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            4. Quyền của người dùng &amp; Liên hệ bảo mật
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Bạn có thể xóa sạch toàn bộ dữ liệu học tập bất kỳ lúc nào bằng chức
            năng xóa dữ liệu trang web trên trình duyệt. Nếu có câu hỏi về quyền
            riêng tư hoặc cookie, vui lòng gửi email về{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-emerald-800 font-semibold hover:underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            hoặc truy cập{' '}
            <RouteLink
              route={{ tab: 'lien-he' }}
              onNavigate={onNavigate}
              className="text-emerald-800 font-semibold hover:underline underline-offset-4"
            >
              trang Liên hệ
            </RouteLink>
            .
          </p>
        </section>
      </div>
    </article>
  );
}

export function TermsOfServiceSection({ onNavigate }: LegalPageProps) {
  return (
    <article className="py-10 md:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 space-y-6">
        <div className="space-y-2 pb-5 border-b border-slate-100">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Điều khoản sử dụng · Cập nhật lần cuối: {LAST_UPDATED}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Điều khoản sử dụng &amp; Chính sách bản quyền
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Khi truy cập và sử dụng học liệu tại <strong>{SITE_DOMAIN}</strong>,
            bạn đồng ý tuân thủ các quy định sử dụng minh bạch dưới đây.
          </p>
        </div>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            1. Phạm vi sử dụng học liệu
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Toàn bộ công cụ tra cứu từ vựng HSK 3.0, bảng tập viết bút thuận
            tương tác, Flashcard, 214 bộ thủ, ngữ pháp, hội thoại và bài trắc
            nghiệm trên {SITE_NAME} được xây dựng nhằm phục vụ mục đích{' '}
            <strong>tự học cá nhân và tham khảo giáo dục phi thương mại</strong>
            . Nghiêm cấm hành vi sao chép hàng loạt dữ liệu tự động (scraping)
            hoặc kinh doanh lại nội dung khi chưa có sự đồng ý bằng văn bản.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            2. Miễn trừ trách nhiệm học thuật
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {SITE_NAME} là nền tảng tự học độc lập của cộng đồng, không đại diện
            và không trực thuộc CTI (Chinese Testing International) hay bất kỳ
            nhà xuất bản giáo trình nào. Các thông tin về khung năng lực HSK
            3.0, học bổng du học hay thủ tục visa du lịch luôn được cập nhật
            thận trọng, tuy nhiên người học nên đối chiếu lại thông báo mới nhất
            từ cơ quan tổ chức thi hoặc đại sứ quán trước khi đăng ký chính
            thức.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-bold text-slate-900">
            3. Tôn trọng bản quyền &amp; Quy trình gỡ bỏ (DMCA)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Chúng tôi luôn tôn trọng quyền sở hữu trí tuệ của các tác giả và nhà
            xuất bản. Nếu bạn là chủ sở hữu bản quyền và phát hiện bất kỳ nội
            dung, ví dụ hay liên kết tài liệu tham khảo nào trên {SITE_DOMAIN}{' '}
            cần chỉnh sửa hoặc gỡ bỏ, xin vui lòng gửi thông báo kèm đường dẫn
            cụ thể tới{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-emerald-800 font-semibold hover:underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            . Đội ngũ quản trị sẽ xác minh và xử lý triệt để trong vòng{' '}
            <strong>24–48 giờ làm việc</strong>.
          </p>
        </section>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold">
          <RouteLink
            route={{ tab: 'chinh-sach-bao-mat' }}
            onNavigate={onNavigate}
            className="text-emerald-800 hover:underline underline-offset-4"
          >
            Xem Chính sách bảo mật →
          </RouteLink>
          <RouteLink
            route={{ tab: 'lien-he' }}
            onNavigate={onNavigate}
            className="text-emerald-800 hover:underline underline-offset-4"
          >
            Gửi yêu cầu qua trang Liên hệ →
          </RouteLink>
        </div>
      </div>
    </article>
  );
}

export function ContactSection({ onNavigate }: LegalPageProps) {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Báo lỗi từ vựng / Pinyin / Phát âm');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const subject = `[${SITE_NAME}] ${topic}${name.trim() ? ` — ${name.trim()}` : ''}`;
    const body = [
      `Họ tên: ${name.trim() || 'Người học ẩn danh'}`,
      `Email phản hồi: ${email.trim() || 'Không cung cấp'}`,
      `Chủ đề: ${topic}`,
      '',
      trimmedMessage,
    ].join('\n');

    setSubmitted(true);
    showToast(`Đã chuẩn bị email gửi tới ${CONTACT_EMAIL}.`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="py-10 md:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Info Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Liên hệ &amp; Tiếp nhận góp ý</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Liên hệ đội ngũ {SITE_NAME}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Chúng tôi luôn trân trọng mọi góp ý về nghĩa tiếng Việt, thanh
              điệu Pinyin, nét bút thuận, đề xuất chuyên mục mới cũng như các
              vấn đề bản quyền.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 text-sm">
            <div className="font-bold text-emerald-900">
              Email quản trị chính thức
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 break-all"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="text-xs text-slate-600">
              Thời gian phản hồi dự kiến: 24–48 giờ làm việc.
            </p>
          </div>

          <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <p className="font-semibold text-slate-800">
              Các thông tin pháp lý liên quan:
            </p>
            <div className="flex flex-wrap gap-3">
              <RouteLink
                route={{ tab: 'gioi-thieu' }}
                onNavigate={onNavigate}
                className="text-emerald-800 font-semibold hover:underline underline-offset-4"
              >
                Giới thiệu nền tảng
              </RouteLink>
              <RouteLink
                route={{ tab: 'chinh-sach-bao-mat' }}
                onNavigate={onNavigate}
                className="text-emerald-800 font-semibold hover:underline underline-offset-4"
              >
                Chính sách bảo mật
              </RouteLink>
              <RouteLink
                route={{ tab: 'dieu-khoan-su-dung' }}
                onNavigate={onNavigate}
                className="text-emerald-800 font-semibold hover:underline underline-offset-4"
              >
                Điều khoản &amp; Bản quyền
              </RouteLink>
            </div>
          </div>
        </div>

        {/* Right Feedback Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Gửi góp ý hoặc báo lỗi học liệu
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Biểu mẫu sẽ mở sẵn ứng dụng email của bạn với tiêu đề và nội dung
              được định dạng rõ ràng.
            </p>
          </div>

          {submitted && (
            <div
              role="status"
              className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <CheckCircle2
                className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Nội dung đã sẵn sàng gửi về{' '}
                <strong className="font-mono">{CONTACT_EMAIL}</strong>. Nếu ứng
                dụng email không tự mở, bạn có thể gửi trực tiếp đến địa chỉ
                trên.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Họ tên của bạn
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email để nhận phản hồi
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-slate-700"
              >
                Chủ đề liên hệ
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white"
              >
                <option value="Báo lỗi từ vựng / Pinyin / Phát âm">
                  Báo lỗi từ vựng / Pinyin / Phát âm
                </option>
                <option value="Đề xuất thêm tính năng & bài học">
                  Đề xuất thêm tính năng &amp; bài học
                </option>
                <option value="Yêu cầu bản quyền (DMCA)">
                  Yêu cầu bản quyền (DMCA)
                </option>
                <option value="Hợp tác giáo dục & Quảng cáo">
                  Hợp tác giáo dục &amp; Quảng cáo
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-700"
              >
                Nội dung chi tiết <span className="text-rose-600">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Vui lòng ghi rõ trang, từ vựng hoặc nội dung bạn muốn phản hồi..."
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:bg-white resize-y"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Gửi liên hệ qua Email</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
