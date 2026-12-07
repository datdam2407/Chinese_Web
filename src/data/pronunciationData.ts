import type { PinyinGroup, ToneRule } from '../types/learning';

export const INITIALS_GROUPS: PinyinGroup[] = [
  {
    name: 'Nhóm âm hai môi & môi răng (b, p, m, f)',
    description:
      'Âm phát ra từ hai môi hoặc môi dưới chạm răng trên. Lưu ý phân biệt âm bật hơi "p" và không bật hơi "b".',
    items: [
      { symbol: 'b', sampleChar: '波', samplePinyin: 'bō', guide: 'Đọc gần như chữ "p" nhẹ không bật hơi (không rung thanh quản).' },
      { symbol: 'p', sampleChar: '坡', samplePinyin: 'pō', guide: 'Đọc như "ph" nhưng khép môi rồi bật luồng hơi mạnh ra ngoài.' },
      { symbol: 'm', sampleChar: '摸', samplePinyin: 'mō', guide: 'Đọc tương tự âm "m" trong tiếng Việt.' },
      { symbol: 'f', sampleChar: '佛', samplePinyin: 'fó', guide: 'Răng trên chạm nhẹ môi dưới, thổi hơi ra giống âm "ph".' },
    ],
  },
  {
    name: 'Nhóm âm đầu lưỡi giữa (d, t, n, l)',
    description: 'Đầu lưỡi chạm vào chân răng trên khi phát âm.',
    items: [
      { symbol: 'd', sampleChar: '得', samplePinyin: 'dé', guide: 'Đọc gần như âm "t" trong tiếng Việt, không bật hơi.' },
      { symbol: 't', sampleChar: '特', samplePinyin: 'tè', guide: 'Đọc như âm "th" trong tiếng Việt nhưng bật hơi mạnh hơn.' },
      { symbol: 'n', sampleChar: '呢', samplePinyin: 'ne', guide: 'Đọc tương tự âm "n" trong tiếng Việt, hơi đi qua mũi.' },
      { symbol: 'l', sampleChar: '勒', samplePinyin: 'lè', guide: 'Đọc tương tự âm "l" trong tiếng Việt.' },
    ],
  },
  {
    name: 'Nhóm âm cuống lưỡi (g, k, h)',
    description: 'Cuống lưỡi nâng lên chạm vào vòm mềm.',
    items: [
      { symbol: 'g', sampleChar: '哥', samplePinyin: 'gē', guide: 'Đọc gần như "c/k" trong tiếng Việt, không bật hơi.' },
      { symbol: 'k', sampleChar: '科', samplePinyin: 'kē', guide: 'Đọc như "kh" nhưng bật hơi mạnh từ cuống họng.' },
      { symbol: 'h', sampleChar: '喝', samplePinyin: 'hē', guide: 'Đọc lai giữa "h" và "kh" nhẹ trong tiếng Việt.' },
    ],
  },
  {
    name: 'Nhóm âm mặt lưỡi (j, q, x)',
    description: 'Mặt lưỡi chạm vòm cứng, chỉ đi với vần bắt đầu bằng i hoặc ü.',
    items: [
      { symbol: 'j', sampleChar: '机', samplePinyin: 'jī', guide: 'Đọc gần như "ch" nhẹ không bật hơi, miệng dẹt.' },
      { symbol: 'q', sampleChar: '七', samplePinyin: 'qī', guide: 'Giống "ch" nhưng đẩy luồng hơi mạnh qua khe mặt lưỡi.' },
      { symbol: 'x', sampleChar: '西', samplePinyin: 'xī', guide: 'Đọc gần như "x" nhẹ, đầu lưỡi hạ xuống răng dưới.' },
    ],
  },
  {
    name: 'Nhóm âm uốn lưỡi (zh, ch, sh, r)',
    description: 'Đầu lưỡi cong lên chạm vào phần ngạc cứng phía trên.',
    items: [
      { symbol: 'zh', sampleChar: '知', samplePinyin: 'zhī', guide: 'Cong lưỡi đọc gần như "tr" nhẹ, không bật hơi.' },
      { symbol: 'ch', sampleChar: '吃', samplePinyin: 'chī', guide: 'Cong lưỡi như "zh" nhưng bật luồng hơi mạnh ra ngoài.' },
      { symbol: 'sh', sampleChar: '师', samplePinyin: 'shī', guide: 'Cong lưỡi đọc giống âm "s" nặng trong tiếng Việt.' },
      { symbol: 'r', sampleChar: '日', samplePinyin: 'rì', guide: 'Cong lưỡi đọc như "r/d" nhưng không rung mạnh.' },
    ],
  },
  {
    name: 'Nhóm âm đầu lưỡi trước (z, c, s)',
    description: 'Đầu lưỡi đặt thẳng sát sau răng cửa trên, không cong lưỡi.',
    items: [
      { symbol: 'z', sampleChar: '资', samplePinyin: 'zī', guide: 'Đầu lưỡi chạm răng trên, đọc như "ch/tx" không bật hơi.' },
      { symbol: 'c', sampleChar: '次', samplePinyin: 'cì', guide: 'Vị trí giống "z" nhưng bật hơi mạnh ("x/tx" bật hơi).' },
      { symbol: 's', sampleChar: '思', samplePinyin: 'sī', guide: 'Đọc giống âm "x" trong tiếng Việt, hơi xì nhẹ qua kẽ răng.' },
    ],
  },
];

export const FINALS_GROUPS: PinyinGroup[] = [
  {
    name: '6 Nguyên âm đơn (Vận mẫu đơn)',
    description: 'Nền tảng tạo nên toàn bộ các vần phức hợp trong tiếng Trung.',
    items: [
      { symbol: 'a', sampleChar: '啊', samplePinyin: 'ā', guide: 'Mở rộng miệng đọc "a" rõ ràng.' },
      { symbol: 'o', sampleChar: '喔', samplePinyin: 'ō', guide: 'Tròn môi đọc hơi ngả về "ô/ua".' },
      { symbol: 'e', sampleChar: '鹅', samplePinyin: 'é', guide: 'Đọc gần như "ơ" sâu trong cổ họng (sau i/ü đọc là ê).' },
      { symbol: 'i', sampleChar: '衣', samplePinyin: 'yī', guide: 'Kéo khóe miệng, đọc như "i" tiếng Việt (sau z,c,s,zh,ch,sh,r đọc là ư).' },
      { symbol: 'u', sampleChar: '乌', samplePinyin: 'wū', guide: 'Tròn môi chu về phía trước, đọc như "u".' },
      { symbol: 'ü', sampleChar: '鱼', samplePinyin: 'yú', guide: 'Môi giữ khẩu hình chữ "u" nhưng phát âm chữ "i" (tròn môi).' },
    ],
  },
  {
    name: 'Nguyên âm kép phổ biến',
    description: 'Ghép hai hoặc ba nguyên âm đơn lại và lướt mượt từ âm đầu sang âm cuối.',
    items: [
      { symbol: 'ai', sampleChar: '爱', samplePinyin: 'ài', guide: 'Đọc như "ai" trong tiếng Việt.' },
      { symbol: 'ei', sampleChar: '黑', samplePinyin: 'hēi', guide: 'Đọc gần như "ây" trong tiếng Việt.' },
      { symbol: 'ao', sampleChar: '好', samplePinyin: 'hǎo', guide: 'Đọc giống "ao", kết thúc hơi tròn môi.' },
      { symbol: 'ou', sampleChar: '口', samplePinyin: 'kǒu', guide: 'Đọc như "âu" nhưng đầu âm tròn môi hơn.' },
      { symbol: 'ia', sampleChar: '家', samplePinyin: 'jiā', guide: 'Lướt nhanh từ "i" sang "a".' },
      { symbol: 'ie', sampleChar: '姐', samplePinyin: 'jiě', guide: 'Đọc như "i-ê" trong tiếng Việt.' },
      { symbol: 'ua', sampleChar: '花', samplePinyin: 'huā', guide: 'Đọc như "oa" (u-a).' },
      { symbol: 'uo', sampleChar: '国', samplePinyin: 'guó', guide: 'Đọc như "uô" tròn môi.' },
    ],
  },
  {
    name: 'Vận mẫu mũi (Âm n & ng)',
    description: 'Phân biệt rõ vần kết thúc bằng âm mũi trước (-n) và âm mũi sau (-ng).',
    items: [
      { symbol: 'an', sampleChar: '安', samplePinyin: 'ān', guide: 'Đọc như "an", kết thúc đầu lưỡi chạm lợi trên.' },
      { symbol: 'en', sampleChar: '人', samplePinyin: 'rén', guide: 'Đọc gần như "ân" (không phải "en").' },
      { symbol: 'in', sampleChar: '新', samplePinyin: 'xīn', guide: 'Đọc như "in" trong tiếng Việt.' },
      { symbol: 'ang', sampleChar: '帮', samplePinyin: 'bāng', guide: 'Đọc như "ang", hơi vang ở cuống họng.' },
      { symbol: 'eng', sampleChar: '风', samplePinyin: 'fēng', guide: 'Đọc như "âng" vang trong cổ họng.' },
      { symbol: 'ong', sampleChar: '中', samplePinyin: 'zhōng', guide: 'Đọc như "ung" tròn môi.' },
    ],
  },
];

export const TONE_RULES: ToneRule[] = [
  {
    id: 'four-tones',
    title: 'Hệ thống 4 thanh điệu cơ bản + Thanh nhẹ',
    summary: 'Thanh 1 (ā) ngang cao · Thanh 2 (á) đi lên · Thanh 3 (ǎ) xuống rồi lên · Thanh 4 (à) dứt khoát xuống thấp.',
    detail:
      'Thanh điệu trong tiếng Trung quyết định hoàn toàn nghĩa của từ. Ngoài 4 thanh chính, thanh nhẹ (không đánh dấu) đọc ngắn, nhẹ và phụ thuộc cao độ của âm tiết đứng trước.',
    examples: [
      { original: 'mā', changed: 'Thanh 1 (55)', hanzi: '妈', meaning: 'Mẹ' },
      { original: 'má', changed: 'Thanh 2 (35)', hanzi: '麻', meaning: 'Cây gai / tê' },
      { original: 'mǎ', changed: 'Thanh 3 (214)', hanzi: '马', meaning: 'Con ngựa' },
      { original: 'mà', changed: 'Thanh 4 (51)', hanzi: '骂', meaning: 'Mắng' },
    ],
  },
  {
    id: 'tone-3-sandhi',
    title: 'Biến điệu của hai thanh 3 đi liền nhau',
    summary: 'Thanh 3 + Thanh 3 → đọc thành Thanh 2 + Thanh 3.',
    detail:
      'Khi hai âm tiết mang thanh 3 đứng cạnh nhau, âm tiết thứ nhất biến đổi đọc thành thanh 2 (giọng đi lên), âm tiết thứ hai giữ nguyên thanh 3 (hoặc đọc nửa thanh 3). Lưu ý: trên mặt chữ Pinyin vẫn viết thanh 3 gốc.',
    examples: [
      { original: 'nǐ + hǎo', changed: 'ní hǎo', hanzi: '你好', meaning: 'Xin chào' },
      { original: 'hěn + hǎo', changed: 'hén hǎo', hanzi: '很好', meaning: 'Rất tốt' },
      { original: 'kě + yǐ', changed: 'ké yǐ', hanzi: '可以', meaning: 'Có thể' },
    ],
  },
  {
    id: 'bu-sandhi',
    title: 'Quy tắc biến điệu của "不" (bù)',
    summary: '不 đứng trước Thanh 4 → đọc thành "bú" (Thanh 2).',
    detail:
      'Chữ 不 mang thanh 4 gốc (bù). Khi đứng trước âm tiết mang thanh 1, 2, 3 thì vẫn đọc là bù; nhưng khi đứng trước âm tiết mang thanh 4 khác thì đọc thành bú.',
    examples: [
      { original: 'bù + shì', changed: 'bú shì', hanzi: '不是', meaning: 'Không phải' },
      { original: 'bù + yào', changed: 'bú yào', hanzi: '不要', meaning: 'Không cần / Đừng' },
      { original: 'bù + qù', changed: 'bú qù', hanzi: '不去', meaning: 'Không đi' },
      { original: 'bù + hǎo', changed: 'bù hǎo', hanzi: '不好', meaning: 'Không tốt (giữ nguyên)' },
    ],
  },
  {
    id: 'yi-sandhi',
    title: 'Quy tắc biến điệu của "一" (yī)',
    summary: 'Đọc số đếm là yī · Trước Thanh 4 đọc thành yí · Trước Thanh 1, 2, 3 đọc thành yì.',
    detail:
      'Khi đếm số (一, 二, 三...) hoặc đứng ở cuối từ (第一), chữ 一 giữ thanh 1 (yī). Khi đi trong từ ghép: đứng trước thanh 4 đọc thành thanh 2 (yí), đứng trước thanh 1/2/3 đọc thành thanh 4 (yì).',
    examples: [
      { original: 'yī + gè', changed: 'yí gè', hanzi: '一个', meaning: 'Một cái (trước thanh 4)' },
      { original: 'yī + xià', changed: 'yí xià', hanzi: '一下', meaning: 'Một chút (trước thanh 4)' },
      { original: 'yī + tiān', changed: 'yì tiān', hanzi: '一天', meaning: 'Một ngày (trước thanh 1)' },
      { original: 'yī + qǐ', changed: 'yì qǐ', hanzi: '一起', meaning: 'Cùng nhau (trước thanh 3)' },
    ],
  },
];

export interface ToneDetailItem {
  tone: string;
  mark: string;
  contour: string;
  sampleChar: string;
  samplePinyin: string;
  meaning: string;
  guide: string;
}

export const TONES_OVERVIEW: ToneDetailItem[] = [
  {
    tone: 'Thanh 1 (Âm bình)',
    mark: 'ā',
    contour: '55 · Ngang cao',
    sampleChar: '妈',
    samplePinyin: 'mā',
    meaning: 'Mẹ',
    guide: 'Giữ âm cao đều từ đầu đến cuối, không lên không xuống.',
  },
  {
    tone: 'Thanh 2 (Dương bình)',
    mark: 'á',
    contour: '35 · Đi lên',
    sampleChar: '麻',
    samplePinyin: 'má',
    meaning: 'Cây gai / Tê',
    guide: 'Đọc từ mức trung bình vút lên cao, gần giống dấu sắc kéo dài.',
  },
  {
    tone: 'Thanh 3 (Thượng thanh)',
    mark: 'ǎ',
    contour: '214 · Xuống rồi lên',
    sampleChar: '马',
    samplePinyin: 'mǎ',
    meaning: 'Con ngựa',
    guide: 'Hạ giọng xuống thấp nhất rồi vòng nhẹ lên (giống dấu hỏi trầm).',
  },
  {
    tone: 'Thanh 4 (Khứ thanh)',
    mark: 'à',
    contour: '51 · Xuống dứt khoát',
    sampleChar: '骂',
    samplePinyin: 'mà',
    meaning: 'Mắng',
    guide: 'Rơi mạnh và dứt khoát từ đỉnh cao nhất xuống đáy thấp nhất.',
  },
  {
    tone: 'Thanh nhẹ (Khinh thanh)',
    mark: 'a',
    contour: 'Không dấu · Ngắn nhẹ',
    sampleChar: '吗',
    samplePinyin: 'ma',
    meaning: 'Trợ từ hỏi "à/không"',
    guide: 'Đọc lướt, nhẹ và ngắn hơn hẳn các âm tiết mang thanh điệu đầy đủ.',
  },
];

export interface PinyinSpellingRule {
  title: string;
  rule: string;
  exampleCn: string;
  examplePy: string;
  exampleVi: string;
}

export const PINYIN_SPELLING_RULES: PinyinSpellingRule[] = [
  {
    title: 'Quy tắc bỏ hai chấm trên "ü" sau j, q, x, y',
    rule: 'Nhóm j, q, x và y khi ghép với ü luôn viết gọn thành ju, qu, xu, yu (vẫn đọc tròn môi âm ü). Riêng n, l vẫn giữ nguyên dấu hai chấm: nü, lü.',
    exampleCn: '女 · 绿 · 去 · 鱼',
    examplePy: 'nǚ · lǜ · qù · yú',
    exampleVi: 'Phụ nữ · Xanh lá · Đi · Con cá',
  },
  {
    title: 'Thứ tự ưu tiên đánh dấu thanh điệu',
    rule: 'Dấu thanh luôn đặt trên nguyên âm mở rộng nhất theo thứ tự: a > o > e > i > u > ü. Riêng cặp iu / ui thì đánh dấu vào chữ cái đứng sau (liù, duì).',
    exampleCn: '好 · 对 · 六 · 家',
    examplePy: 'hǎo · duì · liù · jiā',
    exampleVi: 'Tốt · Đúng · Số sáu · Gia đình',
  },
  {
    title: 'Âm tiết đứng một mình bắt đầu bằng i, u, ü',
    rule: 'Khi đứng đầu âm tiết không có thanh mẫu, i viết thành yi/y-, u viết thành wu/w-, và ü thêm y thành yu.',
    exampleCn: '一 · 五 · 月 · 我',
    examplePy: 'yī · wǔ · yuè · wǒ',
    exampleVi: 'Số 1 · Số 5 · Mặt trăng · Tôi',
  },
  {
    title: 'Âm uốn lưỡi (儿化音 - Erhua)',
    rule: 'Trong khẩu ngữ miền Bắc Trung Quốc, chữ 儿 nối liền vào âm tiết trước tạo thành âm cong lưỡi ở cuối.',
    exampleCn: '一点儿 · 好玩儿 · 哪儿',
    examplePy: 'yìdiǎnr · hǎowánr · nǎr',
    exampleVi: 'Một chút · Vui · Ở đâu',
  },
];

export interface MultiToneWord {
  hanzi: string;
  readings: { pinyin: string; meaning: string }[];
  sentenceCn: string;
  sentencePy: string;
  sentenceVi: string;
}

export const MULTITONE_WORDS: MultiToneWord[] = [
  {
    hanzi: '长',
    readings: [
      { pinyin: 'cháng', meaning: 'Dài (tính từ)' },
      { pinyin: 'zhǎng', meaning: 'Lớn lên, trưởng thành, trưởng phòng' },
    ],
    sentenceCn: '这条路很长，孩子也长大了。',
    sentencePy: 'Zhè tiáo lù hěn cháng, háizi yě zhǎngdà le.',
    sentenceVi: 'Con đường này rất dài, đứa trẻ cũng lớn lên rồi.',
  },
  {
    hanzi: '觉',
    readings: [
      { pinyin: 'jué', meaning: 'Cảm thấy (觉得)' },
      { pinyin: 'jiào', meaning: 'Giấc ngủ (睡觉)' },
    ],
    sentenceCn: '我觉得很困，想早点儿睡觉。',
    sentencePy: 'Wǒ juéde hěn kùn, xiǎng zǎodiǎnr shuìjiào.',
    sentenceVi: 'Tôi cảm thấy rất buồn ngủ, muốn đi ngủ sớm một chút.',
  },
  {
    hanzi: '行',
    readings: [
      { pinyin: 'xíng', meaning: 'Đi, được, ổn (旅行, 行吗)' },
      { pinyin: 'háng', meaning: 'Hàng, ngành nghề, ngân hàng (银行)' },
    ],
    sentenceCn: '我去银行换钱，行吗？',
    sentencePy: 'Wǒ qù yínháng huàn qián, xíng ma?',
    sentenceVi: 'Tôi đi ngân hàng đổi tiền, được không?',
  },
  {
    hanzi: '还',
    readings: [
      { pinyin: 'hái', meaning: 'Vẫn, còn (还是, 还有)' },
      { pinyin: 'huán', meaning: 'Trả lại (还书, 还钱)' },
    ],
    sentenceCn: '他还没有把那本书还给我。',
    sentencePy: 'Tā hái méiyǒu bǎ nà běn shū huán gěi wǒ.',
    sentenceVi: 'Anh ấy vẫn chưa trả cuốn sách đó lại cho tôi.',
  },
  {
    hanzi: '得',
    readings: [
      { pinyin: 'dé', meaning: 'Đạt được (得到)' },
      { pinyin: 'de', meaning: 'Trợ từ bổ ngữ (跑得快)' },
      { pinyin: 'děi', meaning: 'Phải, cần phải' },
    ],
    sentenceCn: '你跑得这么快，我得加把劲了。',
    sentencePy: 'Nǐ pǎo de zhème kuài, wǒ děi jiā bǎ jìn le.',
    sentenceVi: 'Bạn chạy nhanh thế này, tôi phải cố gắng thêm rồi.',
  },
  {
    hanzi: '乐',
    readings: [
      { pinyin: 'lè', meaning: 'Vui vẻ (快乐)' },
      { pinyin: 'yuè', meaning: 'Âm nhạc (音乐)' },
    ],
    sentenceCn: '听音乐让我觉得很快乐。',
    sentencePy: 'Tīng yīnyuè ràng wǒ juéde hěn kuàilè.',
    sentenceVi: 'Nghe âm nhạc khiến tôi cảm thấy rất vui vẻ.',
  },
  {
    hanzi: '重',
    readings: [
      { pinyin: 'zhòng', meaning: 'Nặng, quan trọng (重要)' },
      { pinyin: 'chóng', meaning: 'Lặp lại, trùng (重复, 重新)' },
    ],
    sentenceCn: '这个重点请大家再重复一遍。',
    sentencePy: 'Zhège zhòngdiǎn qǐng dàjiā zài chóngfù yí biàn.',
    sentenceVi: 'Trọng điểm này mời mọi người nhắc lại một lượt nữa.',
  },
  {
    hanzi: '着',
    readings: [
      { pinyin: 'zhe', meaning: 'Đang / trạng thái duy trì (看着)' },
      { pinyin: 'zháo', meaning: 'Trúng, ngủ thiếp, lo lắng (睡着, 着急)' },
      { pinyin: 'zhāo', meaning: 'Chiêu thức, kế sách' },
    ],
    sentenceCn: '你别着急，先坐着喝杯茶。',
    sentencePy: 'Nǐ bié zháojí, xiān zuòzhe hē bēi chá.',
    sentenceVi: 'Bạn đừng lo lắng, cứ ngồi uống chén trà đã.',
  },
  {
    hanzi: '单',
    readings: [
      { pinyin: 'dān', meaning: 'Đơn lẻ, hóa đơn (简单, 菜单)' },
      { pinyin: 'shàn', meaning: 'Họ Thiện' },
      { pinyin: 'chán', meaning: 'Thiền vu (Chanyu)' },
    ],
    sentenceCn: '这道题其实很简单，点单也很快。',
    sentencePy: 'Zhè dào tí qíshí hěn jiǎndān, diǎndān yě hěn kuài.',
    sentenceVi: 'Câu hỏi này thực ra rất đơn giản, gọi món cũng rất nhanh.',
  },
  {
    hanzi: '折',
    readings: [
      { pinyin: 'zhé', meaning: 'Giảm giá, bẻ gãy (打折)' },
      { pinyin: 'shé', meaning: 'Lỗ vốn, gãy' },
      { pinyin: 'zhē', meaning: 'Lật, xoay (折腾)' },
    ],
    sentenceCn: '这家商店今天打八折。',
    sentencePy: 'Zhè jiā shāngdiàn jīntiān dǎ bā zhé.',
    sentenceVi: 'Cửa hàng này hôm nay giảm giá 20% (còn 8 phần).',
  },
];

export interface SimilarCharPair {
  a: { cn: string; py: string; vi: string };
  b: { cn: string; py: string; vi: string };
  tip: string;
}

export const SIMILAR_CHARS: SimilarCharPair[] = [
  {
    a: { cn: '人', py: 'rén', vi: 'Người (Nhân)' },
    b: { cn: '入', py: 'rù', vi: 'Vào (Nhập)' },
    tip: 'Chữ 人 nét phẩy dài vượt trên nét mác; chữ 入 nét mác đội lên cao hơn nét phẩy.',
  },
  {
    a: { cn: '大', py: 'dà', vi: 'To lớn' },
    b: { cn: '太', py: 'tài', vi: 'Quá, lắm' },
    tip: '太 thêm một dấu chấm phía dưới chữ 大.',
  },
  {
    a: { cn: '土', py: 'tǔ', vi: 'Đất (Thổ)' },
    b: { cn: '士', py: 'shì', vi: 'Học sĩ, binh sĩ' },
    tip: 'Chữ 土 nét ngang dưới dài hơn nét trên; chữ 士 nét ngang trên dài hơn nét dưới.',
  },
  {
    a: { cn: '未', py: 'wèi', vi: 'Chưa (Vị)' },
    b: { cn: '末', py: 'mò', vi: 'Cuối cùng (Mạt)' },
    tip: 'Chữ 未 nét ngang trên ngắn hơn nét dưới; chữ 末 nét ngang trên dài hơn nét dưới.',
  },
  {
    a: { cn: '木', py: 'mù', vi: 'Cây, gỗ' },
    b: { cn: '本', py: 'běn', vi: 'Gốc rễ, cuốn' },
    tip: '本 thêm một nét ngang ở phần gốc dưới thân cây 木.',
  },
  {
    a: { cn: '我', py: 'wǒ', vi: 'Tôi' },
    b: { cn: '找', py: 'zhǎo', vi: 'Tìm kiếm' },
    tip: '找 bắt đầu bằng bộ Tài gảy 扌 (bàn tay tìm đồ), ít nét phẩy trên đầu hơn 我.',
  },
  {
    a: { cn: '己', py: 'jǐ', vi: 'Bản thân' },
    b: { cn: '已', py: 'yǐ', vi: 'Đã (dĩ nhiên)' },
    tip: '己 mở hoàn toàn nét sổ gập; 已 nhô nửa đường; 巳 (Tỵ) khép kín.',
  },
  {
    a: { cn: '洒', py: 'sǎ', vi: 'Rắc, vẩy nước' },
    b: { cn: '酒', py: 'jiǔ', vi: 'Rượu' },
    tip: 'Cả hai đều có 3 chấm Thủy 氵, nhưng chữ 酒 có thêm nét ngang đáy ở chữ 酉 (bình rượu).',
  },
  {
    a: { cn: '师', py: 'shī', vi: 'Thầy giáo' },
    b: { cn: '帅', py: 'shuài', vi: 'Đẹp trai' },
    tip: '师 có nét ngang trên đầu phần phải; 帅 không có nét ngang đó.',
  },
  {
    a: { cn: '千', py: 'qiān', vi: 'Một nghìn' },
    b: { cn: '干', py: 'gān', vi: 'Khô hạn, làm' },
    tip: '千 nét trên là nét phẩy xiên 丿; 干 nét trên là nét ngang thẳng 一.',
  },
];

export interface HomophonePair {
  pinyin: string;
  wordA: { cn: string; vi: string };
  wordB: { cn: string; vi: string };
}

export const HOMOPHONE_PAIRS: HomophonePair[] = [
  {
    pinyin: 'xiāngjiāo / xiàngjiāo',
    wordA: { cn: '香蕉', vi: 'Quả chuối' },
    wordB: { cn: '橡胶', vi: 'Cao su' },
  },
  {
    pinyin: 'shǒushì',
    wordA: { cn: '手势', vi: 'Cử chỉ, điệu bộ tay' },
    wordB: { cn: '首饰', vi: 'Đồ trang sức' },
  },
  {
    pinyin: 'bēijù',
    wordA: { cn: '悲剧', vi: 'Bi kịch' },
    wordB: { cn: '杯具', vi: 'Bộ cốc chén' },
  },
  {
    pinyin: 'yǎnjìng / yǎnjīng',
    wordA: { cn: '眼镜', vi: 'Kính mắt' },
    wordB: { cn: '眼睛', vi: 'Đôi mắt' },
  },
  {
    pinyin: 'xīngxing / xīngxīng',
    wordA: { cn: '星星', vi: 'Ngôi sao' },
    wordB: { cn: '猩猩', vi: 'Con đười ươi' },
  },
  {
    pinyin: 'gōngjī',
    wordA: { cn: '公鸡', vi: 'Con gà trống' },
    wordB: { cn: '攻击', vi: 'Tấn công' },
  },
];
