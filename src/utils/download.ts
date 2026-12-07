import type { ExamItem, TextbookItem } from '../types/learning';

/**
 * Triggers a plain-text file download and defers object URL revocation
 * so browsers (notably Safari/Firefox) do not abort the download prematurely.
 */
export function downloadTextFile(filename: string, content: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
    return true;
  } catch {
    return false;
  }
}

export function downloadExamPack(exam: ExamItem): boolean {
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
    const correctOption = item.options[item.answer] ?? '';
    lines.push(
      `-> Đáp án đúng: ${String.fromCharCode(65 + item.answer)}. ${correctOption}`
    );
    lines.push(`-> Giải thích: ${item.explanation}`);
    lines.push('');
  });

  lines.push('------------------------------------------------------------');
  lines.push(
    'Lưu ý: Sử dụng tính năng "Xem thử & Làm nhanh" trên Hán Ngữ Tự Học để nghe phát âm tiếng Trung cho các câu hỏi.'
  );

  const safeFilename = `${exam.level.replace(/\s+/g, '_')}_${exam.code}_DeThiVaDapAn.txt`;
  return downloadTextFile(safeFilename, lines.join('\n'));
}

export function downloadTextbookSummary(book: TextbookItem): boolean {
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
    lines.push(
      `   ${idx + 1}. ${vol.label} (${vol.lessons}) — Mục tiêu: ${vol.target}`
    );
  });

  lines.push('');
  lines.push('4. MẪU CÂU & THUẬT NGỮ TRỌNG TÂM:');
  book.samples.forEach((s, idx) => {
    lines.push(`   [${idx + 1}] ${s.cn} (${s.py})`);
    lines.push(`       Nghĩa: ${s.vi}`);
    lines.push(`       Ghi chú: ${s.note}`);
  });

  return downloadTextFile(`DeCuong_${book.id}.txt`, lines.join('\n'));
}
