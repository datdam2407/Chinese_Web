export const SITE_DOMAIN = 'tailieutuhoctiengtrung.com';
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_NAME = 'Hán Ngữ Tự Học';
export const SITE_TAGLINE =
  'Nền Tảng Tự Học Tiếng Trung HSK 3.0 & Kho Đề Thi Miễn Phí';
export const CONTACT_EMAIL = `lienhe@${SITE_DOMAIN}`;
export const OG_IMAGE_URL = `${SITE_URL}/og-cover.svg`;

/**
 * Optional Google AdSense Publisher ID (e.g. "ca-pub-1234567890123456").
 * Leave unset in local dev or before AdSense approval so no empty ad boxes render.
 */
export const ADSENSE_CLIENT_ID =
  (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() ?? '';
