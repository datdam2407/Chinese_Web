import type { VocabItem } from '../../types/learning';

export type SceneCategory =
  | 'number'
  | 'color'
  | 'weather'
  | 'animal'
  | 'plant'
  | 'landscape'
  | 'food'
  | 'fruit'
  | 'drink'
  | 'family'
  | 'people'
  | 'love'
  | 'emotion_pos'
  | 'emotion_neg'
  | 'health'
  | 'body'
  | 'money'
  | 'shopping'
  | 'clothing'
  | 'home'
  | 'school'
  | 'work'
  | 'transport'
  | 'travel'
  | 'direction'
  | 'time'
  | 'sports'
  | 'music_art'
  | 'digital'
  | 'communication'
  | 'law'
  | 'science'
  | 'action'
  | 'quality'
  | 'grammar';

export type SceneSubVariant =
  | 'plane'
  | 'rain'
  | 'snow'
  | 'sun'
  | undefined;

export interface ResolvedSceneInfo {
  category: SceneCategory;
  labelVi: string;
  numberToken?: string;
  colorHex?: string;
  subVariant?: SceneSubVariant;
}

export const SCENE_LABELS_VI: Record<SceneCategory, string> = {
  number: 'Số đếm & Toán học',
  color: 'Màu sắc',
  weather: 'Thời tiết & Khí hậu',
  animal: 'Động vật',
  plant: 'Cây cối & Hoa lá',
  landscape: 'Thiên nhiên & Địa lý',
  food: 'Món ăn & Ẩm thực',
  fruit: 'Trái cây & Rau củ',
  drink: 'Đồ uống',
  family: 'Gia đình & Người thân',
  people: 'Con người & Nghề nghiệp',
  love: 'Tình cảm & Quan hệ',
  emotion_pos: 'Cảm xúc tích cực',
  emotion_neg: 'Cảm xúc & Lo âu',
  health: 'Sức khỏe & Y tế',
  body: 'Cơ thể người',
  money: 'Tài chính & Kinh tế',
  shopping: 'Mua sắm & Quà tặng',
  clothing: 'Trang phục',
  home: 'Nhà cửa & Nội thất',
  school: 'Học tập & Sách vở',
  work: 'Công việc & Văn phòng',
  transport: 'Phương tiện giao thông',
  travel: 'Du lịch & Địa điểm',
  direction: 'Phương hướng & Vị trí',
  time: 'Thời gian & Lịch trình',
  sports: 'Thể thao & Vận động',
  music_art: 'Âm nhạc & Nghệ thuật',
  digital: 'Công nghệ & Truyền thông',
  communication: 'Giao tiếp & Ngôn ngữ',
  law: 'Pháp luật & Xã hội',
  science: 'Khoa học & Kỹ thuật',
  action: 'Hành động',
  quality: 'Tính chất & Mô tả',
  grammar: 'Ngữ pháp & Cấu trúc',
};

function padViWords(text: string): string {
  // Preserve Vietnamese diacritics so "mưa" != "mua", "đỏ" != "đó", "cá" != "cả"
  const cleaned = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
  return ` ${cleaned} `;
}

function hasAnyWord(padded: string, keywords: readonly string[]): boolean {
  for (const kw of keywords) {
    if (padded.includes(` ${kw} `)) return true;
  }
  return false;
}

const NUMBER_HANZI_MAP: Record<string, string> = {
  零: '0',
  〇: '0',
  一: '1',
  二: '2',
  两: '2',
  三: '3',
  四: '4',
  五: '5',
  六: '6',
  七: '7',
  八: '8',
  九: '9',
  十: '10',
  百: '100',
  千: '1K',
  万: '10K',
  亿: '100M',
  半: '½',
};

function detectNumberToken(item: VocabItem, paddedMeaning: string): string | undefined {
  const direct = NUMBER_HANZI_MAP[item.hanzi];
  if (direct) return direct;

  if (hasAnyWord(paddedMeaning, ['phần trăm', 'tỷ lệ phần trăm'])) return '%';
  if (hasAnyWord(paddedMeaning, ['một nửa', 'nửa', 'rưỡi'])) return '½';
  if (hasAnyWord(paddedMeaning, ['số 0', 'số không'])) return '0';
  if (hasAnyWord(paddedMeaning, ['số 1', 'thứ nhất'])) return '1';
  if (hasAnyWord(paddedMeaning, ['số 2', 'thứ hai'])) return '2';
  if (hasAnyWord(paddedMeaning, ['số 3', 'thứ ba'])) return '3';
  if (hasAnyWord(paddedMeaning, ['số 4'])) return '4';
  if (hasAnyWord(paddedMeaning, ['số 5'])) return '5';
  if (hasAnyWord(paddedMeaning, ['số 6'])) return '6';
  if (hasAnyWord(paddedMeaning, ['số 7'])) return '7';
  if (hasAnyWord(paddedMeaning, ['số 8'])) return '8';
  if (hasAnyWord(paddedMeaning, ['số 9'])) return '9';
  if (hasAnyWord(paddedMeaning, ['số 10'])) return '10';
  if (
    hasAnyWord(paddedMeaning, [
      'số đếm',
      'số lượng',
      'số thứ tự',
      'chữ số',
      'con số',
      'hàng trăm',
      'hàng nghìn',
      'hàng vạn',
      'triệu',
      'tỷ',
      'bội số',
      'phép cộng',
      'phép trừ',
      'phép nhân',
      'phép chia',
      'tính toán',
    ]) ||
    item.pos.toLowerCase().includes('số từ')
  ) {
    return '123';
  }
  return undefined;
}

const COLOR_RULES: readonly [string, readonly string[]][] = [
  ['#EF4444', ['màu đỏ', 'đỏ thẫm', 'đỏ tươi', 'đỏ', 'hồng nhạt']],
  ['#10B981', ['xanh lá', 'xanh lục', 'màu lục', 'lục']],
  ['#2563EB', ['xanh dương', 'xanh lam', 'xanh da trời', 'màu lam', 'xanh nước biển']],
  ['#EAB308', ['màu vàng', 'vàng óng', 'vàng tươi', 'hoàng kim']],
  ['#F97316', ['màu cam', 'da cam']],
  ['#8B5CF6', ['màu tím', 'tím']],
  ['#EC4899', ['màu hồng', 'phấn hồng']],
  ['#92400E', ['màu nâu', 'nâu']],
  ['#64748B', ['màu xám', 'xám xịt', 'tro xám']],
  ['#1E293B', ['màu đen', 'đen kịt', 'đen tối', 'tối đen']],
  ['#F8FAFC', ['màu trắng', 'trắng tinh', 'trắng muốt', 'trắng xóa']],
];

function detectColorHex(item: VocabItem, paddedMeaning: string): string | undefined {
  for (const [hex, words] of COLOR_RULES) {
    if (hasAnyWord(paddedMeaning, words)) return hex;
  }
  if (
    hasAnyWord(paddedMeaning, ['màu sắc', 'sắc màu', 'màu', 'sặc sỡ', 'rực rỡ'])
  ) {
    if (item.hanzi.includes('红')) return '#EF4444';
    if (item.hanzi.includes('绿')) return '#10B981';
    if (item.hanzi.includes('蓝')) return '#2563EB';
    if (item.hanzi.includes('黄')) return '#EAB308';
    if (item.hanzi.includes('黑')) return '#1E293B';
    if (item.hanzi.includes('白')) return '#F8FAFC';
    return '#059669';
  }
  return undefined;
}

interface RuleDef {
  category: SceneCategory;
  keywords: readonly string[];
}

// Ordered from concrete, high-salience Vietnamese concepts to general categories
const MEANING_RULES: readonly RuleDef[] = [
  {
    category: 'weather',
    keywords: [
      'thời tiết', 'khí hậu', 'nhiệt độ', 'mưa', 'cơn mưa', 'trời mưa',
      'nắng', 'ánh nắng', 'mây', 'tuyết', 'sương mù', 'bão', 'gió',
      'sấm', 'sét', 'cầu vồng', 'nóng nực', 'lạnh lẽo', 'mát mẻ', 'ấm áp',
      'ẩm ướt', 'khô hạn', 'hạn hán', 'lũ lụt', 'động đất', 'thiên tai',
    ],
  },
  {
    category: 'animal',
    keywords: [
      'động vật', 'con chó', 'chó', 'con mèo', 'mèo', 'con chim', 'chim',
      'con cá', 'con ngựa', 'ngựa', 'con trâu', 'con bò', 'con cừu', 'con dê',
      'con khỉ', 'con hổ', 'sư tử', 'con voi', 'con gấu', 'gấu trúc',
      'con thỏ', 'con chuột', 'con rắn', 'con rồng', 'bướm', 'con ong',
      'con kiến', 'con muỗi', 'côn trùng', 'gà trống', 'vịt', 'heo', 'lợn',
      'thú cưng', 'sở thú', 'hải âu', 'cá heo', 'cá voi', 'khủng long',
    ],
  },
  {
    category: 'plant',
    keywords: [
      'cây cối', 'cây xanh', 'cây', 'bông hoa', 'hoa', 'chiếc lá', 'lá cây',
      'cành cây', 'rễ cây', 'hạt giống', 'thực vật', 'cỏ', 'khu vườn',
      'rừng cây', 'trồng cây', 'nở hoa', 'hoa sen', 'hoa hồng', 'hoa đào',
      'tre', 'trúc', 'tùng', 'bách', 'nấm',
    ],
  },
  {
    category: 'fruit',
    keywords: [
      'trái cây', 'hoa quả', 'quả táo', 'táo', 'quả cam', 'quýt', 'chuối',
      'dưa hấu', 'quả nho', 'nho', 'quả đào', 'quả lê', 'dâu tây', 'xoài',
      'rau xanh', 'rau củ', 'rau', 'cà chua', 'khoai tây', 'dưa chuột',
      'cà rốt', 'bắp cải', 'hành tây', 'tỏi', 'gừng', 'ớt', 'đậu',
    ],
  },
  {
    category: 'drink',
    keywords: [
      'uống', 'đồ uống', 'thức uống', 'trà', 'cà phê', 'sữa', 'sữa chua',
      'rượu', 'bia', 'nước lọc', 'nước uống', 'nước ép', 'nước ngọt',
      'nước sôi', 'nước khoáng', 'cốc', 'ly', 'tách', 'ấm trà', 'khát',
    ],
  },
  {
    category: 'food',
    keywords: [
      'ăn', 'món ăn', 'thức ăn', 'thực phẩm', 'lương thực', 'cơm', 'cháo',
      'phở', 'mì', 'bún', 'bánh mì', 'bánh bao', 'bánh ngọt', 'bánh',
      'thịt', 'thịt bò', 'thịt gà', 'thịt lợn', 'cá', 'tôm', 'cua', 'trứng',
      'canh', 'súp', 'lẩu', 'xào', 'rán', 'chiên', 'luộc', 'hấp', 'nướng',
      'nấu ăn', 'nấu cơm', 'nấu', 'bữa sáng', 'bữa trưa', 'bữa tối', 'bữa ăn',
      'nhà hàng', 'quán ăn', 'thực đơn', 'đầu bếp', 'nhà bếp', 'ngon',
      'ngọt', 'mặn', 'chua', 'cay', 'đắng', 'đói', 'no', 'đũa', 'bát',
      'chén', 'đĩa', 'thìa', 'muỗng', 'nồi', 'chảo', 'muối', 'đường',
      'dầu ăn', 'nước tương', 'giấm', 'gạo', 'sủi cảo', 'đậu phụ', 'kẹo',
      'kem', 'mật ong', 'hương vị', 'khẩu vị', 'tiệc',
    ],
  },
  {
    category: 'health',
    keywords: [
      'bệnh viện', 'bác sĩ', 'y tá', 'bệnh nhân', 'bệnh', 'thuốc', 'nhà thuốc',
      'khám bệnh', 'chữa bệnh', 'điều trị', 'phẫu thuật', 'cấp cứu', 'tiêm',
      'sốt', 'cảm cúm', 'ho', 'đau đầu', 'đau bụng', 'đau răng', 'đau họng',
      'đau lưng', 'đau nhức', 'đau ốm', 'cơn đau', 'nhức', 'ốm', 'sức khỏe',
      'khỏe mạnh', 'khỏe', 'y tế', 'vệ sinh', 'dinh dưỡng', 'vitamin',
      'hồi phục', 'vết thương', 'bị thương', 'dị ứng', 'khẩu trang',
      'chóng mặt', 'buồn nôn', 'mất ngủ', 'mệt mỏi', 'mệt', 'giảm cân',
      'huyết áp', 'ung thư', 'dịch bệnh', 'sơ cứu',
    ],
  },
  {
    category: 'body',
    keywords: [
      'cơ thể', 'thân thể', 'đầu', 'tóc', 'khuôn mặt', 'mặt', 'mắt', 'lông mày',
      'mũi', 'tai', 'miệng', 'môi', 'răng', 'lưỡi', 'cằm', 'cổ', 'vai',
      'ngực', 'lưng', 'bụng', 'eo', 'cánh tay', 'bàn tay', 'ngón tay', 'tay',
      'chân', 'bàn chân', 'đầu gối', 'trái tim', 'tim', 'phổi', 'gan',
      'dạ dày', 'não', 'xương', 'máu', 'làn da', 'bắp thịt', 'chiều cao',
      'cân nặng', 'ngoại hình', 'hô hấp', 'thở', 'ngủ', 'giấc ngủ',
    ],
  },
  {
    category: 'family',
    keywords: [
      'gia đình', 'người thân', 'họ hàng', 'bố', 'cha', 'mẹ', 'má',
      'ông nội', 'bà nội', 'ông ngoại', 'bà ngoại', 'ông', 'bà',
      'anh trai', 'chị gái', 'em trai', 'em gái', 'cô', 'dì', 'chú', 'bác',
      'con trai', 'con gái', 'chồng', 'vợ', 'vợ chồng', 'trẻ em', 'em bé',
      'đứa trẻ', 'tổ tiên', 'con cháu', 'kết hôn', 'ly hôn', 'đám cưới',
      'hôn nhân', 'người nhà', 'anh em', 'chị em', 'sinh con', 'nuôi dưỡng',
    ],
  },
  {
    category: 'love',
    keywords: [
      'tình yêu', 'yêu thương', 'yêu thích', 'yêu', 'người yêu', 'hẹn hò',
      'lãng mạn', 'tình cảm', 'tình bạn', 'thân thiết', 'quý mến', 'trân trọng',
      'quan tâm', 'chăm sóc', 'nhớ nhung', 'ôm', 'hôn', 'trái tim', 'đám cưới',
      'cầu hôn', 'chung thủy', 'hạnh phúc',
    ],
  },
  {
    category: 'transport',
    keywords: [
      'máy bay', 'sân bay', 'chuyến bay', 'hàng không', 'xe hơi', 'ô tô',
      'xe buýt', 'xe đạp', 'xe máy', 'taxi', 'xe tải', 'xe', 'tàu hỏa',
      'tàu điện', 'tàu cao tốc', 'tàu thủy', 'tàu', 'thuyền', 'nhà ga',
      'bến xe', 'bến tàu', 'cảng', 'giao thông', 'lái xe', 'tài xế',
      'đường phố', 'con đường', 'ngã tư', 'cây cầu', 'đường hầm', 'đỗ xe',
      'tắc đường', 'đèn giao thông', 'vé xe', 'vé tàu', 'vé máy bay',
      'vận chuyển', 'chở', 'cập bến',
    ],
  },
  {
    category: 'travel',
    keywords: [
      'du lịch', 'khách sạn', 'nhà nghỉ', 'hộ chiếu', 'visa', 'thị thực',
      'hành lý', 'vali', 'vé', 'danh lam', 'thắng cảnh', 'phong cảnh',
      'công vien', 'công viên', 'bảo tàng', 'ngôi chùa', 'chùa', 'cung điện',
      'thành phố', 'thủ đô', 'quốc gia', 'đất nước', 'trung quốc', 'bắc kinh',
      'thượng hải', 'nước ngoài', 'biên giới', 'hải quan', 'hướng dẫn viên',
      'tham quan', 'khám phá', 'cắm trại', 'kỳ nghỉ', 'xuất phát', 'khởi hành',
    ],
  },
  {
    category: 'landscape',
    keywords: [
      'ngọn núi', 'núi', 'dòng sông', 'sông', 'biển cả', 'bờ biển', 'biển',
      'đại dương', 'hồ nước', 'suối', 'thác nước', 'hòn đảo', 'sa mạc',
      'khu rừng', 'rừng', 'đồng cỏ', 'thung lũng', 'đất đai', 'hòn đá',
      'cát', 'bùn', 'ngọn lửa', 'lửa', 'mặt trời', 'mặt trăng', 'ngôi sao',
      'bầu trời', 'trái đất', 'vũ trụ', 'thiên nhiên', 'môi trường', 'sinh thái',
      'ô nhiễm', 'tài nguyên', 'địa lý', 'cảnh quan',
    ],
  },
  {
    category: 'money',
    keywords: [
      'tiền bạc', 'tiền tệ', 'tiền mặt', 'tiền lương', 'tiền thưởng', 'tiền',
      'ngân hàng', 'tài chính', 'kinh tế', 'giá cả', 'chi phí', 'lợi nhuận',
      'lãi suất', 'tiền vốn', 'vốn', 'đầu tư', 'cổ phiếu', 'chứng khoán',
      'thị trường', 'thương mại', 'kinh doanh', 'xuất khẩu', 'nhập khẩu',
      'hợp đồng', 'giao dịch', 'thuế', 'bảo hiểm', 'hóa đơn', 'thanh toán',
      'chuyển khoản', 'tiết kiệm', 'vay mượn', 'nợ nần', 'ngân sách',
      'tài sản', 'của cải', 'giàu có', 'nghèo khó', 'tỷ giá', 'lạm phát',
      'phá sản', 'nhân dân tệ', 'đô la', 'đồng tiền', 'đắt', 'rẻ',
    ],
  },
  {
    category: 'clothing',
    keywords: [
      'quần áo', 'trang phục', 'áo khoác', 'áo sơ mi', 'áo len', 'áo',
      'quần dài', 'quần', 'váy', 'đầm', 'giày', 'dép', 'tất', 'vớ', 'mũ',
      'nón', 'kính mắt', 'khăn quàng', 'găng tay', 'thắt lưng', 'cà vạt',
      'thời trang', 'vải vóc', 'vải', 'lụa', 'len', 'bông', 'mặc', 'cởi',
      'nhẫn', 'vòng cổ', 'trang sức', 'túi xách', 'ba lô', 'ví tiền',
    ],
  },
  {
    category: 'shopping',
    keywords: [
      'mua sắm', 'mua', 'bán hàng', 'bán', 'cửa hàng', 'siêu thị', 'chợ',
      'trung tâm thương mại', 'giảm giá', 'khuyến mãi', 'hàng hóa',
      'sản phẩm', 'thương hiệu', 'quảng cáo', 'quà tặng', 'lễ vật', 'quà',
      'gói hàng', 'bưu kiện', 'đặt hàng', 'giao hàng', 'khách hàng',
      'mặc cả', 'biên lai', 'túi', 'hộp', 'chai', 'lọ',
    ],
  },
  {
    category: 'home',
    keywords: [
      'ngôi nhà', 'căn nhà', 'nhà ở', 'nhà', 'căn phòng', 'phòng ngủ',
      'phòng khách', 'phòng tắm', 'căn hộ', 'tòa nhà', 'tầng lầu', 'lầu',
      'cửa ra vào', 'cửa sổ', 'cửa', 'bức tường', 'tường', 'sàn nhà',
      'mái nhà', 'sân vườn', 'ban công', 'cầu thang', 'thang máy',
      'cái bàn', 'bàn', 'cái ghế', 'ghế', 'giường', 'tủ quần áo', 'tủ lạnh',
      'tủ', 'kệ', 'máy giặt', 'điều hòa', 'quạt điện', 'bóng đèn', 'đèn',
      'tivi', 'gương soi', 'chăn', 'gối', 'nệm', 'thảm', 'khăn lau',
      'khăn mặt', 'khăn', 'xà phòng', 'bàn chải', 'kem đánh răng',
      'chìa khóa', 'ô dù', 'nội thất', 'đồ dùng', 'thuê nhà', 'dọn dẹp',
      'giặt giũ', 'giặt', 'quét nhà', 'chuyển nhà', 'hàng xóm',
    ],
  },
  {
    category: 'school',
    keywords: [
      'học tập', 'học', 'trường học', 'trường', 'lớp học', 'lớp', 'giáo dục',
      'đại học', 'trung học', 'tiểu học', 'mẫu giáo', 'giáo viên', 'thầy giáo',
      'cô giáo', 'học sinh', 'sinh viên', 'hiệu trưởng', 'kỳ thi', 'thi cử',
      'bài thi', 'bài kiểm tra', 'điểm số', 'thành tích', 'sách vở',
      'quyển sách', 'sách', 'vở', 'bút chì', 'bút bi', 'bút', 'thước kẻ',
      'bảng đen', 'từ điển', 'giáo trình', 'tài liệu', 'thư viện', 'phòng học',
      'bài tập', 'bài học', 'bài viết', 'môn học', 'văn học', 'lịch sử',
      'ngoại ngữ', 'tiếng trung', 'tiếng anh', 'chữ hán', 'phát âm',
      'ngữ pháp', 'từ vựng', 'đọc sách', 'đọc', 'viết chữ', 'viết',
      'phiên dịch', 'dịch thuật', 'luận văn', 'tốt nghiệp', 'bằng cấp',
      'học bổng', 'du học', 'kiến thức', 'tri thức', 'ôn tập', 'luyện tập',
      'giảng dạy', 'đào tạo', 'sổ tay', 'ghi chép', 'học phí', 'khóa học',
    ],
  },
  {
    category: 'work',
    keywords: [
      'công việc', 'làm việc', 'đi làm', 'công ty', 'doanh nghiệp', 'nhà máy',
      'văn phòng', 'cuộc họp', 'họp', 'dự án', 'kế hoạch', 'nhiệm vụ',
      'mục tiêu', 'hiệu quả', 'chất lượng', 'năng lực', 'chức vụ', 'giám đốc',
      'nhân viên', 'đồng nghiệp', 'công nhân', 'kỹ sư', 'tuyển dụng',
      'phỏng vấn', 'xin việc', 'thất nghiệp', 'nghỉ hưu', 'nghỉ phép',
      'tăng ca', 'quản lý', 'tổ chức', 'hợp tác', 'cạnh tranh', 'sản xuất',
      'sự nghiệp', 'chuyên nghiệp', 'danh thiếp', 'báo cáo', 'kinh nghiệm',
      'phụ trách', 'hoàn thành', 'thực hiện', 'thành công', 'thất bại',
    ],
  },
  {
    category: 'sports',
    keywords: [
      'thể thao', 'bóng đá', 'bóng rổ', 'bóng bàn', 'bóng chuyền', 'cầu lông',
      'quần vợt', 'bơi lội', 'bơi', 'chạy bộ', 'chạy', 'leo núi', 'võ thuật',
      'tập thể dục', 'vận động viên', 'huấn luyện', 'thi đấu', 'trận đấu',
      'giải đấu', 'huy chương', 'vô địch', 'sân vận động', 'trượt tuyết',
      'trượt băng', 'đạp xe', 'nhảy cao', 'nhảy xa', 'cử tạ', 'quyền anh',
    ],
  },
  {
    category: 'music_art',
    keywords: [
      'âm nhạc', 'bài hát', 'ca hát', 'hát', 'ca sĩ', 'nhảy múa', 'khiêu vũ',
      'múa', 'bộ phim', 'điện ảnh', 'phim', 'rạp chiếu phim', 'diễn viên',
      'vở kịch', 'sân khấu', 'nhà hát', 'biểu diễn', 'triển lãm', 'nghệ thuật',
      'hội họa', 'họa sĩ', 'bức tranh', 'vẽ tranh', 'vẽ', 'chụp ảnh',
      'bức ảnh', 'nhiếp ảnh', 'máy ảnh', 'thơ ca', 'tiểu thuyết', 'truyện',
      'tác phẩm', 'nhà văn', 'tác giả', 'văn hóa', 'truyền thống', 'lễ hội',
      'đàn piano', 'đàn guitar', 'nhạc cụ', 'thư pháp', 'điêu khắc',
      'kiến trúc', 'mỹ thuật', 'kinh kịch', 'trò chơi', 'đánh cờ', 'giải trí',
      'sở thích', 'thư giãn', 'âm thanh', 'giai điệu',
    ],
  },
  {
    category: 'digital',
    keywords: [
      'máy tính', 'điện thoại', 'di động', 'internet', 'mạng', 'trang web',
      'ứng dụng', 'phần mềm', 'hệ thống', 'dữ liệu', 'thông tin', 'tin nhắn',
      'email', 'thư điện tử', 'mạng xã hội', 'video', 'màn hình', 'bàn phím',
      'tai nghe', 'công nghệ', 'kỹ thuật số', 'robot', 'điện tử', 'tín hiệu',
      'báo chí', 'truyền hình', 'đài phát thanh', 'tin tức', 'phóng viên',
      'nhà báo', 'truyền thông', 'xuất bản', 'in ấn', 'tự động', 'thiết bị',
      'máy móc', 'tải xuống', 'lập trình', 'trực tuyến', 'phát sóng', 'tạp chí',
      'pin', 'sạc điện', 'mật khẩu', 'tài khoản', 'chương trình',
    ],
  },
  {
    category: 'science',
    keywords: [
      'khoa học', 'nhà khoa học', 'nghiên cứu', 'thí nghiệm', 'phát minh',
      'sáng chế', 'nguyên lý', 'công thức', 'toán học', 'vật lý', 'hóa học',
      'sinh học', 'hóa chất', 'nguyên tử', 'phân tử', 'vệ tinh', 'tên lửa',
      'năng lượng', 'điện năng', 'kính hiển vi', 'kỹ thuật', 'phân tích',
      'chứng minh', 'giả thuyết', 'khảo sát', 'thống kê', 'tiến hóa', 'gen',
    ],
  },
  {
    category: 'law',
    keywords: [
      'pháp luật', 'luật pháp', 'luật sư', 'tòa án', 'thẩm phán', 'hiến pháp',
      'quy định', 'quy tắc', 'chế độ', 'chính sách', 'chính phủ', 'chính trị',
      'nhà nước', 'xã hội', 'quyền lợi', 'nghĩa vụ', 'trách nhiệm', 'tự do',
      'bình đẳng', 'công bằng', 'công lý', 'dân chủ', 'hòa bình', 'chiến tranh',
      'quân đội', 'cảnh sát', 'an ninh', 'an toàn', 'trật tự', 'tội phạm',
      'vi phạm', 'trừng phạt', 'hình phạt', 'kiện tụng', 'tranh chấp',
      'chứng cứ', 'điều tra', 'xét xử', 'bảo vệ', 'tù nhân', 'nhà tù',
      'tham nhũng', 'hợp pháp', 'bất hợp pháp', 'đạo đức', 'văn minh',
      'cải cách', 'cách mạng', 'bầu cử', 'đại biểu', 'ngoại giao', 'quốc tế',
      'liên hợp quốc', 'cộng đồng', 'từ thiện', 'quyền lực', 'độc lập',
    ],
  },
  {
    category: 'time',
    keywords: [
      'thời gian', 'đồng hồ', 'giờ', 'phút', 'giây', 'ngày', 'tuần', 'tháng',
      'năm', 'mùa xuân', 'mùa hạ', 'mùa hè', 'mùa thu', 'mùa đông', 'mùa',
      'buổi sáng', 'buổi trưa', 'buổi chiều', 'buổi tối', 'ban đêm', 'đêm',
      'hôm nay', 'hôm qua', 'ngày mai', 'bây giờ', 'hiện tại', 'quá khứ',
      'tương lai', 'sau này', 'trước đây', 'thời kỳ', 'giai đoạn', 'thế kỷ',
      'niên đại', 'thời đại', 'lịch', 'cuối tuần', 'ngày lễ', 'tết',
      'sinh nhật', 'sớm', 'muộn', 'trễ', 'đúng giờ', 'lát nữa', 'chốc lát',
      'tạm thời', 'vĩnh viễn', 'lâu dài', 'ngắn hạn', 'dài hạn', 'định kỳ',
      'liên tục', 'lần lượt', 'tuổi', 'chờ đợi', 'đợi',
    ],
  },
  {
    category: 'direction',
    keywords: [
      'phương hướng', 'bản đồ', 'hướng đông', 'hướng tây', 'hướng nam',
      'hướng bắc', 'phía đông', 'phía tây', 'phía nam', 'phía bắc',
      'miền bắc', 'miền nam', 'bên trái', 'bên phải', 'trái', 'phải',
      'bên trên', 'bên dưới', 'phía trước', 'phía sau', 'bên trong',
      'bên ngoài', 'bên cạnh', 'đối diện', 'ở giữa', 'trung tâm', 'vị trí',
      'địa chỉ', 'địa điểm', 'khu vực', 'ở đâu', 'gần đây', 'lân cận',
      'xung quanh', 'khoảng cách', 'rẽ', 'thẳng', 'ngược chiều',
    ],
  },
  {
    category: 'emotion_pos',
    keywords: [
      'vui vẻ', 'vui mừng', 'vui', 'cười', 'mỉm cười', 'hài lòng', 'tự hào',
      'cảm động', 'biết ơn', 'cảm ơn', 'chúc mừng', 'khen ngợi', 'lạc quan',
      'hào hứng', 'phấn khích', 'nhiệt tình', 'thân thiện', 'hiền lành',
      'tốt bụng', 'tuyệt vời', 'xuất sắc', 'hy vọng', 'ước mơ', 'mong đợi',
      'tin tưởng', 'thoải mái', 'yên tâm', 'bình yên', 'may mắn', 'thuận lợi',
      'dũng cảm', 'tự tin', 'thông minh', 'xinh đẹp', 'đẹp đẽ', 'đẹp',
    ],
  },
  {
    category: 'emotion_neg',
    keywords: [
      'buồn bã', 'buồn', 'khóc', 'tức giận', 'giận dữ', 'giận', 'lo lắng',
      'lo âu', 'sợ hãi', 'sợ', 'hoảng sợ', 'thất vọng', 'hối hận', 'xấu hổ',
      'ngại ngùng', 'chán nản', 'cô đơn', 'bi quan', 'căng thẳng', 'hồi hộp',
      'ghen tị', 'ghét', 'căm ghét', 'đau khổ', 'khổ sở', 'phiền muộn',
      'phiền phức', 'nghi ngờ', 'hiểu lầm', 'cãi nhau', 'mâu thuẫn',
      'phê bình', 'trách móc', 'từ chối', 'phản đối', 'xin lỗi', 'lười biếng',
      'nguy hiểm', 'khó khăn', 'thiệt hại', 'hỏng', 'sai lầm',
    ],
  },
  {
    category: 'communication',
    keywords: [
      'giao tiếp', 'nói chuyện', 'trò chuyện', 'nói', 'hỏi', 'trả lời',
      'nghe', 'kể chuyện', 'thảo luận', 'tranh luận', 'thương lượng',
      'giải thích', 'thông báo', 'đề nghị', 'yêu cầu', 'khuyên bảo',
      'khích lệ', 'động viên', 'an ủi', 'chào hỏi', 'tạm biệt', 'giới thiệu',
      'hứa hẹn', 'đảm bảo', 'thuyết phục', 'đồng ý', 'ngôn ngữ', 'lời nói',
      'tiếng nói', 'giọng nói', 'câu chuyện', 'ý kiến', 'quan điểm', 'thái độ',
      'lịch sự', 'gọi điện', 'thư từ', 'bức thư', 'ký tên', 'chữ ký',
    ],
  },
  {
    category: 'people',
    keywords: [
      'con người', 'nhân loại', 'dân tộc', 'công dân', 'đàn ông', 'phụ nữ',
      'nam giới', 'nữ giới', 'thanh niên', 'người lớn', 'người già', 'bạn bè',
      'bạn học', 'khách', 'chủ nhân', 'chuyên gia', 'lãnh đạo', 'tổng thống',
      'thủ tướng', 'nông dân', 'phục vụ', 'anh hùng', 'thiên tài', 'khán giả',
      'độc giả', 'người khác', 'mọi người', 'tính cách', 'nhân phẩm',
      'nghề nghiệp', 'họ tên', 'tên',
    ],
  },
];

function fallbackFromTopicAndPos(item: VocabItem): SceneCategory {
  const topic = (item.topic ?? '').toLowerCase();
  const pos = item.pos.toLowerCase();

  if (
    pos.includes('trợ từ') ||
    pos.includes('liên từ') ||
    pos.includes('giới từ') ||
    pos.includes('phó từ') ||
    pos.includes('thán từ') ||
    pos.includes('lượng từ') ||
    pos.includes('đại từ') ||
    topic.includes('ngữ pháp')
  ) {
    return 'grammar';
  }
  if (topic.includes('sức khỏe')) return 'health';
  if (topic.includes('gia đình')) return 'family';
  if (topic.includes('ẩm thực')) return 'food';
  if (topic.includes('giao thông')) return 'transport';
  if (topic.includes('thời gian')) return 'time';
  if (topic.includes('trường học')) return 'school';
  if (topic.includes('công việc')) return 'work';
  if (topic.includes('mua sắm')) return 'shopping';
  if (topic.includes('thiên nhiên')) return 'landscape';
  if (topic.includes('văn hóa')) return 'music_art';
  if (topic.includes('công nghệ')) return 'digital';
  if (topic.includes('xã hội')) return 'law';
  if (topic.includes('cảm xúc')) return 'communication';
  if (pos.includes('động từ') || topic.includes('hành động')) return 'action';
  if (pos.includes('tính từ') || topic.includes('tính chất')) return 'quality';
  return 'quality';
}

/**
 * Resolve a rich visual illustration scene directly from the Vietnamese meaning
 * (with diacritic-preserving whole-word matching so learners associate visuals
 * naturally with the Vietnamese semantics).
 */
export function resolveSceneInfo(item: VocabItem): ResolvedSceneInfo {
  const paddedMeaning = padViWords(item.meaning);

  // 1. Dynamic Number detection (renders exact numeral badge!)
  const numberToken = detectNumberToken(item, paddedMeaning);
  if (numberToken) {
    return {
      category: 'number',
      labelVi: SCENE_LABELS_VI.number,
      numberToken,
    };
  }

  // 2. Dynamic Color detection (tints palette swatch to exact Vietnamese color!)
  const colorHex = detectColorHex(item, paddedMeaning);
  if (colorHex) {
    return {
      category: 'color',
      labelVi: SCENE_LABELS_VI.color,
      colorHex,
    };
  }

  // 3. Weighted Vietnamese meaning semantic rules (multi-word phrases outrank single words)
  let bestCategory: SceneCategory | null = null;
  let bestScore = 0;

  for (const rule of MEANING_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (paddedMeaning.includes(` ${kw} `)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = rule.category;
    }
  }

  if (bestCategory) {
    let subVariant: SceneSubVariant;
    if (
      bestCategory === 'transport' &&
      hasAnyWord(paddedMeaning, ['máy bay', 'sân bay', 'chuyến bay', 'hàng không'])
    ) {
      subVariant = 'plane';
    } else if (bestCategory === 'weather') {
      if (hasAnyWord(paddedMeaning, ['mưa', 'cơn mưa', 'trời mưa', 'bão', 'sấm'])) {
        subVariant = 'rain';
      } else if (hasAnyWord(paddedMeaning, ['tuyết', 'lạnh lẽo'])) {
        subVariant = 'snow';
      } else if (hasAnyWord(paddedMeaning, ['nắng', 'ánh nắng', 'nóng nực'])) {
        subVariant = 'sun';
      }
    }

    return {
      category: bestCategory,
      labelVi: SCENE_LABELS_VI[bestCategory],
      subVariant,
    };
  }

  // 4. Graceful fallback based on curated topic & part-of-speech
  const fallback = fallbackFromTopicAndPos(item);
  return {
    category: fallback,
    labelVi: SCENE_LABELS_VI[fallback],
  };
}
