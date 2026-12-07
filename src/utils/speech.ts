import type { ExamItem, TextbookItem } from '../types/learning';

export function speakChinese(text: string, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = 0.85;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function downloadExamPack(exam: ExamItem): void {
  const lines: string[] = [
    '============================================================',
    `HÁN NGỮ TỰ HỌC — TÀI LIỆU ÔN LUYỆN ${exam.level}`,
    `${exam.title}`,
    `Mã đề: ${exam.code} | Số câu chuẩn: ${exam.questions} câu | Thời gian: ${exam.duration}`,
    '============================================================',
    '',
    '1. CẤU TRÚC ĐỀ THI:',
    exam.structure,
    '',
    '2. BÀI TẬP TRÍCH TỪ ĐỀ THI & ĐÁP ÁN CHI TIẾT:',
    '',
  ];

  exam.miniQuiz.forEach((item, index) => {
    lines.push(`Câu ${index + 1}: ${item.q}`);
    item.options.forEach((opt, optIndex) => {
      lines.push(`   ${String.fromCharCode(65 + optIndex)}. ${opt}`);
    });
    lines.push(`-> Đáp án đúng: ${String.fromCharCode(65 + item.answer)}. ${item.options[item.answer]}`);
    lines.push(`-> Giải thích: ${item.explanation}`);
    lines.push('');
  });

  lines.push('------------------------------------------------------------');
  lines.push('Lưu ý: Sử dụng tính năng "Xem thử & Làm nhanh" trên Hán Ngữ Tự Học để nghe phát âm tiếng Trung cho các câu hỏi.');

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${exam.level.replace(/\s+/g, '_')}_${exam.code}_DeThiVaDapAn.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadTextbookSummary(book: TextbookItem): void {
  const lines: string[] = [
    '============================================================',
    `HÁN NGỮ TỰ HỌC — ĐỀ CƯƠNG GIÁO TRÌNH: ${book.title.toUpperCase()}`,
    `Đơn vị biên soạn: ${book.publisher}`,
    `Trình độ: ${book.levelRange}`,
    '============================================================',
    '',
    '1. GIỚI THIỆU TỔNG QUAN:',
    book.overview,
    '',
    '2. ĐỐI TƯỢNG PHÙ HỢP:',
    book.audience,
    '',
    '3. CẤU TRÚC CÁC TẬP / CHUYÊN ĐỀ:',
  ];

  book.volumes.forEach((vol, idx) => {
    lines.push(`   ${idx + 1}. ${vol.label} (${vol.lessons}) — Mục tiêu: ${vol.target}`);
  });

  lines.push('');
  lines.push('4. MẪU CÂU & THUẬT NGỮ TRỌNG TÂM:');
  book.samples.forEach((s, idx) => {
    lines.push(`   [${idx + 1}] ${s.cn} (${s.py})`);
    lines.push(`       Nghĩa: ${s.vi}`);
    lines.push(`       Ghi chú: ${s.note}`);
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `DeCuong_${book.id}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
