import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const SITE_URL = 'https://tailieutuhoctiengtrung.com';
const LASTMOD = new Date().toISOString().slice(0, 10);

const SEO_ROUTES = [
  {
    path: '/',
    priority: '1.0',
    changefreq: 'weekly',
    category: 'Trang Chủ',
    page: 'Hán Ngữ Tự Học',
    title: 'Hán Ngữ Tự Học — Nền Tảng Tự Học & Kho Đề Thi HSK Miễn Phí',
    description:
      'Nền tảng tự học tiếng Trung bài bản cho người Việt tại tailieutuhoctiengtrung.com: 11.084 từ vựng Flashcard HSK 3.0 (Cấp 1–9), tập viết bút thuận, 214 bộ thủ, ngữ pháp và đề thi HSK miễn phí.',
  },
  {
    path: '/trang-chu/gioi-thieu',
    priority: '0.7',
    changefreq: 'monthly',
    category: 'Trang Chủ',
    page: 'Giới thiệu',
    title: 'Giới thiệu · Trang Chủ — Hán Ngữ Tự Học',
    description:
      'Tìm hiểu sứ mệnh, lộ trình học HSK 3.0 (Cấp 1–9) và quy trình kiểm duyệt học liệu tiếng Trung miễn phí tại Hán Ngữ Tự Học.',
  },
  {
    path: '/chinh-sach-bao-mat',
    priority: '0.4',
    changefreq: 'yearly',
    category: 'Thông tin & Pháp lý',
    page: 'Chính sách bảo mật',
    title: 'Chính sách bảo mật · Thông tin & Pháp lý — Hán Ngữ Tự Học',
    description:
      'Chính sách bảo mật, quản lý lưu trữ cục bộ (localStorage) và quy định cookie quảng cáo Google AdSense tại tailieutuhoctiengtrung.com.',
  },
  {
    path: '/dieu-khoan-su-dung',
    priority: '0.4',
    changefreq: 'yearly',
    category: 'Thông tin & Pháp lý',
    page: 'Điều khoản sử dụng & Bản quyền',
    title: 'Điều khoản sử dụng & Bản quyền · Thông tin & Pháp lý — Hán Ngữ Tự Học',
    description:
      'Điều khoản sử dụng, miễn trừ trách nhiệm học thuật và chính sách tôn trọng bản quyền tài liệu học tiếng Trung tại Hán Ngữ Tự Học.',
  },
  {
    path: '/lien-he',
    priority: '0.5',
    changefreq: 'monthly',
    category: 'Thông tin & Pháp lý',
    page: 'Liên hệ & Góp ý',
    title: 'Liên hệ & Góp ý · Thông tin & Pháp lý — Hán Ngữ Tự Học',
    description:
      'Liên hệ đội ngũ biên tập Hán Ngữ Tự Học (lienhe@tailieutuhoctiengtrung.com) để góp ý nội dung, báo lỗi phiên âm hoặc yêu cầu bản quyền.',
  },
  // Từ vựng HSK 3.0 (Cấp 1-9)
  ...[
    ['tat-ca', 'Tất cả cấp độ', '0.95', 'Trọn bộ 11.084 từ vựng HSK 3.0 (Cấp 1–9) kèm Pinyin, nghĩa tiếng Việt, câu ví dụ song ngữ, phát âm bản xứ, Flashcard và tập viết bút thuận.'],
    ['hsk-1-300-tu', 'HSK 1', '0.9', '300 từ vựng HSK 1 chuẩn HSK 3.0 có Pinyin, nghĩa tiếng Việt, câu ví dụ, phát âm bản xứ, Flashcard hình ảnh và tập viết bút thuận.'],
    ['hsk-2-277-tu', 'HSK 2', '0.9', '277 từ vựng HSK 2 chuẩn HSK 3.0 có Pinyin, nghĩa tiếng Việt, câu ví dụ, phát âm chuẩn, Flashcard minh họa và khung tập viết chữ Hán.'],
    ['hsk-3-507-tu', 'HSK 3', '0.9', '507 từ vựng HSK 3 chuẩn HSK 3.0 kèm Pinyin, nghĩa tiếng Việt, ví dụ song ngữ, phát âm chuẩn và công cụ tập viết nét chữ Hán.'],
    ['hsk-4-1000-tu', 'HSK 4', '0.9', '1.000 từ vựng HSK 4 chuẩn HSK 3.0 trung cấp với Pinyin, nghĩa tiếng Việt, mẫu câu ví dụ, Flashcard và luyện viết trực tiếp.'],
    ['hsk-5-1600-tu', 'HSK 5', '0.85', '1.600 từ vựng HSK 5 chuẩn HSK 3.0 kèm phiên âm, nghĩa tiếng Việt, câu ví dụ, phát âm bản xứ và bảng tập viết chữ Hán.'],
    ['hsk-6-1800-tu', 'HSK 6', '0.85', '1.800 từ vựng HSK 6 chuẩn HSK 3.0 có Pinyin, nghĩa tiếng Việt, ví dụ thực tế, Flashcard và tập viết bút thuận tương tác.'],
    ['hsk-7-9-5600-tu', 'HSK 7–9', '0.85', '5.600 từ vựng HSK 7–9 cao cấp chuẩn HSK 3.0 có Pinyin, nghĩa tiếng Việt, câu ví dụ song ngữ và phát âm bản xứ miễn phí.'],
  ].map(([slug, label, priority, description]) => ({
    path: `/tu-vung/${slug}`,
    priority,
    changefreq: 'weekly',
    category: 'Từ Vựng',
    page: label,
    title: `${label} · Từ Vựng — Hán Ngữ Tự Học`,
    description,
  })),
  // 214 Bộ thủ
  {
    path: '/bo-thu/bo-thu-theo-so-net',
    priority: '0.9',
    changefreq: 'monthly',
    category: 'Bộ Thủ',
    page: 'Bộ Thủ theo số nét',
    title: 'Bộ Thủ theo số nét · Bộ Thủ — Hán Ngữ Tự Học',
    description:
      'Tra cứu 214 bộ thủ chữ Hán sắp xếp theo số nét từ 1 đến 17 nét, kèm mẹo chiết tự, ví dụ, phát âm và tập viết bút thuận 米字格.',
  },
  {
    path: '/bo-thu/bo-thu-theo-nhom-y-nghia',
    priority: '0.85',
    changefreq: 'monthly',
    category: 'Bộ Thủ',
    page: 'Bộ Thủ theo nhóm ý nghĩa',
    title: 'Bộ Thủ theo nhóm ý nghĩa · Bộ Thủ — Hán Ngữ Tự Học',
    description:
      'Học nhanh 214 bộ thủ chữ Hán phân loại theo 6 nhóm ý nghĩa logic (con người, thiên nhiên, động thực vật, đời sống) kèm bảng tập viết.',
  },
  // Cẩm nang tự học
  ...[
    ['but-thuan-va-chu-han', 'Bút thuận & Chữ Hán', '0.95', 'Bảng tập viết chữ Hán tương tác trên ô lưới 米字格: xem hoạt ảnh bút thuận động, tập tô từng nét, 8 nét cơ bản và 7 quy tắc viết chữ Hán.'],
    ['cong-cu-tu-hoc', 'Công cụ & Phần mềm', '0.8', 'Tổng hợp bộ gõ Pinyin, phần mềm và công cụ tự học tiếng Trung hiệu quả nhất cho máy tính và điện thoại.'],
    ['luyen-doc-va-bai-hat', 'Đọc hiểu & Bài hát', '0.8', 'Luyện đọc đoạn văn tiếng Trung song ngữ có Pinyin, phát âm từng câu và học từ vựng qua bài hát Hoa ngữ kinh điển.'],
    ['van-hoa-trung-quoc', 'Văn hóa & Đời sống', '0.75', 'Khám phá văn hóa ứng xử, ẩm thực, lễ hội và thói quen đời sống Trung Quốc dành cho người học tiếng Trung.'],
  ].map(([slug, label, priority, description]) => ({
    path: `/cam-nang/${slug}`,
    priority,
    changefreq: 'monthly',
    category: 'Cẩm Nang Tự Học',
    page: label,
    title: `${label} · Cẩm Nang Tự Học — Hán Ngữ Tự Học`,
    description,
  })),
  // Ngữ pháp
  ...[
    ['tat-ca', 'Tất cả trình độ', '0.85'],
    ['ngu-phap-so-cap', 'Sơ cấp (HSK 1–2)', '0.8'],
    ['ngu-phap-trung-cap', 'Trung cấp (HSK 3–4)', '0.8'],
    ['ngu-phap-cao-cap', 'Cao cấp (HSK 5–6)', '0.8'],
  ].map(([slug, label, priority]) => ({
    path: `/ngu-phap/${slug}`,
    priority,
    changefreq: 'monthly',
    category: 'Ngữ Pháp',
    page: label,
    title: `${label} · Ngữ Pháp — Hán Ngữ Tự Học`,
    description: `Hệ thống ngữ pháp tiếng Trung ${label} với công thức rõ ràng, câu ví dụ song ngữ phát âm chuẩn và bài tập trắc nghiệm kiểm tra nhanh.`,
  })),
  // Phát âm
  ...[
    ['phu-am', 'Phụ Âm', '0.85'],
    ['nguyen-am', 'Nguyên Âm', '0.85'],
    ['thanh-dieu-va-tu-da-am', 'Thanh điệu & Từ đa âm', '0.85'],
    ['cac-quy-tac-bien-dieu', 'Các quy tắc biến điệu', '0.85'],
  ].map(([slug, label, priority]) => ({
    path: `/phat-am/${slug}`,
    priority,
    changefreq: 'monthly',
    category: 'Phát Âm',
    page: label,
    title: `${label} · Phát Âm — Hán Ngữ Tự Học`,
    description: `Hướng dẫn luyện phát âm tiếng Trung (${label}) chuẩn phổ thông kèm âm thanh mẫu, vị trí đặt lưỡi và cặp âm dễ nhầm lẫn.`,
  })),
  // Giáo trình
  ...[
    ['giao-trinh-han-ngu', 'Giáo Trình Hán Ngữ'],
    ['hsk-standard-course', 'HSK Standard Course'],
    ['boya-chinese', 'Boya Chinese'],
    ['tieng-trung-thuong-mai', 'Tiếng Trung Thương Mại'],
    ['301-cau-dam-thoai', '301 Câu Đàm Thoại Tiếng Trung'],
    ['modern-chinese-grammar', 'Modern Chinese Grammar'],
    ['tieng-trung-cong-xuong', 'Tiếng Trung Công Xưởng'],
  ].map(([slug, label]) => ({
    path: `/giao-trinh/${slug}`,
    priority: '0.75',
    changefreq: 'monthly',
    category: 'Giáo Trình Tiếng Trung',
    page: label,
    title: `${label} · Giáo Trình Tiếng Trung — Hán Ngữ Tự Học`,
    description: `Tổng quan lộ trình, cấu trúc bài học và mẫu câu cốt lõi của ${label} dành cho người tự học tiếng Trung.`,
  })),
  // Giao tiếp
  ...[
    ['giao-tiep-hang-ngay', 'Giao tiếp hằng ngày'],
    ['xa-giao', 'Xã giao & Kết bạn WeChat'],
    ['khach-san', 'Khách sạn'],
    ['san-bay', 'Sân bay'],
    ['an-uong', 'Ăn uống'],
    ['hoi-duong', 'Hỏi đường'],
    ['taxi', 'Gọi Taxi & Đi lại'],
    ['hoi-gia', 'Hỏi giá'],
    ['doi-tien', 'Đổi tiền & Ngân hàng'],
    ['kham-benh', 'Đi khám bệnh & Nhà thuốc'],
    ['phong-van', 'Phỏng vấn xin việc tiếng Trung'],
  ].map(([slug, label]) => ({
    path: `/giao-tiep/${slug}`,
    priority: '0.75',
    changefreq: 'monthly',
    category: 'Chủ Đề Giao Tiếp',
    page: label,
    title: `${label} · Chủ Đề Giao Tiếp — Hán Ngữ Tự Học`,
    description: `Hội thoại giao tiếp tiếng Trung chủ đề ${label} có phát âm từng câu, Pinyin, dịch tiếng Việt và danh sách từ vựng trọng tâm.`,
  })),
  // Đề thi HSK
  ...[
    ['tat-ca', 'Tất cả đề thi HSK 1–6', '0.9'],
    ['de-thi-hsk-1-va-dap-an', 'Đề Thi HSK 1 và Đáp Án', '0.85'],
    ['de-thi-hsk-2-va-dap-an', 'Đề Thi HSK 2 và Đáp Án', '0.85'],
    ['de-thi-hsk-3-va-dap-an', 'Đề Thi HSK 3 và Đáp Án', '0.85'],
    ['de-thi-hsk-4-va-dap-an', 'Đề Thi HSK 4 và Đáp Án', '0.85'],
    ['de-thi-hsk-5-va-dap-an', 'Đề Thi HSK 5 và Đáp Án', '0.85'],
    ['de-thi-hsk-6-va-dap-an', 'Đề Thi HSK 6 và Đáp Án', '0.85'],
  ].map(([slug, label, priority]) => ({
    path: `/de-thi-hsk/${slug}`,
    priority,
    changefreq: 'weekly',
    category: 'Đề Thi & Đáp Án HSK',
    page: label,
    title: `${label} · Đề Thi & Đáp Án HSK — Hán Ngữ Tự Học`,
    description: `Luyện ${label} trực tuyến có chấm điểm và giải thích đáp án chi tiết, cấu trúc đề thi và tài liệu ôn tập miễn phí.`,
  })),
  // Du lịch & Du học
  ...[
    ['/du-lich-trung-quoc/tu-nop-visa-du-lich-trung-quoc', 'Du Lịch Trung Quốc', 'Tự nộp Visa du lịch Trung Quốc'],
    ['/du-lich-trung-quoc/chi-phi-du-lich-tu-tuc', 'Du Lịch Trung Quốc', 'Chi phí du lịch tự túc'],
    ['/du-lich-trung-quoc/cac-mua-cao-diem', 'Du Lịch Trung Quốc', 'Các mùa cao điểm'],
    ['/du-hoc-trung-quoc/du-hoc-trung-quoc', 'Du Học Trung Quốc', 'Du Học Trung Quốc'],
    ['/du-hoc-trung-quoc/du-hoc-tieng', 'Du Học Trung Quốc', 'Du Học Tiếng'],
  ].map(([routePath, category, page]) => ({
    path: routePath,
    priority: '0.7',
    changefreq: 'monthly',
    category,
    page,
    title: `${page} · ${category} — Hán Ngữ Tự Học`,
    description: `Hướng dẫn chi tiết về ${page} (${category}): kinh nghiệm thực tế, điều kiện hồ sơ, chi phí và mẹo hữu ích cho người Việt.`,
  })),
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildSitemapXml(routes) {
  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRouteHtml(templateHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const escapedTitle = escapeHtml(route.title);
  const escapedDesc = escapeHtml(route.description);

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapedDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapedTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapedDesc}" />`
    );

  if (route.path !== '/') {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: route.category, item: canonicalUrl },
        { '@type': 'ListItem', position: 3, name: route.page, item: canonicalUrl },
      ],
    };

    const breadcrumbTag = `    <script id="seo-breadcrumb-jsonld" type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>\n  </head>`;
    html = html.replace('</head>', breadcrumbTag);
  }

  const noscriptBlock = `<noscript><main style="max-width:760px;margin:40px auto;padding:0 16px;font-family:sans-serif"><h1>${escapeHtml(route.page)} — Hán Ngữ Tự Học</h1><p>${escapedDesc}</p><nav><a href="/">Trang chủ</a> · <a href="/tu-vung/tat-ca">Từ vựng HSK 3.0</a> · <a href="/cam-nang/but-thuan-va-chu-han">Tập viết chữ Hán</a> · <a href="/bo-thu/bo-thu-theo-so-net">214 Bộ thủ</a> · <a href="/chinh-sach-bao-mat">Chính sách bảo mật</a> · <a href="/lien-he">Liên hệ</a></nav></main></noscript>`;
  html = html.replace('<div id="root"></div>', `<div id="root"></div>${noscriptBlock}`);

  return html;
}

// 1. Always write sitemap.xml to public/ and dist/
const sitemapXml = buildSitemapXml(SEO_ROUTES);
mkdirSync(PUBLIC_DIR, { recursive: true });
writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

const distIndexPath = path.join(DIST_DIR, 'index.html');
const templateHtml = readFileSync(distIndexPath, 'utf8');
writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. Write prerendered route HTML files into dist/<route>/index.html
let generatedCount = 0;
for (const route of SEO_ROUTES) {
  const html = renderRouteHtml(templateHtml, route);
  if (route.path === '/') {
    writeFileSync(distIndexPath, html, 'utf8');
  } else {
    const outDir = path.join(DIST_DIR, route.path.replace(/^\/+/, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
  generatedCount += 1;
}

console.log(
  `[SEO prerender] Generated ${generatedCount} static HTML route entrypoints & sitemap.xml for ${SITE_URL}`
);
