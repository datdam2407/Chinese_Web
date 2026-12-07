import type { ExamItem } from '../types/learning';

export const EXAMS_DATA: ExamItem[] = [
  {
    id: 'hsk1-01',
    code: 'H10901',
    level: 'HSK 1',
    title: 'Đề Thi HSK 1 và Đáp Án — Mã H10901',
    type: 'Đề chuẩn Hanban',
    questions: 40,
    duration: '40 phút',
    downloads: '4.2k',
    structure:
      'Gồm 2 phần: Nghe hiểu (20 câu - 15 phút) và Đọc hiểu (20 câu - 17 phút). Toàn bộ đề có kèm phiên âm Pinyin hỗ trợ người mới.',
    miniQuiz: [
      {
        q: 'Nghe/Đọc hội thoại: "女：请问，李老师在吗？ 男：他不在，他去医院了。" — 李老师去哪儿了？',
        audioText: '请问，李老师在吗？他不在，他去医院了。',
        options: ['去学校了', '去医院了', '去商店了'],
        answer: 1,
        explanation: 'Người nam nói rõ "他去医院了" (Thầy Lý đã đi bệnh viện rồi).',
      },
      {
        q: 'Chọn nghĩa đúng của từ: "高兴" (gāoxìng)',
        audioText: '高兴',
        options: ['Vui vẻ, phấn khởi', 'Mệt mỏi', 'Bận rộn'],
        answer: 0,
        explanation: '高兴 (gāoxìng) là tính từ mang nghĩa vui vẻ, phấn khởi.',
      },
    ],
  },
  {
    id: 'hsk2-01',
    code: 'H21004',
    level: 'HSK 2',
    title: 'Đề Thi HSK 2 và Đáp Án — Mã H21004',
    type: 'Đề chuẩn Hanban',
    questions: 60,
    duration: '55 phút',
    downloads: '3.5k',
    structure:
      'Gồm 35 câu Nghe hiểu và 25 câu Đọc hiểu. Kiểm tra vốn 300 từ vựng sơ cấp và các mẫu câu giao tiếp hàng ngày.',
    miniQuiz: [
      {
        q: 'Điền từ thích hợp: "昨天下雨了，所以今天天气很______。"',
        audioText: '昨天下雨了，所以今天天气很凉快。',
        options: ['凉快 (mát mẻ)', '生病 (ốm)', '着急 (lo lắng)'],
        answer: 0,
        explanation: 'Sau khi trời mưa ("昨天下雨了"), thời tiết thường mát mẻ ("凉快").',
      },
      {
        q: 'Từ nào chỉ phương tiện giao thông?',
        options: ['西瓜', '公共汽车', '铅笔'],
        answer: 1,
        explanation: '公共汽车 (gōnggòng qìchē) nghĩa là xe buýt.',
      },
    ],
  },
  {
    id: 'hsk3-01',
    code: 'H31002',
    level: 'HSK 3',
    title: 'Đề Thi HSK 3 và Đáp Án — Mã H31002',
    type: 'Đề thật + Giải thích',
    questions: 80,
    duration: '90 phút',
    downloads: '6.8k',
    structure:
      'Gồm 3 kỹ năng: Nghe hiểu (40 câu), Đọc hiểu (30 câu) và Viết (10 câu sắp xếp từ & điền chữ Hán). Đề không còn Pinyin.',
    miniQuiz: [
      {
        q: 'Sắp xếp thành câu đúng: "图书馆 / 离 / 我家 / 很近"',
        options: ['我家图书馆离很近', '图书馆离我家很近', '很近离我家图书馆'],
        answer: 1,
        explanation: 'Cấu trúc khoảng cách: A + 离 + B + 很近/很远 (Thư viện cách nhà tôi rất gần).',
      },
      {
        q: 'Điền liên từ đúng: "______今天下雨，但是他还是去上课。"',
        audioText: '虽然今天下雨，但是他还是去上课。',
        options: ['因为', '虽然', '而且'],
        answer: 1,
        explanation: 'Cặp liên từ tương phản "虽然……，但是……" (Tuy... nhưng...).',
      },
    ],
  },
  {
    id: 'hsk4-01',
    code: 'H41005',
    level: 'HSK 4',
    title: 'Đề Thi HSK 4 và Đáp Án — Mã H41005',
    type: 'Đề chuẩn Săn học bổng',
    questions: 100,
    duration: '105 phút',
    downloads: '8.1k',
    structure:
      'Nghe hiểu (45 câu), Đọc hiểu (40 câu) và Viết (15 câu: 10 câu xếp từ + 5 câu đặt câu theo tranh và từ cho sẵn).',
    miniQuiz: [
      {
        q: 'Chọn từ thích hợp: "不管遇到什么困难，他从来不轻易______。"',
        audioText: '不管遇到什么困难，他从来不轻易放弃。',
        options: ['放弃 (từ bỏ)', '放心 (yên tâm)', '方向 (phương hướng)'],
        answer: 0,
        explanation: '放弃 (fàngqì) là động từ "từ bỏ", phù hợp ngữ cảnh vượt qua khó khăn.',
      },
      {
        q: 'Sắp xếp thứ tự đúng: A. 只要坚持下去  B. 就一定能取得成功  C. 即使遇到困难',
        options: ['C - A - B', 'B - A - C', 'A - C - B'],
        answer: 0,
        explanation: 'Cho dù gặp khó khăn (C), chỉ cần kiên trì tiếp tục (A), thì nhất định sẽ đạt được thành công (B).',
      },
    ],
  },
  {
    id: 'hsk5-01',
    code: 'H51003',
    level: 'HSK 5',
    title: 'Đề Thi HSK 5 và Đáp Án — Mã H51003',
    type: 'Đề mô phỏng mới nhất',
    questions: 100,
    duration: '125 phút',
    downloads: '4.4k',
    structure:
      'Nghe hiểu (45 câu), Đọc hiểu (45 câu) và Viết (10 câu: 8 câu xếp từ + 1 đoạn văn 80 chữ dùng 5 từ + 1 đoạn văn theo tranh).',
    miniQuiz: [
      {
        q: 'Từ nào đồng nghĩa gần nhất với "渐渐" (dần dần)?',
        options: ['逐渐', '突然', '立刻'],
        answer: 0,
        explanation: '逐渐 (zhújiàn) và 渐渐 (jiànjiàn) đều mang nghĩa "dần dần, từng bước".',
      },
      {
        q: 'Chọn từ đúng ngữ cảnh: "我们要提高工作______。"',
        audioText: '我们要提高工作效率。',
        options: ['效率 (hiệu suất)', '效果 (hiệu quả)', '笑话 (truyện cười)'],
        answer: 0,
        explanation: 'Kết hợp từ chuẩn: 提高工作效率 (nâng cao hiệu suất công việc).',
      },
    ],
  },
  {
    id: 'hsk6-01',
    code: 'H61001',
    level: 'HSK 6',
    title: 'Đề Thi HSK 6 và Đáp Án — Mã H61001',
    type: 'Đề thật Cao cấp',
    questions: 101,
    duration: '140 phút',
    downloads: '2.7k',
    structure:
      'Nghe hiểu (50 câu), Đọc hiểu (50 câu gồm tìm câu bệnh ngữ pháp, điền từ đoạn văn) và Viết tóm tắt bài văn 1000 chữ xuống 400 chữ.',
    miniQuiz: [
      {
        q: 'Tìm câu mắc lỗi ngữ pháp (语病):',
        options: [
          '这次活动使我学到了很多知识。',
          '通过这次活动，使我学到了很多知识。',
          '通过这次活动，我学到了很多知识。',
        ],
        answer: 1,
        explanation: 'Dùng cả giới từ "通过" và động từ sai khiến "使" khiến câu bị thiếu chủ ngữ.',
      },
      {
        q: 'Thành ngữ "画蛇添足" (Vẽ rắn thêm chân) có nghĩa là gì?',
        options: [
          'Làm việc thừa thãi, phản tác dụng',
          'Vẽ tranh rất đẹp',
          'Làm việc rất nhanh nhẹn',
        ],
        answer: 0,
        explanation: '画蛇添足 chỉ việc làm thêm thứ không cần thiết, ngược lại còn hỏng việc.',
      },
    ],
  },
];
