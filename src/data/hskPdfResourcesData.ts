export interface Hsk30PdfResource {
  id: string;
  level: string;
  wordCount: string;
  content: string;
  label: string;
  url: string;
  isBundle?: boolean;
}

export interface Hsk20PdfResource {
  id: string;
  level: string;
  standard: string;
  actualContent: string;
  note: string;
  label: string;
  url: string;
}

export const HSK30_PDF_SOURCE_URL = 'https://prepedu.com/vi/blog/tu-vung-hsk';

/**
 * 1. Bộ file PDF từ vựng HSK 3.0 chính thức của CTI (cấp 1–9, đề cương CLEC 11/2025).
 */
export const HSK30_OFFICIAL_PDFS: readonly Hsk30PdfResource[] = [
  {
    id: 'hsk30-1',
    level: 'HSK 1',
    wordCount: '300 từ',
    content:
      'Danh sách do giáo viên Prep biên soạn; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 1 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_1_prep_d072618b24.pdf',
  },
  {
    id: 'hsk30-2',
    level: 'HSK 2',
    wordCount: '277 từ',
    content:
      'Danh sách do giáo viên Prep biên soạn; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 2 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_2_prep_62814b81a1.pdf',
  },
  {
    id: 'hsk30-3',
    level: 'HSK 3',
    wordCount: '507 từ',
    content:
      'Danh sách do giáo viên Prep biên soạn; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 3 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_3_prep_ade7435e3d.pdf',
  },
  {
    id: 'hsk30-1-3',
    level: 'HSK 1–3 (Sơ cấp, gộp)',
    wordCount: '1.084 từ',
    content:
      'Trọn bộ Sơ cấp HSK 1–3; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải trọn bộ Sơ cấp HSK 1–3',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_1_3_so_cap_prep_62382d0217.pdf',
    isBundle: true,
  },
  {
    id: 'hsk30-4',
    level: 'HSK 4',
    wordCount: '1.000 từ',
    content:
      'Từ mới theo đề cương thi HSK 3.0; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 4 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_4_prep_3c740feed1.pdf',
  },
  {
    id: 'hsk30-5',
    level: 'HSK 5',
    wordCount: '1.600 từ',
    content:
      'Từ mới theo đề cương thi HSK 3.0; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 5 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_5_prep_8ff8e54f06.pdf',
  },
  {
    id: 'hsk30-6',
    level: 'HSK 6',
    wordCount: '1.800 từ',
    content:
      'Từ mới theo đề cương thi HSK 3.0; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 6 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_6_prep_d88bc949ca.pdf',
  },
  {
    id: 'hsk30-4-6',
    level: 'HSK 4–6 (Trung cấp, gộp)',
    wordCount: '4.400 từ',
    content:
      'Trọn bộ Trung cấp HSK 4–6; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải trọn bộ Trung cấp HSK 4–6',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_4_6_trung_cap_prep_0550168ed1.pdf',
    isBundle: true,
  },
  {
    id: 'hsk30-7-9',
    level: 'HSK 7–9 (Cao cấp)',
    wordCount: '5.600 từ',
    content:
      'Từ mới theo đề cương thi HSK 3.0; chữ Hán, pinyin, từ loại, nghĩa tiếng Việt',
    label: 'Tải từ vựng HSK 7–9 (PDF)',
    url: 'https://static-assets.prepcdn.com/content-management-system/tu_vung_hsk_7_9_prep_5b7a35e9ab.pdf',
    isBundle: true,
  },
];

/**
 * 2. Bộ file HSK 2.0 tham khảo theo từng cấp (phục vụ vốn nền hoặc kỳ thi cũ).
 */
export const HSK20_REFERENCE_PDFS: readonly Hsk20PdfResource[] = [
  {
    id: 'hsk20-1',
    level: 'HSK 1',
    standard: 'HSK 2.0',
    actualContent: '150 từ, có pinyin, từ loại, âm Hán Việt và nghĩa tiếng Việt',
    note: 'Dòng 杯子 bēizi (cái cốc) bị in nhầm thành 被子 bèizi',
    label: 'Tải 150 từ HSK 1 (2.0)',
    url: 'https://drive.google.com/file/d/1mLxfRAnJhMdaVIVKlde02YJqX3hCgi3f/view?usp=sharing',
  },
  {
    id: 'hsk20-2',
    level: 'HSK 2',
    standard: 'HSK 2.0',
    actualContent:
      '300 từ (150 từ cấp 1 và 150 từ cấp 2), có pinyin và nghĩa tiếng Việt',
    note: 'Chưa thấy lỗi khi kiểm tra',
    label: 'Tải 300 từ HSK 1–2 (2.0)',
    url: 'https://drive.google.com/file/d/1WX31fQt5kPhZg3cfrEtfMgWHU0L-34nQ/view?usp=sharing',
  },
  {
    id: 'hsk20-3',
    level: 'HSK 3',
    standard: 'HSK 2.0',
    actualContent: '600 từ cộng dồn, nghĩa và câu ví dụ bằng tiếng Anh',
    note: 'Không có tiếng Việt; chữ copy từ file dễ lỗi dấu thanh',
    label: 'Tải 600 từ HSK 1–3 (EN)',
    url: 'https://drive.google.com/file/d/1L_iBaAAxH3JhGUB_HVGGXvSdurAvlLls/view?usp=sharing',
  },
  {
    id: 'hsk20-4',
    level: 'HSK 4',
    standard: 'HSK 2.0',
    actualContent: 'Khoảng 600 từ mới của cấp 4, có nghĩa tiếng Việt',
    note: 'Không phải 1.200 từ cộng dồn; một số dòng ghi sai từ loại',
    label: 'Tải ~600 từ mới HSK 4',
    url: 'https://drive.google.com/file/d/1KXaO50cbIeZmnqvq390JKeQaQXvEdb2w/view?usp=sharing',
  },
  {
    id: 'hsk20-5',
    level: 'HSK 5',
    standard: 'HSK 2.0',
    actualContent:
      'Bản scan đề cương, 2.500 từ cộng dồn, chỉ có chữ Hán và pinyin',
    note: 'Không có nghĩa; file ảnh 10,9 MB',
    label: 'Tải 2.500 từ HSK 5 (Scan)',
    url: 'https://drive.google.com/file/d/1xi49Mx0Wjc3c1Nwq6dxUrGUAvI1PHdJu/view?usp=sharing',
  },
  {
    id: 'hsk20-6',
    level: 'HSK 6',
    standard: 'HSK 2.0',
    actualContent:
      'Bản scan đề cương, 5.000 từ cộng dồn, chỉ có chữ Hán và pinyin',
    note: 'Không có nghĩa; file ảnh 23,6 MB',
    label: 'Tải 5.000 từ HSK 6 (Scan)',
    url: 'https://drive.google.com/file/d/1eIV4yh2sO5xsv672tvIm4qBrbhmsG-Ns/view?usp=sharing',
  },
  {
    id: 'hsk20-7-9',
    level: 'HSK 7–9',
    standard: 'GF 0025-2021 (mục 6.7)',
    actualContent: '5.636 từ, có chữ Hán và pinyin',
    note: 'Khác danh sách cấp 7–9 của đề cương thi (5.600 từ); file 17,4 MB',
    label: 'Tải 5.636 từ GF 0025-2021',
    url: 'https://drive.google.com/file/d/11yi9WOV7BAA6B_sMVVCMn0cBALnXs0N4/view?usp=sharing',
  },
];
