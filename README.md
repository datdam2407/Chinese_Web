# Hán Ngữ Tự Học

Nền tảng tự học tiếng Trung và kho đề thi HSK miễn phí dành cho người Việt: Giáo trình tham khảo, Phát âm – Thanh điệu, 214 Bộ thủ Khang Hy, Từ vựng Flashcard 3D HSK 1–6, Ngữ pháp & Trắc nghiệm, 11 chủ đề Giao tiếp, Kho 74 bộ đề thi HSK và Cẩm nang Du lịch – Du học Trung Quốc.

## Công nghệ sử dụng

- **React 19** + **TypeScript (strict mode)**
- **Vite 8** (Code Splitting bằng `React.lazy` + `Suspense`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **ESLint 9** (`typescript-eslint`, `react-hooks`, `jsx-a11y`) & **Vitest**

## Cấu trúc thư mục

```text
src/
├── components/
│   ├── layout/      # Header, Breadcrumb, Footer
│   ├── ui/          # BaseModal, ErrorBoundary, TabList, RouteLink, DriveEmbedFrame, ToastContainer
│   ├── ExamModal.tsx
│   └── RadicalModal.tsx
├── config/          # Single Source of Truth cho điều hướng (navigation.ts)
├── data/            # Dữ liệu học liệu tách riêng theo từng chuyên mục
├── features/        # Các module tính năng độc lập (home, vocab, radicals, exams, grammar, ...)
├── hooks/           # useHashRouter, useLocalStorage, useToast
├── types/           # Định nghĩa TypeScript domain types
└── utils/           # routing, speech, download, pinyin
```

## Chạy dự án cục bộ

Yêu cầu: **Node.js >= 20**

```bash
npm install
npm run dev
```

## Các lệnh kiểm tra chất lượng

```bash
npm run typecheck  # Kiểm tra kiểu TypeScript strict
npm run lint       # Kiểm tra ESLint (TS, React Hooks, JSX A11y)
npm run test       # Chạy unit test & kiểm tra tính toàn vẹn dữ liệu
npm run build      # Build bản production tối ưu
npm run check      # Chạy toàn bộ typecheck + lint + test + build
```
