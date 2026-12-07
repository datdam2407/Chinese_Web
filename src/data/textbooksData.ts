import type { TextbookItem } from '../types/learning';

export const TEXTBOOKS_DATA: TextbookItem[] = [
  {
    id: 'giao-trinh-han-ngu',
    title: 'Giáo Trình Hán Ngữ',
    shortDesc: 'Bộ giáo trình 6 quyển kinh điển nhất dành cho người Việt tự học.',
    publisher: 'ĐH Ngôn ngữ Bắc Kinh (Phiên bản mới)',
    levelRange: 'Sơ cấp → Cao cấp (HSK 1–5)',
    audience: 'Người mới bắt đầu từ con số 0, người tự học bài bản 4 kỹ năng',
    overview:
      'Giáo Trình Hán Ngữ (bộ 6 quyển) là tài liệu nền tảng phổ biến nhất tại các trường đại học và trung tâm tiếng Trung ở Việt Nam. Bài học được thiết kế khoa học từ ngữ âm, chữ Hán, bài khóa hội thoại đến chú thích ngữ pháp và bài tập viết chữ.',
    highlights: [
      'Đi rất chắc từ phát âm Pinyin và quy tắc viết nét chữ Hán ở Tập 1.',
      'Giải thích ngữ pháp tiếng Việt chi tiết, dễ hiểu cho người tự học.',
      'Hệ thống bài tập thay thế, điền từ, sửa câu sai giúp nhớ lâu.',
    ],
    volumes: [
      { label: 'Quyển 1 (Tập 1 - Thượng)', lessons: 'Bài 1 – 15', target: 'Ngữ âm chuẩn & HSK 1' },
      { label: 'Quyển 2 (Tập 1 - Hạ)', lessons: 'Bài 16 – 30', target: 'Giao tiếp cơ bản & HSK 2' },
      { label: 'Quyển 3 (Tập 2 - Thượng)', lessons: 'Bài 1 – 10', target: 'Ngữ pháp câu phức & HSK 3' },
      { label: 'Quyển 4 (Tập 2 - Hạ)', lessons: 'Bài 11 – 20', target: 'Đọc hiểu trung cấp & HSK 4' },
      { label: 'Quyển 5 & 6 (Tập 3)', lessons: '26 bài chuyên sâu', target: 'Văn viết & HSK 5' },
    ],
    samples: [
      {
        cn: '你学习汉语多长时间了？',
        py: 'Nǐ xuéxí Hànyǔ duō cháng shíjiān le?',
        vi: 'Bạn học tiếng Trung bao lâu rồi?',
        note: 'Mẫu câu hỏi thời lượng hành động (Quyển 2)',
      },
      {
        cn: '虽然汉字很难，但是很有意思。',
        py: 'Suīrán Hànzì hěn nán, dànshì hěn yǒuyìsi.',
        vi: 'Tuy chữ Hán rất khó nhưng rất thú vị.',
        note: 'Liên từ nhượng bộ cơ bản (Quyển 2)',
      },
    ],
  },
  {
    id: 'hsk-standard-course',
    title: 'HSK Standard Course',
    shortDesc: 'Giáo trình chuẩn luyện thi HSK 1–6 do Hanban biên soạn.',
    publisher: 'NXB ĐH Ngôn ngữ Bắc Kinh & Hanban',
    levelRange: 'HSK 1 → HSK 6',
    audience: 'Người học có mục tiêu thi chứng chỉ HSK hoặc săn học bổng Du học',
    overview:
      'HSK Standard Course (Giáo trình chuẩn HSK) được biên soạn dựa trên đề cương kỳ thi HSK mới nhất. Mỗi cấp độ tương ứng sát 100% lượng từ vựng, chủ điểm ngữ pháp và dạng bài thi thực tế.',
    highlights: [
      'Từ vựng và chủ đề bài khóa bám sát trực tiếp đề thi thật HSK 1–6.',
      'Mỗi quyển đều có sách bài tập (Workbook) mô phỏng đúng format phòng thi.',
      'Giáo trình ngắn gọn, sinh động, ít hàn lâm, phù hợp ôn thi cấp tốc.',
    ],
    volumes: [
      { label: 'HSK 1 Standard Course', lessons: '15 bài · 150 từ', target: 'Đạt HSK 1' },
      { label: 'HSK 2 Standard Course', lessons: '15 bài · 300 từ', target: 'Đạt HSK 2' },
      { label: 'HSK 3 Standard Course', lessons: '20 bài · 600 từ', target: 'Đạt HSK 3' },
      { label: 'HSK 4 (Thượng & Hạ)', lessons: '20 bài · 1.200 từ', target: 'Đạt HSK 4' },
      { label: 'HSK 5 & 6 (Thượng & Hạ)', lessons: '36–40 bài/cấp', target: 'Đạt HSK 5–6' },
    ],
    samples: [
      {
        cn: '只有坚持不懈，才能取得好成绩。',
        py: 'Zhǐyǒu jiānchí búxiè, cái néng qǔdé hǎo chéngjì.',
        vi: 'Chỉ có kiên trì không ngừng mới có thể đạt được thành tích tốt.',
        note: 'Trọng điểm HSK 4 Standard Course',
      },
      {
        cn: '不管工作多忙，他每天都坚持锻炼身体。',
        py: 'Bùguǎn gōngzuò duō máng, tā měitiān dōu jiānchí duànliàn shēntǐ.',
        vi: 'Bất kể công việc bận rộn đến đâu, anh ấy mỗi ngày đều kiên trì rèn luyện sức khỏe.',
        note: 'Cấu trúc 不管…都… (HSK 4)',
      },
    ],
  },
  {
    id: 'boya-chinese',
    title: 'Boya Chinese',
    shortDesc: 'Giáo trình Bác Nhã chuyên sâu từ vựng học thuật và văn viết.',
    publisher: 'NXB Đại học Bắc Kinh',
    levelRange: 'Sơ cấp → Cao cấp (HSK 1–6+)',
    audience: 'Sinh viên chuyên ngữ hoặc người muốn nâng cao kỹ năng đọc – viết',
    overview:
      'Boya Chinese (Giáo trình Bác Nhã) nổi tiếng với lượng từ vựng phong phú, văn phong tự nhiên mang đậm văn hóa Trung Hoa. Rất phù hợp để chuyển tiếp từ trình độ trung cấp lên cao cấp.',
    highlights: [
      'Bài đọc dài, giàu nội dung văn hóa, xã hội và tư duy ngôn ngữ.',
      'Phân biệt cặp từ gần nghĩa cực kỳ chi tiết ở các tập Trung và Cao cấp.',
      'Giúp mở rộng vốn từ vượt khung giáo trình thông thường.',
    ],
    volumes: [
      { label: 'Boya Sơ cấp 1 & 2', lessons: '55 bài', target: 'Tương đương HSK 1–3' },
      { label: 'Boya Trung cấp Tăng tốc 1 & 2', lessons: '32 bài', target: 'Tương đương HSK 4–5' },
      { label: 'Boya Cao cấp 1, 2 & 3', lessons: '45 bài', target: 'Tương đương HSK 6+' },
    ],
    samples: [
      {
        cn: '读书不仅能丰富知识，还能开阔眼界。',
        py: 'Dúshū bùjǐn néng fēngfù zhīshi, hái néng kāikuò yǎnjiè.',
        vi: 'Đọc sách không chỉ làm phong phú kiến thức mà còn mở rộng tầm nhìn.',
        note: 'Văn phong đọc hiểu Boya Trung cấp',
      },
      {
        cn: '面对生活中的挫折，我们要保持乐观的心态。',
        py: 'Miànduì shēnghuó zhōng de cuòzhé, wǒmen yào bǎochí lèguān de xīntài.',
        vi: 'Đối mặt với trắc trở trong cuộc sống, chúng ta cần giữ tâm thế lạc quan.',
        note: 'Từ vựng trung-cao cấp: 挫折, 心态',
      },
    ],
  },
  {
    id: 'tieng-trung-thuong-mai',
    title: 'Tiếng Trung Thương Mại',
    shortDesc: 'Giao tiếp đàm phán, xuất nhập khẩu, báo giá và hợp đồng kinh doanh.',
    publisher: 'Chuyên ngành Kinh tế & Thương mại (BCT)',
    levelRange: 'Trung cấp (Từ HSK 3 trở lên)',
    audience: 'Nhân viên kinh doanh, mua hàng (Purchasing), xuất nhập khẩu, phiên dịch',
    overview:
      'Tập trung vào các tình huống thương mại thực tế với đối tác Trung Quốc: giới thiệu công ty, hỏi giá, thương lượng điều khoản thanh toán (T/T, L/C), đóng gói vận chuyển và xử lý khiếu nại hàng hóa.',
    highlights: [
      'Cung cấp đầy đủ thuật ngữ ngoại thương: FOB, CIF, MOQ, hóa đơn, vận đơn.',
      'Mẫu câu đàm phán lịch sự nhưng dứt khoát khi thương lượng giá cả.',
      'Ứng dụng ngay vào chat WeChat/Taobao/1688 và họp trực tuyến với nhà cung cấp.',
    ],
    volumes: [
      { label: 'Phần 1: Thiết lập quan hệ đối tác', lessons: '8 chuyên đề', target: 'Chào hỏi, trao danh thiếp, giới thiệu sản phẩm' },
      { label: 'Phần 2: Báo giá & Đàm phán', lessons: '10 chuyên đề', target: 'Hỏi giá, chiết khấu, điều kiện giao hàng' },
      { label: 'Phần 3: Ký kết & Hậu mãi', lessons: '8 chuyên đề', target: 'Hợp đồng, thanh toán, kiểm hàng & khiếu nại' },
    ],
    samples: [
      {
        cn: '请问你们的最低起订量（MOQ）是多少？',
        py: 'Qǐngwèn nǐmen de zuìdī qǐdìngliàng shì duōshao?',
        vi: 'Xin hỏi số lượng đặt hàng tối thiểu (MOQ) bên bạn là bao nhiêu?',
        note: 'Thuật ngữ: 起订量 (số lượng đặt tối thiểu)',
      },
      {
        cn: '如果订购数量超过五千件，单价可以优惠吗？',
        py: 'Rúguǒ dìnggòu shùliàng chāoguò wǔqiān jiàn, dānjià kěyǐ yōuhuì ma?',
        vi: 'Nếu số lượng đặt hàng vượt quá 5.000 chiếc thì đơn giá có thể ưu đãi không?',
        note: 'Mẫu câu thương lượng chiết khấu',
      },
    ],
  },
  {
    id: '301-cau-dam-thoai',
    title: '301 Câu Đàm Thoại Tiếng Trung',
    shortDesc: 'Giáo trình phản xạ giao tiếp cấp tốc qua 301 mẫu câu thông dụng.',
    publisher: 'NXB Đại học Ngôn ngữ Bắc Kinh',
    levelRange: 'Sơ cấp (HSK 1–2)',
    audience: 'Người đi làm bận rộn, người chuẩn bị đi du lịch hoặc giao tiếp nhanh',
    overview:
      '301 Câu Đàm Thoại Tiếng Trung gồm 40 bài học ngắn gọn xoay quanh các tình huống sinh hoạt hằng ngày. Điểm mạnh của sách là giúp người học nói được câu hoàn chỉnh ngay trong tuần đầu tiên.',
    highlights: [
      'Mỗi bài chỉ 6–10 mẫu câu cốt lõi, cực kỳ dễ nhớ và thực hành ngay.',
      'Có phần luyện thay thế từ vựng giúp tự ghép hàng trăm câu mới.',
      'Tối ưu thời gian cho người ưu tiên nghe – nói hơn học thuật.',
    ],
    volumes: [
      { label: 'Bài 1 – 15: Giao tiếp sinh hoạt', lessons: '15 bài', target: 'Chào hỏi, làm quen, thời gian, gia đình' },
      { label: 'Bài 16 – 30: Dịch vụ & Di chuyển', lessons: '15 bài', target: 'Mua sắm, ngân hàng, bưu điện, hỏi đường' },
      { label: 'Bài 31 – 40: Xã giao mở rộng', lessons: '10 bài', target: 'Thăm hỏi, sở thích, dự báo thời tiết, chia tay' },
    ],
    samples: [
      {
        cn: '请问，去飞机场怎么走？',
        py: 'Qǐngwèn, qù fēijīchǎng zěnme zǒu?',
        vi: 'Xin hỏi, đi ra sân bay đi như thế nào?',
        note: 'Mẫu câu hỏi đường kinh điển',
      },
      {
        cn: '好久不见，你最近工作忙不忙？',
        py: 'Hǎojiǔ bújiàn, nǐ zuìjìn gōngzuò máng bu máng?',
        vi: 'Lâu rồi không gặp, dạo này công việc của bạn có bận không?',
        note: 'Câu hỏi dạng chính phản (忙不忙)',
      },
    ],
  },
  {
    id: 'modern-chinese-grammar',
    title: 'Modern Chinese Grammar',
    shortDesc: 'Hệ thống ngữ pháp tiếng Trung hiện đại ứng dụng theo chức năng câu.',
    publisher: 'Tham khảo Ngữ pháp Chuẩn Quốc tế',
    levelRange: 'Trung cấp → Cao cấp (HSK 3–6)',
    audience: 'Người muốn hệ thống hóa ngữ pháp để viết luận, dịch thuật và thi HSK 5–6',
    overview:
      'Modern Chinese Grammar tiếp cận ngữ pháp tiếng Trung theo hai trục: Cấu trúc (trật tự từ, cụm danh từ, bổ ngữ) và Chức năng giao tiếp (so sánh, nhấn mạnh, giả định, phủ định).',
    highlights: [
      'Giải thích cặn kẽ vị trí của Trạng ngữ (thời gian, địa điểm) trước Động từ.',
      'Phân tích chi tiết 7 loại Bổ ngữ (kết quả, xu hướng, khả năng, trình độ...).',
      'So sánh sự khác nhau giữa 了 (le), 过 (guo), 着 (zhe) kèm lỗi sai thường gặp.',
    ],
    volumes: [
      { label: 'Part A: Structures', lessons: '16 chương', target: 'Cụm từ, trật tự câu, trợ từ động thái' },
      { label: 'Part B: Functions & Discourse', lessons: '18 chương', target: 'Diễn đạt nguyên nhân, điều kiện, nhượng bộ' },
    ],
    samples: [
      {
        cn: '他昨天在图书馆把那本词典找着了。',
        py: 'Tā zuótiān zài túshūguǎn bǎ nà běn cídiǎn zhǎozháo le.',
        vi: 'Hôm qua anh ấy đã tìm thấy cuốn từ điển đó ở thư viện rồi.',
        note: 'Kết hợp Thời gian + Địa điểm + Câu chữ 把 + Bổ ngữ kết quả 着',
      },
      {
        cn: '这间房间比那间宽敞得多。',
        py: 'Zhè jiān fángjiān bǐ nà jiān kuānchang de duō.',
        vi: 'Căn phòng này rộng rãi hơn nhiều so với căn kia.',
        note: 'So sánh hơn với mức độ chênh lệch lớn (…得多)',
      },
    ],
  },
  {
    id: 'tieng-trung-cong-xuong',
    title: 'Tiếng Trung Công Xưởng',
    shortDesc: 'Từ vựng và hội thoại chuyên ngành sản xuất, QC, kho vận và an toàn.',
    publisher: 'Chuyên ngành Sản xuất & Khu công nghiệp',
    levelRange: 'Cơ bản → Trung cấp thực hành',
    audience: 'Công nhân, tổ trưởng chuyền, nhân viên QC/QA, kỹ thuật viên, phiên dịch xưởng',
    overview:
      'Được biên soạn sát với thực tế vận hành tại các nhà máy vốn đầu tư Trung Quốc – Đài Loan ở Việt Nam: quy trình sản xuất, kiểm tra chất lượng (QC), báo cáo sản lượng, bảo trì máy móc và nội quy an toàn.',
    highlights: [
      'Đầy đủ thuật ngữ chuyền may, điện tử, cơ khí, ép nhựa và quản lý kho.',
      'Mẫu câu báo cáo lỗi sản phẩm (NG/OK), kiểm kê hàng tồn và giao ca.',
      'Giúp giao tiếp trực tiếp với quản lý, chủ quản người Trung Quốc ngay tại xưởng.',
    ],
    volumes: [
      { label: 'Chuyên đề 1: Quy định xưởng & An toàn', lessons: '6 bài', target: 'Chấm công, tăng ca, bảo hộ lao động, 5S' },
      { label: 'Chuyên đề 2: Quy trình sản xuất & Máy móc', lessons: '8 bài', target: 'Dây chuyền, nguyên liệu, sửa chữa thiết bị' },
      { label: 'Chuyên đề 3: Kiểm phẩm (QC) & Kho bãi', lessons: '8 bài', target: 'Hàng lỗi NG, xuất nhập kho, đóng gói giao hàng' },
    ],
    samples: [
      {
        cn: '这批货的不良率太高了，需要马上返工。',
        py: 'Zhè pī huò de bùliánglǜ tài gāo le, xūyào mǎshàng fǎngōng.',
        vi: 'Tỷ lệ hàng lỗi của lô hàng này cao quá, cần phải sửa lại (rework) ngay.',
        note: 'Thuật ngữ QC: 不良率 (tỷ lệ lỗi), 返工 (làm lại)',
      },
      {
        cn: '请大家戴好安全帽，注意机器操作安全。',
        py: 'Qǐng dàjiā dài hǎo ānquánmào, zhùyì jīqì cāozuò ānquán.',
        vi: 'Mọi người vui lòng đội mũ bảo hộ cẩn thận, chú ý an toàn vận hành máy móc.',
        note: 'Khẩu lệnh an toàn lao động tại phân xưởng',
      },
    ],
  },
];
