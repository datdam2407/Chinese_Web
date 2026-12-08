export interface StrokeRuleItem {
  num: string;
  title: string;
  desc: string;
  sampleChar: string;
  samplePy: string;
  orderHint: string;
}

export const EIGHT_BASIC_STROKES = [
  { name: 'Chấm (点 · diǎn)', glyph: '丶', cn: '主', guide: 'Chấm nhẹ từ trên xuống phải' },
  { name: 'Ngang (横 · héng)', glyph: '一', cn: '三', guide: 'Kéo thẳng từ trái sang phải' },
  { name: 'Sổ thẳng (竖 · shù)', glyph: '丨', cn: '十', guide: 'Kéo thẳng từ trên xuống dưới' },
  { name: 'Phẩy (撇 · piě)', glyph: '丿', cn: '人', guide: 'Kéo cong nhẹ từ trên xuống trái' },
  { name: 'Mác (捺 · nà)', glyph: '㇏', cn: '大', guide: 'Kéo từ trên xuống phải, nhấn nhẹ ở đuôi' },
  { name: 'Hất (提 · tí)', glyph: '㇀', cn: '打', guide: 'Hất ngược từ dưới trái lên trên phải' },
  { name: 'Gập (折 · zhé)', glyph: '𠃍', cn: '口', guide: 'Đổi hướng vuông góc hoặc gập góc liên tục' },
  { name: 'Móc (钩 · gōu)', glyph: '亅', cn: '小', guide: 'Móc nhọn nhanh ở cuối nét sổ hoặc ngang' },
];

export const STROKE_ORDER_RULES: StrokeRuleItem[] = [
  {
    num: '01.',
    title: 'Ngang trước, sổ sau',
    desc: 'Khi nét ngang và nét sổ giao nhau, luôn viết nét ngang từ trái sang phải trước rồi mới kéo nét sổ từ trên xuống.',
    sampleChar: '十',
    samplePy: 'shí (Số 10)',
    orderHint: 'Ngang 一 → Sổ 丨',
  },
  {
    num: '02.',
    title: 'Phẩy trước, mác sau',
    desc: 'Với chữ có hai nét xiên đối xứng trái–phải, nét phẩy bên trái luôn viết trước nét mác bên phải.',
    sampleChar: '人',
    samplePy: 'rén (Người)',
    orderHint: 'Phẩy 丿 → Mác ㇏',
  },
  {
    num: '03.',
    title: 'Trên trước, dưới sau',
    desc: 'Các thành phần nằm phía trên được hoàn thành trước rồi mới viết phần bên dưới.',
    sampleChar: '三',
    samplePy: 'sān (Số 3)',
    orderHint: 'Nét trên → Nét giữa → Nét đáy',
  },
  {
    num: '04.',
    title: 'Trái trước, phải sau',
    desc: 'Chữ ghép kết cấu trái–phải (chiếm đa số trong chữ Hán) luôn viết trọn bộ thủ bên trái rồi sang phần bên phải.',
    sampleChar: '好',
    samplePy: 'hǎo (Tốt)',
    orderHint: 'Bộ Nữ 女 (trái) → Bộ Tử 子 (phải)',
  },
  {
    num: '05.',
    title: 'Ngoài trước, trong sau',
    desc: 'Viết khung bao bên ngoài trước (trừ nét đóng đáy), sau đó viết phần nhân bên trong.',
    sampleChar: '同',
    samplePy: 'tóng (Cùng)',
    orderHint: 'Sổ trái → Ngang gập móc → Nét ngang & 口 bên trong',
  },
  {
    num: '06.',
    title: 'Vào trước, đóng sau',
    desc: 'Với các chữ đóng kín bốn mặt (bộ Vi 囗), viết khung ba mặt trước, điền chữ bên trong rồi mới kéo nét ngang đóng đáy cuối cùng.',
    sampleChar: '国',
    samplePy: 'guó (Đất nước)',
    orderHint: 'Khung trái-trên-phải → Chữ 玉 bên trong → Đóng đáy',
  },
  {
    num: '07.',
    title: 'Giữa trước, hai bên sau',
    desc: 'Với chữ có trục đối xứng dọc ở giữa, viết nét trục trung tâm trước rồi lần lượt viết hai bên trái–phải.',
    sampleChar: '小',
    samplePy: 'xiǎo (Nhỏ bé)',
    orderHint: 'Sổ móc giữa 亅 → Chấm trái → Chấm phải',
  },
];

export const SCRIPT_COMPARISON = {
  variants: [
    {
      name: 'Tiếng Trung Giản thể (Đại lục)',
      script: 'Chữ Giản thể (简体字)',
      pronunciation: 'Phổ thông thoại / Quan thoại (Pinyin)',
      region: 'Trung Quốc đại lục, Singapore · Chuẩn thi HSK',
      note: 'Số nét được tinh giản từ giữa thế kỷ XX, dễ học và dễ nhớ cho người mới bắt đầu.',
    },
    {
      name: 'Tiếng Hoa Phồn thể (Đài Loan)',
      script: 'Chữ Phồn thể (繁體字)',
      pronunciation: 'Quốc ngữ (dùng Zhuyin / Pinyin)',
      region: 'Đài Loan · Chuẩn thi TOCFL',
      note: 'Giữ nguyên cấu trúc chữ Hán cổ điển nhiều nét, phát âm gần tương đồng Đại lục nhưng khác một số từ vựng đời sống.',
    },
    {
      name: 'Tiếng Quảng Đông (Hồng Kông)',
      script: 'Chữ Phồn thể + từ địa phương',
      pronunciation: 'Tiếng Quảng Đông (6–9 thanh điệu, Jyutping)',
      region: 'Hồng Kông, Ma Cao, Quảng Đông',
      note: 'Ngữ âm khác biệt rõ rệt so với tiếng phổ thông Bắc Kinh; người học mới nên ưu tiên tiếng phổ thông trước.',
    },
  ],
  samplePairs: [
    { simplified: '汉语', traditional: '漢語', py: 'Hànyǔ', vi: 'Tiếng Hán' },
    { simplified: '学习', traditional: '學習', py: 'xuéxí', vi: 'Học tập' },
    { simplified: '爱', traditional: '愛', py: 'ài', vi: 'Tình yêu' },
    { simplified: '车', traditional: '車', py: 'chē', vi: 'Xe cộ' },
    { simplified: '门', traditional: '門', py: 'mén', vi: 'Cửa' },
    { simplified: '听', traditional: '聽', py: 'tīng', vi: 'Nghe' },
  ],
  boiVsStandard: {
    title: 'Có nên học tiếng Trung bồi (phiên âm tiếng Việt) không?',
    pros: 'Giúp đọc vẹt cấp tốc một vài câu giao tiếp sinh tồn trong 1–2 tuần (đi chợ, buôn bán ngắn hạn).',
    cons: 'Sai lệch thanh điệu và âm bật hơi/uốn lưỡi khiến người bản xứ khó hiểu; không đọc được mặt chữ Hán và không thể học lên trình độ bài bản.',
    advice:
      'Người tự học lâu dài nên dành 3–5 ngày đầu nắm chắc bảng Pinyin chuẩn để ghép đọc được mọi từ điển thay vì ghi âm bồi tiếng Việt.',
  },
};

export type ImeOsId = 'windows' | 'macos' | 'ios' | 'android';

export interface ImeStepItem {
  num: string;
  title: string;
  menuPath?: string[];
  copyText?: string;
  copySubLabel?: string;
  shortcuts?: string[][];
  description: string;
}

export interface ImePlatformGuide {
  id: ImeOsId;
  label: string;
  subtitle: string;
  recommendedIme: string;
  steps: ImeStepItem[];
}

export const IME_PLATFORM_GUIDES: readonly ImePlatformGuide[] = [
  {
    id: 'windows',
    label: 'Windows',
    subtitle: 'Windows 10 / 11',
    recommendedIme: 'Microsoft Pinyin (tích hợp sẵn)',
    steps: [
      {
        num: '01',
        title: 'Mở phần thêm ngôn ngữ trong Cài đặt',
        menuPath: [
          'Settings',
          'Time & language',
          'Language & region',
          'Add a language',
        ],
        description:
          'Mở thanh cài đặt Windows rồi đi theo đúng đường dẫn trên để vào danh sách gói ngôn ngữ.',
      },
      {
        num: '02',
        title: 'Tìm và cài đặt gói tiếng Trung Giản thể',
        copyText: 'Chinese (Simplified, China)',
        copySubLabel: '中文 - 简体',
        description:
          'Dán cụm từ trên vào ô tìm kiếm, chọn đúng mục hiện ra rồi bấm Next → Install (chờ 1–2 phút tải gói bộ gõ).',
      },
      {
        num: '03',
        title: 'Chuyển đổi nhanh bàn phím Việt / Anh / Trung',
        shortcuts: [
          ['Windows', 'Space'],
          ['Alt', 'Shift'],
          ['Shift'],
        ],
        description:
          'Nhấn Windows + Space (hoặc Alt + Shift) để đổi sang bộ gõ Microsoft Pinyin. Khi đang ở bộ gõ Trung, nhấn phím Shift để bật/tắt gõ chữ cái Latinh.',
      },
    ],
  },
  {
    id: 'macos',
    label: 'macOS',
    subtitle: 'MacBook / iMac',
    recommendedIme: 'Pinyin - Simplified (tích hợp sẵn)',
    steps: [
      {
        num: '01',
        title: 'Mở nguồn nhập bàn phím (Input Sources)',
        menuPath: [
          'System Settings',
          'Keyboard',
          'Text Input',
          'Input Sources',
          'Edit… → +',
        ],
        description:
          'Truy cập cài đặt bàn phím trên macOS rồi bấm nút dấu cộng (+) ở góc trái dưới.',
      },
      {
        num: '02',
        title: 'Thêm bộ gõ Pinyin Giản thể',
        copyText: 'Chinese, Simplified',
        copySubLabel: 'Chọn: Pinyin - Simplified',
        description:
          'Tìm ngôn ngữ trên, chọn mục Pinyin - Simplified ở cột phải rồi nhấn Add để kích hoạt ngay.',
      },
      {
        num: '03',
        title: 'Phím tắt chuyển ngôn ngữ tức thì',
        shortcuts: [
          ['Control', 'Space'],
          ['🌐 Fn'],
          ['Caps Lock'],
        ],
        description:
          'Dùng Control + Space hoặc phím quả cầu 🌐 để chuyển đổi qua lại giữa bộ gõ Việt và Pinyin; bấm nhanh Caps Lock để gõ xen tiếng Anh.',
      },
    ],
  },
  {
    id: 'ios',
    label: 'iOS',
    subtitle: 'iPhone / iPad',
    recommendedIme: 'Bính âm – QWERTY & Chữ viết tay',
    steps: [
      {
        num: '01',
        title: 'Vào phần thêm bàn phím mới',
        menuPath: [
          'Cài đặt',
          'Cài đặt chung',
          'Bàn phím',
          'Bàn phím',
          'Thêm bàn phím mới…',
        ],
        description:
          'Không cần tải app ngoài — iOS đã tích hợp sẵn bộ gõ tiếng Trung siêu nhạy và hỗ trợ vẽ tay tra chữ.',
      },
      {
        num: '02',
        title: 'Chọn đúng Bính âm QWERTY + Viết tay',
        copyText: 'Tiếng Trung (Giản thể)',
        copySubLabel: 'Bính âm – QWERTY + Chữ viết tay',
        description:
          'Tìm mục trên, tích chọn Bính âm – QWERTY để gõ nhanh hàng ngày và tích thêm Chữ viết tay để vẽ lại chữ Hán chưa biết cách đọc.',
      },
      {
        num: '03',
        title: 'Chuyển bàn phím khi nhắn tin / tra từ',
        shortcuts: [['🌐 Quả cầu'], ['1–5']],
        description:
          'Chạm giữ biểu tượng 🌐 ở góc dưới bên trái bàn phím để chuyển sang Pinyin. Gõ không cần dấu thanh rồi chọn chữ Hán trên thanh gợi ý.',
      },
    ],
  },
  {
    id: 'android',
    label: 'Android',
    subtitle: 'Samsung / Xiaomi / Pixel…',
    recommendedIme: 'Google Gboard (khuyên dùng)',
    steps: [
      {
        num: '01',
        title: 'Mở cài đặt ngôn ngữ trên Google Gboard',
        menuPath: ['Gboard', 'Cài đặt', 'Ngôn ngữ', 'Thêm bàn phím'],
        description:
          'Cài Google Gboard từ CH Play (nếu chưa có), đặt làm bàn phím mặc định rồi mở mục Thêm bàn phím.',
      },
      {
        num: '02',
        title: 'Kích hoạt Pinyin Giản thể',
        copyText: 'Chinese (Simplified)',
        copySubLabel: 'Bố cục: Pinyin · 9-key hoặc QWERTY',
        description:
          'Tìm cụm ngôn ngữ trên, chọn bố cục Pinyin (QWERTY) và tích thêm Handwriting nếu muốn viết tay rồi bấm Xong.',
      },
      {
        num: '03',
        title: 'Đổi nhanh bàn phím trong 1 chạm',
        shortcuts: [['🌐'], ['Giữ Space']],
        description:
          'Chạm biểu tượng 🌐 hoặc nhấn giữ phím Space để chuyển nhanh giữa tiếng Việt và Pinyin mà không cần thoát ứng dụng đang học.',
      },
    ],
  },
];

export const IME_INSTALL_STEPS = IME_PLATFORM_GUIDES.map((g) => ({
  os: `${g.label} (${g.subtitle})`,
  steps: g.steps.map((s) => `${s.title}: ${s.description}`),
}));

export const TOOL_GUIDES = [
  {
    category: 'Từ điển Hán – Việt & Anh – Trung',
    items: [
      {
        name: 'Pleco Chinese Dictionary',
        platform: 'iOS / Android',
        desc: 'Tra cứu hơn 130.000 từ bằng Pinyin, bộ thủ, viết tay hoặc quét camera; có phát âm chuẩn bản xứ và phân tích từng chữ Hán.',
      },
      {
        name: 'Từ điển Hán–Việt Thiều Chửu / VDICT',
        platform: 'Web',
        desc: 'Tra nghĩa Hán–Việt cổ điển lẫn hiện đại, rất hữu ích khi học chiết tự bộ thủ và đọc từ ghép Hán Việt.',
      },
      {
        name: 'MDBG Chinese Dictionary (CC-CEDICT)',
        platform: 'Web',
        desc: 'Kho từ điển mở chuẩn xác giúp đối chiếu âm đọc, phồn/giản thể, bộ thủ và cụm từ ghép theo cấp độ HSK.',
      },
    ],
  },
  {
    category: 'App luyện viết chữ Hán & Tự học',
    items: [
      {
        name: 'Hanzi Writer / Arch Chinese',
        platform: 'Web / App',
        desc: 'Hiển thị hoạt ảnh thứ tự từng nét bút thuận chuẩn xác cho hàng nghìn chữ Hán từ cơ bản đến HSK 6.',
      },
      {
        name: 'HelloChinese & SuperChinese',
        platform: 'iOS / Android',
        desc: 'Luyện nghe, nói nhận diện giọng nói và học ngữ pháp bài bản theo từng chủ đề từ con số 0 đến HSK 4.',
      },
      {
        name: 'WeChat (微信) & Alipay',
        platform: 'iOS / Android',
        desc: 'Công cụ liên lạc và thanh toán QR thiết yếu khi giao lưu với bạn bè Trung Quốc hoặc đi du lịch, du học.',
      },
    ],
  },
];

export const PODCAST_AND_MOVIES = {
  podcasts: [
    {
      name: 'Chillchat (Learn Chinese and Chill)',
      level: 'Sơ – Trung cấp (HSK 2–4)',
      desc: 'Hơn 250 tập hội thoại tự nhiên về đời sống giới trẻ Trung Quốc, tốc độ nói vừa phải dễ bắt nhịp.',
    },
    {
      name: 'Learning Chinese through Stories',
      level: 'Đa trình độ (HSK 2–6)',
      desc: 'Hơn 350 câu chuyện ngắn theo cấp độ, kể chuyện chậm rãi kèm giải thích từ vựng bằng tiếng Trung dễ hiểu.',
    },
    {
      name: 'TeaTime Chinese (茶歇中文)',
      level: 'Trung cấp (HSK 3–5)',
      desc: 'Các tập podcast 10–15 phút về văn hóa, thói quen sinh hoạt hiện đại với phụ đề tiếng Trung chuẩn.',
    },
  ],
  movies: [
    {
      type: 'Hoạt hình cho người mới (HSK 1–3)',
      titles: [
        'Cừu vui vẻ và Sói xám (喜羊羊与灰太狼)',
        'Bố đầu to, con đầu nhỏ (大头儿子和小头爸爸)',
        'Na Tra: Ma đồng giáng thế (哪吒之魔童降世)',
        'Đại Ngư Hải Đường (大鱼海棠)',
      ],
    },
    {
      type: 'Phim hiện đại & Cổ trang dễ nghe (HSK 3–5)',
      titles: [
        'Lấy danh nghĩa người nhà (以家人之名) — khẩu ngữ gia đình rất gần gũi',
        'Đi đến nơi có gió (去有风的地方) — nhịp phim chậm, từ vựng đời sống đẹp',
        'Tam sinh tam thế thập lý đào hoa (三生三世十里桃花)',
        'Khánh Dư Niên (庆余年)',
      ],
    },
  ],
};

export interface ReadingPassage {
  id: string;
  level: string;
  titleCn: string;
  titleVi: string;
  cn: string;
  py: string;
  vi: string;
  vocab: { cn: string; py: string; vi: string }[];
  question: {
    q: string;
    options: string[];
    answer: number;
    explanation: string;
  };
}

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'read-1',
    level: 'HSK 2 · Đời sống',
    titleCn: '我的周末计划',
    titleVi: 'Kế hoạch cuối tuần của tôi',
    cn: '今天是星期五，明天就是周末了。上午我想去图书馆看书，下午和朋友一起去公园散步。如果天气好，我们还会去吃火锅。',
    py: 'Jīntiān shì xīngqīwǔ, míngtiān jiù shì zhōumò le. Shàngwǔ wǒ xiǎng qù túshūguǎn kànshū, xiàwǔ hé péngyou yìqǐ qù gōngyuán sànbù. Rúguǒ tiānqì hǎo, wǒmen hái huì qù chī huǒguō.',
    vi: 'Hôm nay là thứ Sáu, ngày mai là cuối tuần rồi. Buổi sáng tôi muốn đi thư viện đọc sách, buổi chiều cùng bạn đi dạo trong công viên. Nếu thời tiết đẹp, chúng tôi còn đi ăn lẩu nữa.',
    vocab: [
      { cn: '周末', py: 'zhōumò', vi: 'Cuối tuần' },
      { cn: '图书馆', py: 'túshūguǎn', vi: 'Thư viện' },
      { cn: '散步', py: 'sànbù', vi: 'Đi dạo' },
      { cn: '火锅', py: 'huǒguō', vi: 'Lẩu' },
    ],
    question: {
      q: 'Theo đoạn văn, buổi chiều cuối tuần tác giả dự định làm gì?',
      options: [
        'Ở nhà ngủ bù',
        'Đi dạo công viên cùng bạn',
        'Đi xem phim một mình',
      ],
      answer: 1,
      explanation: 'Trong bài có câu: "下午和朋友一起去公园散步" (Buổi chiều cùng bạn đi dạo công viên).',
    },
  },
  {
    id: 'read-2',
    level: 'HSK 3 · Thói quen học tập',
    titleCn: '每天坚持十五分钟',
    titleVi: 'Kiên trì 15 phút mỗi ngày',
    cn: '学习汉语最重要的不是一天学五个小时，而是每天坚持学十五分钟。只要养成习惯，半年以后你就会发现自己能听懂很多句子了。',
    py: 'Xuéxí Hànyǔ zuì zhòngyào de bú shì yì tiān xué wǔ gè xiǎoshí, érshì měitiān jiānchí xué shíwǔ fēnzhōng. Zhǐyào yǎngchéng xíguàn, bàn nián yǐhòu nǐ jiù huì fāxiàn zìjǐ néng tīngdǒng hěn duō jùzi le.',
    vi: 'Điều quan trọng nhất khi học tiếng Trung không phải một ngày học năm tiếng, mà là mỗi ngày kiên trì học mười lăm phút. Chỉ cần hình thành thói quen, sau nửa năm bạn sẽ nhận ra mình đã nghe hiểu được rất nhiều câu.',
    vocab: [
      { cn: '不是……而是……', py: 'bú shì… érshì…', vi: 'Không phải… mà là…' },
      { cn: '坚持', py: 'jiānchí', vi: 'Kiên trì' },
      { cn: '养成习惯', py: 'yǎngchéng xíguàn', vi: 'Hình thành thói quen' },
      { cn: '发现', py: 'fāxiàn', vi: 'Phát hiện, nhận ra' },
    ],
    question: {
      q: 'Đoạn văn nhấn mạnh điều gì quan trọng nhất khi học tiếng Trung?',
      options: [
        'Học dồn 5 tiếng trong một ngày',
        'Không cần luyện nghe câu dài',
        'Duy trì thói quen đều đặn mỗi ngày',
      ],
      answer: 2,
      explanation: 'Tác giả khuyên: "每天坚持学十五分钟，只要养成习惯..." (Kiên trì đều đặn mỗi ngày để tạo thói quen).',
    },
  },
  {
    id: 'read-3',
    level: 'HSK 4 · Văn hóa & Kỷ niệm',
    titleCn: '丝绸之路与文化交流',
    titleVi: 'Con đường Tơ lụa & Giao lưu văn hóa',
    cn: '丝绸之路不仅是一条古代商路，更是连接东方和西方的文化桥梁。通过这条道路，中国的丝绸、茶叶和造纸术传到了世界各地，国外的音乐和水果也来到了中国。',
    py: 'Sīchóu Zhī Lù bùjǐn shì yì tiáo gǔdài shānglù, gèng shì liánjiē Dōngfāng hé Xīfāng de wénhuà qiáoliáng. Tōngguò zhè tiáo dàolù, Zhōngguó de sīchóu, cháyè hé zàozhǐshù chuándào le shìjiè gèdì, guówài de yīnyuè hé shuǐguǒ yě láidào le Zhōngguó.',
    vi: 'Con đường Tơ lụa không chỉ là một tuyến thương mại cổ đại, mà còn là nhịp cầu văn hóa kết nối phương Đông và phương Tây. Thông qua con đường này, tơ lụa, trà và kỹ thuật làm giấy của Trung Quốc đã truyền đi khắp thế giới, còn âm nhạc và trái cây nước ngoài cũng du nhập vào Trung Quốc.',
    vocab: [
      { cn: '丝绸之路', py: 'Sīchóu Zhī Lù', vi: 'Con đường Tơ lụa' },
      { cn: '桥梁', py: 'qiáoliáng', vi: 'Nhịp cầu, cầu nối' },
      { cn: '造纸术', py: 'zàozhǐshù', vi: 'Kỹ thuật làm giấy' },
      { cn: '世界各地', py: 'shìjiè gèdì', vi: 'Khắp nơi trên thế giới' },
    ],
    question: {
      q: 'Theo đoạn văn, phát minh/sản vật nào của Trung Quốc được truyền ra thế giới qua Con đường Tơ lụa?',
      options: [
        'Tơ lụa, trà và kỹ thuật làm giấy',
        'Ô tô và điện thoại thông minh',
        'Cà phê và bánh mì',
      ],
      answer: 0,
      explanation: 'Câu thứ hai nêu rõ: "中国的丝绸、茶叶和造纸术传到了世界各地".',
    },
  },
];

export interface SongLesson {
  id: string;
  title: string;
  cnTitle: string;
  level: string;
  intro: string;
  lyrics: { cn: string; py: string; vi: string }[];
  vocab: { cn: string; py: string; vi: string }[];
}

export const SONG_LESSONS: SongLesson[] = [
  {
    id: 'hoc-meo-keu',
    title: 'Học mèo kêu (小潘潘 & 小峰峰)',
    cnTitle: '学猫叫 · Xué māo jiào',
    level: 'HSK 1–2 · Giai điệu vui tươi',
    intro: 'Bài hát có nhịp chậm, từ vựng lặp lại nhiều lần nên cực kỳ dễ thuộc mặt chữ và luyện phát âm thanh điệu.',
    lyrics: [
      {
        cn: '我们一起学猫叫，一起喵喵喵喵喵',
        py: 'Wǒmen yìqǐ xué māo jiào, yìqǐ miāo miāo miāo miāo miāo',
        vi: 'Chúng ta cùng nhau học mèo kêu, cùng meo meo meo meo meo',
      },
      {
        cn: '在你面前撒个娇，哎呦喵喵喵喵喵',
        py: 'Zài nǐ miànqián sā gè jiāo, āiyōu miāo miāo miāo miāo miāo',
        vi: 'Làm nũng trước mặt anh, ôi chao meo meo meo meo meo',
      },
      {
        cn: '我的心脏砰砰跳，迷恋上你的坏笑',
        py: 'Wǒ de xīnzàng pēngpēng tiào, míliàn shàng nǐ de huàixiào',
        vi: 'Trái tim em đập thình thịch, say mê nụ cười tinh nghịch của anh',
      },
      {
        cn: '你不说爱我我就喵喵喵',
        py: 'Nǐ bù shuō ài wǒ wǒ jiù miāo miāo miāo',
        vi: 'Anh không nói yêu em là em cứ meo meo meo đấy',
      },
    ],
    vocab: [
      { cn: '一起', py: 'yìqǐ', vi: 'Cùng nhau' },
      { cn: '撒娇', py: 'sājiāo', vi: 'Làm nũng' },
      { cn: '心脏', py: 'xīnzàng', vi: 'Trái tim' },
      { cn: '坏笑', py: 'huàixiào', vi: 'Cười tinh nghịch' },
    ],
  },
  {
    id: 'anh-trang-noi-ho-long-toi',
    title: 'Ánh trăng nói hộ lòng tôi (Đặng Lệ Quân)',
    cnTitle: '月亮代表我的心 · Yuèliang dàibiǎo wǒ de xīn',
    level: 'HSK 2–3 · Kinh điển dễ hát',
    intro: 'Ca khúc bất hủ có câu từ ngắn gọn, phát âm tròn vành rõ chữ, giúp nhớ cấu trúc "代表" (đại diện) và "到底" (rốt cuộc).',
    lyrics: [
      {
        cn: '你问我爱你有多深，我爱你有几分',
        py: 'Nǐ wèn wǒ ài nǐ yǒu duō shēn, wǒ ài nǐ yǒu jǐ fēn',
        vi: 'Em hỏi anh yêu em sâu đậm nhường nào, anh yêu em được mấy phần',
      },
      {
        cn: '我的情也真，我的爱也真，月亮代表我的心',
        py: 'Wǒ de qíng yě zhēn, wǒ de ài yě zhēn, yuèliang dàibiǎo wǒ de xīn',
        vi: 'Tình anh chân thành, yêu thương cũng thật lòng, ánh trăng nói hộ lòng anh',
      },
      {
        cn: '轻轻的一个吻，已经打动我的心',
        py: 'Qīngqīng de yí gè wěn, yǐjīng dǎdòng wǒ de xīn',
        vi: 'Một nụ hôn khẽ khàng đã làm rung động trái tim anh',
      },
    ],
    vocab: [
      { cn: '月亮', py: 'yuèliang', vi: 'Mặt trăng' },
      { cn: '代表', py: 'dàibiǎo', vi: 'Đại diện, thay mặt' },
      { cn: '打动', py: 'dǎdòng', vi: 'Làm cảm động, rung động' },
      { cn: '深', py: 'shēn', vi: 'Sâu đậm' },
    ],
  },
  {
    id: 'chuc-mung-sinh-nhat',
    title: 'Chúc mừng sinh nhật bằng tiếng Trung',
    cnTitle: '祝你生日快乐 · Zhù nǐ shēngrì kuàilè',
    level: 'HSK 1 · Mẫu câu giao tiếp',
    intro: 'Chỉ gồm 4 câu lặp lại cấu trúc chúc mừng chuẩn xác, giúp người mới nhớ ngay mẫu câu "祝你……快乐".',
    lyrics: [
      {
        cn: '祝你生日快乐，祝你生日快乐',
        py: 'Zhù nǐ shēngrì kuàilè, zhù nǐ shēngrì kuàilè',
        vi: 'Chúc bạn sinh nhật vui vẻ, chúc bạn sinh nhật vui vẻ',
      },
      {
        cn: '祝你天天开心，祝你健康幸福',
        py: 'Zhù nǐ tiāntiān kāixīn, zhù nǐ jiànkāng xìngfú',
        vi: 'Chúc bạn mỗi ngày đều vui vẻ, chúc bạn mạnh khỏe hạnh phúc',
      },
    ],
    vocab: [
      { cn: '祝', py: 'zhù', vi: 'Chúc' },
      { cn: '生日', py: 'shēngrì', vi: 'Sinh nhật' },
      { cn: '快乐', py: 'kuàilè', vi: 'Vui vẻ' },
      { cn: '幸福', py: 'xìngfú', vi: 'Hạnh phúc' },
    ],
  },
];

export const CULTURE_TOPICS = [
  {
    category: 'Lễ hội truyền thống',
    title: 'Tết Nguyên Đán (春节 · Chūnjié)',
    summary:
      'Lễ hội quan trọng nhất năm (từ mùng 8 tháng Chạp đến rằm tháng Giêng âm lịch), đánh dấu năm mới âm lịch.',
    points: [
      'Quét bụi nhà cửa (扫尘 · sǎochén): đồng âm với "trần" (tống cựu nghênh tân, xua đi điều cũ kỹ).',
      'Dán chữ Phúc ngược (福倒了), dán câu đối đỏ (春联), ăn sủi cảo đêm Giao thừa (chiêu tài tấn bảo) và lì xì phong bao đỏ (红包).',
    ],
  },
  {
    category: 'Lễ hội truyền thống',
    title: 'Tết Trung Thu (中秋节) & Thất Tịch (七夕)',
    summary:
      'Trung Thu (15/8 âm lịch) là tết đoàn viên với bánh trung thu (月饼) và ngắm trăng; Thất Tịch (7/7 âm lịch) gắn với truyền thuyết Ngưu Lang – Chức Nữ.',
    points: [
      'Ngoài ra giới trẻ Trung Quốc còn có ngày hội mua sắm Song Thập Nhất (双十一 · 11/11) và Song Thập Nhị (12/12) với đợt giảm giá lớn nhất năm.',
    ],
  },
  {
    category: 'Di sản & Phát minh',
    title: 'Tứ Đại Phát Minh & 8 Kỳ Quan nổi tiếng',
    summary:
      'Bốn phát minh vĩ đại của Trung Hoa cổ đại gồm: Kỹ thuật làm giấy (造纸术), In ấn (印刷术), La bàn (指南针) và Thuốc súng (火药).',
    points: [
      '8 kỳ quan nổi tiếng thu hút du khách quốc tế: Vạn Lý Trường Thành, Đội quân Đất nung Tây An, Cố Cung Bắc Kinh, Đại Vận Hà, Đập Tam Hiệp, Cửu Trại Câu, Lạc Sơn Đại Phật và Con đường Tơ lụa.',
    ],
  },
  {
    category: 'Ứng xử & Kiêng kỵ',
    title: 'Văn hóa bàn ăn & Kiêng kỵ khi tặng quà',
    summary:
      'Nắm rõ tập quán giao tiếp giúp tránh hiểu nhầm đáng tiếc khi tiếp xúc, ăn tối hoặc làm việc với đối tác Trung Quốc.',
    points: [
      'Trên bàn ăn: Không cắm đôi đũa thẳng đứng vào bát cơm (giống bát hương), không gõ đũa lên miệng bát và để người lớn tuổi gắp trước.',
      'Khi tặng quà: Tránh tặng đồng hồ (送钟 đọc giống 送终 – tiễn đưa người mất), tránh tặng ô dù (伞 đồng âm 散 – chia ly), lê (梨 đồng âm 离 – ly biệt) và mũ xanh lá (绿帽子).',
    ],
  },
];

export const HSKK_STRUCTURES = [
  {
    level: 'HSKK Sơ cấp (初级)',
    vocabTarget: '150–200 từ vựng',
    duration: '~20 phút (gồm 7 phút chuẩn bị)',
    parts: [
      'Phần 1 (Câu 1–15): Nghe và nhắc lại nguyên văn câu vừa nghe',
      'Phần 2 (Câu 16–25): Nghe câu hỏi và trả lời ngắn',
      'Phần 3 (Câu 26–27): Trả lời mở rộng 2 câu hỏi theo chủ đề quen thuộc',
    ],
  },
  {
    level: 'HSKK Trung cấp (中级)',
    vocabTarget: '~900 từ vựng',
    duration: '~23 phút (gồm 10 phút chuẩn bị)',
    parts: [
      'Phần 1 (Câu 1–10): Nghe và nhắc lại câu dài hơn',
      'Phần 2 (Câu 11–12): Nhìn tranh và miêu tả tình huống trong 2 phút/tranh',
      'Phần 3 (Câu 13–14): Trả lời 2 câu hỏi nêu quan điểm cá nhân',
    ],
  },
  {
    level: 'HSKK Cao cấp (高级)',
    vocabTarget: '3.000+ từ vựng',
    duration: '~25 phút (gồm 10 phút chuẩn bị)',
    parts: [
      'Phần 1 (Câu 1–3): Nghe đoạn văn và thuật lại đầy đủ nội dung',
      'Phần 2 (Câu 4): Đọc thành tiếng một đoạn văn bản cho sẵn',
      'Phần 3 (Câu 5–6): Trả lời 2 câu hỏi nghị luận chuyên sâu',
    ],
  },
];

export const HSK_SCORE_LOOKUP_STEPS = [
  {
    step: '01.',
    title: 'Truy cập cổng tra cứu chính thức chinesetest.cn',
    desc: 'Vào mục tra cứu thành tích (成绩查询 / goquery.do) sau khoảng 2 tuần kể từ ngày thi giấy hoặc thi máy.',
  },
  {
    step: '02.',
    title: 'Nhập chính xác 3 trường thông tin thí sinh',
    desc: 'Điền Số báo danh vào ô 准考证号 (VD: H424...), Họ tên tiếng Việt viết HOA KHÔNG DẤU đúng như phiếu dự thi vào ô 姓名 (VD: NGUYEN VAN A), và mã xác nhận vào 验证码.',
  },
  {
    step: '03.',
    title: 'Nhấn 提交 (Gửi) để xem bảng điểm từng kỹ năng',
    desc: 'Hệ thống hiển thị điểm Nghe, Đọc, Viết và tổng điểm đạt/không đạt (HSK 1–2 đạt từ 120/200; HSK 3–6 đạt từ 180/300). Nếu báo sai số báo danh, kiểm tra lại khoảng trắng hoặc thứ tự họ tên.',
  },
];

export const SHADOWING_STEPS = [
  {
    step: '01.',
    title: 'Chọn video/audio bản xứ dưới 5 phút có phụ đề',
    desc: 'Ưu tiên chủ đề quen thuộc, tốc độ vừa phải và có sẵn phụ đề chữ Hán hoặc bản chép lời (transcript) để đối chiếu chính xác.',
  },
  {
    step: '02.',
    title: 'Nghe hiểu sâu 4–5 lượt kèm đọc transcript',
    desc: 'Tập trung vào ngắt nghỉ câu, thanh điệu, trọng âm và tra cứu hết từ mới trước khi bắt đầu nhại theo.',
  },
  {
    step: '03.',
    title: 'Bắt chước nói đuổi (Shadowing) từng câu',
    desc: 'Bật audio (có thể giảm tốc độ 0.75x lúc đầu), nói đuổi theo sát giọng điệu người bản xứ rồi tăng dần về tốc độ 1.0x.',
  },
  {
    step: '04.',
    title: 'Ghi âm lại giọng đọc để tự đối chiếu sửa lỗi',
    desc: 'Nghe lại bản ghi âm của mình so với file gốc để chỉnh phát âm bật hơi, thanh 3 và độ trôi chảy tự nhiên.',
  },
];

export const COMMON_IDIOMS = [
  { cn: '万事开头难', py: 'Wànshì kāitóu nán', vi: 'Vạn sự khởi đầu nan (Mọi việc lúc bắt đầu đều khó)' },
  { cn: '有福同享，有难同当', py: 'Yǒufú tóng xiǎng, yǒunán tóng dāng', vi: 'Có phúc cùng hưởng, có họa cùng chịu' },
  { cn: '知人知面不知心', py: 'Zhīrén zhīmiàn bù zhī xīn', vi: 'Biết người biết mặt nhưng khó biết lòng' },
  { cn: '路遥知马力，日久见人心', py: 'Lù yáo zhī mǎlì, rìjiǔ jiàn rénxīn', vi: 'Đường dài mới biết sức ngựa, thời gian dài mới hiểu lòng người' },
  { cn: '良药苦口利于病', py: 'Liángyào kǔkǒu lìyú bìng', vi: 'Thuốc đắng giã tật, lời thật thường khó nghe' },
  { cn: '君子一言，驷马难追', py: 'Jūnzǐ yì yán, sìmǎ nán zhuī', vi: 'Quân tử nhất ngôn, tứ mã nan truy (Lời nói ra phải giữ tín)' },
  { cn: '临时抱佛脚', py: 'Línshí bào fójiǎo', vi: 'Nước đến chân mới nhảy (Sắp thi/hạn mới vội ôn)' },
  { cn: '班门弄斧', py: 'Bānmén nòngfǔ', vi: 'Múa rìu qua mắt thợ' },
  { cn: '画蛇添足', py: 'Huàshé tiānzú', vi: 'Vẽ rắn thêm chân (Làm thừa thãi khiến hỏng việc)' },
  { cn: '循序渐进', py: 'Xúnxù jiànjìn', vi: 'Tuần tự từng bước tiến lên, không nóng vội' },
];

export const SLANG_AND_FOOD_CULTURE = {
  slang: [
    { cn: '吃醋', py: 'chīcù', literal: 'Ăn giấm', meaning: 'Ghen tuông (trong tình cảm)' },
    { cn: '炒鱿鱼', py: 'chǎo yóuyú', literal: 'Xào mực', meaning: 'Bị sa thải, đuổi việc' },
    { cn: '吃香', py: 'chīxiāng', literal: 'Ăn thơm', meaning: 'Được trọng dụng, được yêu thích' },
    { cn: '电线杆儿', py: 'diànxiàngānr', literal: 'Cột điện', meaning: 'Ví người gầy cao như que củi' },
    { cn: '饭桶', py: 'fàntǒng', literal: 'Thùng cơm', meaning: 'Chỉ người ăn nhiều nhưng kém việc' },
    { cn: '加油', py: 'jiāyóu', literal: 'Đổ thêm dầu', meaning: 'Cố lên! Tiếp thêm động lực' },
  ],
  breakfastComparison: [
    {
      cn: '油条和豆浆',
      py: 'Yóutiáo hé dòujiāng',
      vi: 'Bánh quẩy nóng & Sữa đậu nành — bữa sáng kinh điển khắp Trung Quốc',
    },
    {
      cn: '包子 · 饺子',
      py: 'Bāozi · Jiǎozi',
      vi: 'Bánh bao hấp nhân thịt/rau & Sủi cảo — tiện mang đi làm buổi sáng',
    },
    {
      cn: '米线 · 汤面',
      py: 'Mǐxiàn · Tāngmiàn',
      vi: 'Bún/Mì nước dùng đậm đà (thịnh hành ở Vân Nam và miền Bắc Trung Quốc)',
    },
    {
      cn: '中式点心',
      py: 'Zhōngshì diǎnxīn',
      vi: 'Dim Sum (há cảo, xíu mại, bánh cuốn tôm, chân gà tàu xì) ăn sáng kèm trà',
    },
  ],
};

export const HSK_30_LEVELS = [
  {
    stage: 'Sơ cấp (Bậc 1–3)',
    level: 'Bậc 1 · CEFR A1',
    words: '500 từ · 300 chữ Hán',
    desc: 'Chào hỏi, giới thiệu bản thân và giao tiếp cơ bản hằng ngày; chú trọng nhận diện & viết tay mặt chữ.',
  },
  {
    stage: 'Sơ cấp (Bậc 1–3)',
    level: 'Bậc 2 · CEFR A2',
    words: '1.272 từ · 600 chữ Hán',
    desc: 'Giao tiếp đơn giản về gia đình, mua sắm, ăn uống, đi lại và du lịch cơ bản.',
  },
  {
    stage: 'Sơ cấp (Bậc 1–3)',
    level: 'Bậc 3 · CEFR B1',
    words: '2.245 từ · 900 chữ Hán',
    desc: 'Xoay sở các tình huống phức tạp trong đời sống, công việc, du lịch tự túc và văn hóa cơ bản.',
  },
  {
    stage: 'Trung cấp (Bậc 4–6)',
    level: 'Bậc 4 · CEFR B2',
    words: '3.245 từ · 1.200 chữ Hán',
    desc: 'Đọc hiểu văn bản văn hóa, xã hội, tin tức và bắt đầu kỹ năng dịch chuyển ngữ cơ bản.',
  },
  {
    stage: 'Trung cấp (Bậc 4–6)',
    level: 'Bậc 5 · CEFR B2+/C1',
    words: '4.316 từ · 1.500 chữ Hán',
    desc: 'Thảo luận chủ đề kinh tế, môi trường, khoa học, lịch sử và viết luận trình bày quan điểm cá nhân.',
  },
  {
    stage: 'Trung cấp (Bậc 4–6)',
    level: 'Bậc 6 · CEFR C1',
    words: '5.456 từ · 1.800 chữ Hán',
    desc: 'Đọc tin tức chuyên sâu, thuyết trình, tranh luận và viết bài luận dài không cần từ điển.',
  },
  {
    stage: 'Cao cấp (Bậc 7–9)',
    level: 'Bậc 7–9 · CEFR C2',
    words: '11.092 từ · 3.000 chữ Hán',
    desc: 'Bài thi gộp đánh giá thang điểm cho nghiên cứu sinh, biên phiên dịch chuyên nghiệp (hiểu sâu thành ngữ, điển tích và dịch thuật).',
  },
];

export const HSK_EXAM_TIPS = [
  {
    title: 'Mẹo sắp xếp câu đọc hiểu HSK 4–5 (排列顺序)',
    summary: 'Tìm cặp quan hệ từ (因为…所以, 虽然…但是, 由于…结果, 不但…而且) để ghép nhanh vị trí trước–sau.',
    details: 'Xác định câu mở đầu thường giới thiệu danh từ/sự việc chung, còn câu chứa đại từ (他/它/这/因此) hoặc từ chuyển ngoặt (却/还/结果) luôn đứng sau.',
  },
  {
    title: 'Mẹo xếp từ thành câu HSK 3–4 (完成句子)',
    summary: 'Nhận diện nhanh cụm cố định: 在/正在 + V, V + 了/着/过, câu chữ 把 / 被 / 比 / 跟…一样.',
    details: 'Với câu kiêm ngữ (让/叫/使/派), xếp theo khung S + V1 + O1 + V2; với động từ 2 tân ngữ (给/送/告诉/禁止), đặt tân ngữ chỉ người trước rồi tới vật.',
  },
  {
    title: 'Cách đặt câu theo tranh phần Viết HSK 4',
    summary: 'Quan sát 3 yếu tố trong ảnh (Ai + Đang làm gì + Với vật gì) và lồng ghép đúng từ khóa cho sẵn.',
    details: 'Nếu đề cho danh từ, dùng làm chủ ngữ hoặc tân ngữ; nếu cho động từ/tính từ, kết hợp nhanh với mẫu 正在…呢, 很 + Tính từ hoặc câu chữ 把 để đảm bảo đúng ngữ pháp.',
  },
  {
    title: 'Lưu ý viết đoạn văn 80 chữ HSK 5',
    summary: 'Nối đủ 5 từ vựng đề bài vào một câu chuyện đời thường có mở–thân–kết rõ ràng, tránh viết câu quá dài dễ sai ngữ pháp.',
    details: 'Ưu tiên dùng các cấu trúc quen thuộc (通过…, 因为…所以…, 不但…而且…) và dành 2 phút cuối kiểm tra lại nét chữ Hán tránh viết sai tự dạng tương đồng.',
  },
];
