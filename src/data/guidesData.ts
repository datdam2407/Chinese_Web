export interface VisaStep {
  step: string;
  title: string;
  desc: string;
}

export const VISA_STEPS: VisaStep[] = [
  {
    step: '01.',
    title: 'Chuẩn bị hồ sơ cá nhân & lịch trình',
    desc: 'Hộ chiếu gốc còn hạn tối thiểu 6 tháng, ảnh thẻ 4x6cm nền trắng (không đeo kính, lộ rõ trán và tai), xác nhận đặt vé máy bay khứ hồi và đặt phòng khách sạn (có thể dùng đặt phòng hủy miễn phí).',
  },
  {
    step: '02.',
    title: 'Điền tờ khai trực tuyến trên cổng CVASC',
    desc: 'Truy cập trang web Trung tâm Dịch vụ Thị thực Trung Quốc (visaforchina.cn), chọn chi nhánh Hà Nội, Đà Nẵng hoặc TP.HCM tùy theo hộ khẩu/nơi cư trú để điền đơn và tải ảnh lên hệ thống.',
  },
  {
    step: '03.',
    title: 'Đặt lịch hẹn & nộp hồ sơ trực tiếp',
    desc: 'In đơn khai có mã vạch, mang toàn bộ bản gốc và bản sao ra Trung tâm tiếp nhận thị thực theo lịch hẹn, thực hiện lấy dấu vân tay sinh trắc học và đóng phí dịch vụ.',
  },
  {
    step: '04.',
    title: 'Nhận kết quả Visa (4–5 ngày làm việc)',
    desc: 'Mang giấy hẹn đến nhận lại hộ chiếu có dán thị thực L (du lịch) và thanh toán lệ phí dán tem theo quy định hiện hành.',
  },
];

export const VISA_CHECKLIST: string[] = [
  'Hộ chiếu gốc còn hạn trên 6 tháng và còn ít nhất 2 trang trống',
  'Bản photo trang thông tin hộ chiếu và các trang visa cũ (nếu có)',
  'Bản photo CCCD / Căn cước công dân hai mặt',
  '2 ảnh thẻ 3.3 x 4.8 cm hoặc 4 x 6 cm nền trắng mới chụp trong 6 tháng',
  'Tờ khai xin cấp thị thực đã điền online và in ra ký tên',
  'Xác nhận đặt phòng khách sạn khớp với ngày nhập cảnh và xuất cảnh',
  'Xác nhận đặt vé máy bay khứ hồi & lịch trình tham quan chi tiết bằng tiếng Anh/Trung',
  'Giấy chứng minh tài chính hoặc xác nhận công việc (nếu nộp lần đầu)',
];

export interface CostDestinationPreset {
  id: string;
  city: string;
  flightRoundTripVnd: number;
  hotelPerNightVnd: number;
  foodPerDayVnd: number;
  transportAndTicketsPerDayVnd: number;
  note: string;
}

export const COST_PRESETS: CostDestinationPreset[] = [
  {
    id: 'beijing-shanghai',
    city: 'Bắc Kinh – Thượng Hải (Tuyến cổ điển)',
    flightRoundTripVnd: 7500000,
    hotelPerNightVnd: 1100000,
    foodPerDayVnd: 550000,
    transportAndTicketsPerDayVnd: 650000,
    note: 'Chi phí lưu trú và vé tham quan (Cố Cung, Vạn Lý Trường Thành, Disneyland) cao hơn mặt bằng chung.',
  },
  {
    id: 'chengdu-chongqing',
    city: 'Thành Đô – Trùng Khánh (Ẩm thực & Gấu trúc)',
    flightRoundTripVnd: 6800000,
    hotelPerNightVnd: 800000,
    foodPerDayVnd: 450000,
    transportAndTicketsPerDayVnd: 500000,
    note: 'Đồ ăn ngon và giá cả rất dễ chịu, di chuyển tàu cao tốc giữa hai thành phố chỉ mất khoảng 1,5 giờ.',
  },
  {
    id: 'yunnan',
    city: 'Côn Minh – Đại Lý – Lệ Giang (Vân Nam)',
    flightRoundTripVnd: 6200000,
    hotelPerNightVnd: 750000,
    foodPerDayVnd: 400000,
    transportAndTicketsPerDayVnd: 600000,
    note: 'Phù hợp đi quanh năm, vé cáp treo Ngọc Long Tuyết Sơn chiếm phần lớn ngân sách tham quan.',
  },
];

export interface TravelSeason {
  season: string;
  months: string;
  rating: string;
  highlights: string;
  caution: string;
}

export const TRAVEL_SEASONS: TravelSeason[] = [
  {
    season: 'Mùa Xuân (Tháng 3 – Tháng 5)',
    months: 'Tháng 3 – 5',
    rating: 'Lý tưởng nhất',
    highlights:
      'Khí hậu mát mẻ, hoa đào và hoa anh đào nở rộ tại Vũ Hán, Vô Tích, Hàng Châu, Côn Minh.',
    caution:
      'Tránh kỳ nghỉ Quốc tế Lao động (1/5 – 5/5) vì các điểm du lịch nội địa cực kỳ đông đúc.',
  },
  {
    season: 'Mùa Hạ (Tháng 6 – Tháng 8)',
    months: 'Tháng 6 – 8',
    rating: 'Cao điểm nghỉ hè',
    highlights:
      'Thích hợp đi các vùng cao nguyên mát mẻ như Tân Cương, Thanh Hải, Nội Mông, Cửu Trại Câu.',
    caution:
      'Bắc Kinh, Thượng Hải, Trùng Khánh nắng nóng cao điểm; lượng khách gia đình và học sinh đi du lịch rất lớn.',
  },
  {
    season: 'Mùa Thu (Tháng 9 – Tháng 11)',
    months: 'Tháng 9 – 11',
    rating: 'Đẹp nhất năm',
    highlights:
      'Trời trong xanh, lá phong đỏ và ngân hạnh vàng rực tại Bắc Kinh, Tô Châu, Cửu Trại Câu, Tân Cương.',
    caution:
      'Tuần lễ vàng Quốc khánh (1/10 – 7/10) giá vé tàu, phòng khách sạn tăng gấp 2–3 lần và rất khó săn vé vào điểm tham quan.',
  },
  {
    season: 'Mùa Đông (Tháng 12 – Tháng 2)',
    months: 'Tháng 12 – 2',
    rating: 'Săn tuyết & Giá tốt',
    highlights:
      'Lễ hội Băng Đăng Cáp Nhĩ Tân, trượt tuyết tại Yabuli hoặc ngắm tuyết rơi cổ trấn Lệ Giang.',
    caution:
      'Dịp Xuân Vận (Tết Nguyên Đán) hầu hết cửa hàng nhỏ đóng cửa và vé tàu cao tốc toàn quốc quá tải.',
  },
];

export interface ScholarshipItem {
  name: string;
  sponsor: string;
  coverage: string;
  requirement: string;
}

export const SCHOLARSHIPS: ScholarshipItem[] = [
  {
    name: 'Học bổng Chính phủ Trung Quốc (CSC)',
    sponsor: 'Bộ Giáo dục Trung Quốc',
    coverage: 'Miễn 100% học phí, ký túc xá, bảo hiểm và trợ cấp 2.500–3.500 RMB/tháng.',
    requirement: 'GPA từ 7.5–8.0+, HSK 4 (vào thẳng) hoặc học 1 năm tiếng, thư giới thiệu & kế hoạch học tập.',
  },
  {
    name: 'Học bổng Giáo viên Tiếng Trung Quốc tế (CIS / Khổng Tử)',
    sponsor: 'Trung tâm Hợp tác Giao lưu Ngôn ngữ (CLEC)',
    coverage: 'Miễn học phí, chỗ ở ký túc xá, bảo hiểm và trợ cấp từ 2.500 RMB/tháng.',
    requirement: 'Thi chứng chỉ HSK & HSKK theo từng hệ (1 kỳ, 1 năm tiếng, Đại học hoặc Thạc sĩ Hán ngữ).',
  },
  {
    name: 'Học bổng Chính quyền Tỉnh & Thành phố',
    sponsor: 'Chính quyền Bắc Kinh, Thượng Hải, Chiết Giang, Tứ Xuyên…',
    coverage: 'Miễn toàn phần hoặc bán phần học phí (tùy từng tỉnh cấp theo năm học).',
    requirement: 'Điểm học tập khá giỏi, HSK 4 trở lên đối với hệ chuyên ngành bằng tiếng Trung.',
  },
];

export interface ChinaEssentialApp {
  name: string;
  cnName: string;
  role: string;
  desc: string;
}

export const CHINA_ESSENTIAL_APPS: ChinaEssentialApp[] = [
  {
    name: 'WeChat',
    cnName: '微信',
    role: 'Liên lạc & Thanh toán',
    desc: 'Ứng dụng nhắn tin, nhận thông báo lớp học/trường đại học và quét mã thanh toán WeChat Pay thiết yếu nhất tại Trung Quốc.',
  },
  {
    name: 'Alipay',
    cnName: '支付宝',
    role: 'Ví điện tử & Giao thông',
    desc: 'Thanh toán không tiền mặt liên kết thẻ quốc tế, quét mã đi tàu điện ngầm/xe buýt, gọi xe Didi và nạp tiền điện thoại.',
  },
  {
    name: 'QQ',
    cnName: '腾讯QQ',
    role: 'Trao đổi học tập',
    desc: 'Phổ biến trong môi trường đại học Trung Quốc để lập nhóm lớp, gửi tài liệu dung lượng lớn và trao đổi trực tiếp với giảng viên.',
  },
  {
    name: 'Baidu / Baidu Map',
    cnName: '百度 / 百度地图',
    role: 'Tìm kiếm & Bản đồ',
    desc: 'Công cụ tìm kiếm thông tin học thuật, tra đường tàu điện ngầm, bến xe buýt và chỉ đường đi bộ chính xác nội địa.',
  },
  {
    name: 'Taobao',
    cnName: '淘宝',
    role: 'Mua sắm trực tuyến',
    desc: 'Sàn thương mại điện tử lớn nhất để mua sách vở, đồ dùng ký túc xá và sinh hoạt hằng ngày giao tận cổng trường.',
  },
  {
    name: 'Meituan',
    cnName: '美团',
    role: 'Đặt đồ ăn & Dịch vụ',
    desc: 'Đặt cơm giao tận nơi (外卖), mua vé xem phim, đặt vé tham quan và săn ưu đãi ăn uống địa phương.',
  },
  {
    name: 'Qunar / Trip.com',
    cnName: '去哪儿旅行',
    role: 'Vé tàu & Khách sạn',
    desc: 'Đặt vé tàu cao tốc nội địa, vé máy bay và phòng khách sạn tiện lợi khi đi du lịch giữa các tỉnh.',
  },
  {
    name: 'Weibo & Xiaohongshu',
    cnName: '微博 · 小红书',
    role: 'Tin tức & Mạng xã hội',
    desc: 'Theo dõi xu hướng văn hóa giới trẻ, đọc bài chia sẻ đời sống ngắn bằng tiếng Trung hiện đại rất tốt cho luyện đọc.',
  },
];
