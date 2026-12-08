export const SITE_DOMAIN = 'tailieutuhoctiengtrung.com';
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_NAME = 'Hán Ngữ Tự Học';
export const SITE_TAGLINE =
  'Nền Tảng Tự Học Tiếng Trung HSK 3.0 & Kho Đề Thi Miễn Phí';
export const CONTACT_EMAIL = `lienhe@${SITE_DOMAIN}`;
export const OG_IMAGE_URL = `${SITE_URL}/og-cover.svg`;

/**
 * Official Google Ads sample/test Publisher ID & demo slot IDs.
 * Used for safe layout preview (Zero-CLS) before real AdSense approval.
 */
export const GOOGLE_TEST_ADSENSE_CLIENT = 'ca-pub-3940256099942544';
export const GOOGLE_TEST_AD_SLOTS = {
  homeHorizontal: '6300978111',
  vocabInFeed: '9214589741',
  vocabHorizontal: '6300978111',
  articleInFeed: '5224354917',
  sidebarSquare: '2934735716',
  sidebarSkyscraper: '4411468910',
  bottomAnchor: '9257395921',
  vignetteOverlay: '1033173712',
  footerMultiplex: '5354046379',
} as const;

const ENV_CLIENT =
  (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() ?? '';
const ENV_PREVIEW =
  (import.meta.env.VITE_ADSENSE_PREVIEW as string | undefined)?.trim() ?? '';

export const ADSENSE_CLIENT_ID = ENV_CLIENT || GOOGLE_TEST_ADSENSE_CLIENT;
export const ADSENSE_IS_TEST_MODE =
  ADSENSE_CLIENT_ID === GOOGLE_TEST_ADSENSE_CLIENT || import.meta.env.DEV;

/**
 * Shows safe Google Test Ad layout preview by default while using the test ID.
 * Set `VITE_ADSENSE_PREVIEW=false` in Netlify before submitting for AdSense review
 * so reviewers never see test placeholder banners.
 */
export const ADSENSE_PREVIEW_ENABLED = ENV_PREVIEW.toLowerCase() !== 'false';

export const ADSENSE_SLOTS = {
  homeHorizontal:
    (import.meta.env.VITE_ADSENSE_SLOT_HOME as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.homeHorizontal,
  vocabInFeed:
    (import.meta.env.VITE_ADSENSE_SLOT_INFEED as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.vocabInFeed,
  vocabHorizontal:
    (import.meta.env.VITE_ADSENSE_SLOT_VOCAB as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.vocabHorizontal,
  articleInFeed:
    (import.meta.env.VITE_ADSENSE_SLOT_ARTICLE as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.articleInFeed,
  sidebarSquare:
    (import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_SQUARE as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.sidebarSquare,
  sidebarSkyscraper:
    (import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR_TALL as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.sidebarSkyscraper,
  bottomAnchor:
    (import.meta.env.VITE_ADSENSE_SLOT_ANCHOR as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.bottomAnchor,
  vignetteOverlay:
    (import.meta.env.VITE_ADSENSE_SLOT_VIGNETTE as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.vignetteOverlay,
  footerMultiplex:
    (import.meta.env.VITE_ADSENSE_SLOT_MULTIPLEX as string | undefined)?.trim() ||
    GOOGLE_TEST_AD_SLOTS.footerMultiplex,
} as const;
