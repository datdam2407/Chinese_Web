import { ADSENSE_IS_TEST_MODE } from '../config/site';

const ADSENSE_SCRIPT_ID = 'google-adsense-sdk';

/**
 * Dynamically injects Google's adsbygoogle.js script ONLY when running with a
 * real live Publisher ID in production (never sends requests for Google's test ID
 * or localhost to avoid HTTP 403 noise and Invalid Traffic flags).
 */
export function ensureAdSenseScript(clientId: string): void {
  if (typeof document === 'undefined') return;
  if (ADSENSE_IS_TEST_MODE || !clientId.startsWith('ca-pub-')) return;
  if (document.getElementById(ADSENSE_SCRIPT_ID)) return;

  const script = document.createElement('script');
  script.id = ADSENSE_SCRIPT_ID;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  document.head.appendChild(script);
}
