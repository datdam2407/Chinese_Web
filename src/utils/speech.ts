/**
 * Dual-Engine Mandarin Audio Engine.
 *
 * Combines:
 * 1. Native Mandarin MP3 playback (Youdao DictVoice for concise words/idioms,
 *    Baidu Mandarin TTS for both words & sentences, and Google Mandarin TTS zh-CN / zh-TW).
 * 2. Automatic offline fallback to OS/Browser Neural SpeechSynthesis voices
 *    (zh-CN / zh-TW female & male voices) with `voiceschanged` caching, pitch
 *    differentiation, stall timeout protection, and reliable playbackRate enforcement.
 */

export type VoiceProfileId =
  | 'native-cn'
  | 'native-tw'
  | 'browser-female'
  | 'browser-male';

export type SpeechSpeed = 0.7 | 0.85 | 1 | 1.15;

export interface VoiceProfileOption {
  id: VoiceProfileId;
  label: string;
  shortLabel: string;
  description: string;
  lang: 'zh-CN' | 'zh-TW';
  badge: string;
}

export const VOICE_PROFILES: readonly VoiceProfileOption[] = [
  {
    id: 'native-cn',
    label: 'Bản xứ HD · Phổ thông Đại lục',
    shortLabel: 'Bản xứ CN',
    description: 'Giọng thu âm chuẩn Bắc Kinh (MP3), tự dự phòng offline',
    lang: 'zh-CN',
    badge: 'HD',
  },
  {
    id: 'native-tw',
    label: 'Bản xứ HD · Phổ thông Đài Loan',
    shortLabel: 'Đài Loan TW',
    description: 'Âm sắc mềm mại chuẩn Đài Loan (zh-TW MP3)',
    lang: 'zh-TW',
    badge: 'TW',
  },
  {
    id: 'browser-female',
    label: 'Giọng Nữ · Trình duyệt (Offline)',
    shortLabel: 'Nữ AI',
    description: 'Giọng Neural Nữ rõ ràng, hoạt động cả khi không có mạng',
    lang: 'zh-CN',
    badge: 'Nữ',
  },
  {
    id: 'browser-male',
    label: 'Giọng Nam · Trình duyệt (Offline)',
    shortLabel: 'Nam AI',
    description: 'Giọng Neural Nam trầm ấm, hoạt động cả khi không có mạng',
    lang: 'zh-CN',
    badge: 'Nam',
  },
];

export const SPEECH_SPEED_OPTIONS: readonly {
  value: SpeechSpeed;
  label: string;
}[] = [
  { value: 0.7, label: '0.7x Chậm' },
  { value: 0.85, label: '0.85x Vừa' },
  { value: 1, label: '1.0x Chuẩn' },
  { value: 1.15, label: '1.15x Nhanh' },
];

export const VOICE_PROFILE_STORAGE_KEY = 'hanngutuhoc_voice_profile';
export const SPEECH_SPEED_STORAGE_KEY = 'hanngutuhoc_speech_speed';

const AUDIO_LOAD_TIMEOUT_MS = 3500;

export interface SpeakOptions {
  onEnd?: () => void;
  onError?: () => void;
  rate?: number;
  profile?: VoiceProfileId;
}

export function isVoiceProfileId(v: unknown): v is VoiceProfileId {
  return (
    v === 'native-cn' ||
    v === 'native-tw' ||
    v === 'browser-female' ||
    v === 'browser-male'
  );
}

export function isSpeechSpeed(v: unknown): v is SpeechSpeed {
  return v === 0.7 || v === 0.85 || v === 1 || v === 1.15;
}

export function formatSpeechSpeed(speed: SpeechSpeed): string {
  return speed === 1 ? '1.0x' : `${speed}x`;
}

let activeProfile: VoiceProfileId = 'native-cn';
let activeSpeed: SpeechSpeed = 0.85;
let activeAudio: HTMLAudioElement | null = null;
let activeAudioTimer: number | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeSynthTimer: number | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let playToken = 0;

function syncBrowserVoices(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const list = window.speechSynthesis.getVoices();
    if (list.length > 0) {
      cachedVoices = list;
    }
  } catch {
    // Ignore voice enumeration failures
  }
}

function initSpeechRuntime(): void {
  if (typeof window === 'undefined') return;
  try {
    const storedProfile = window.localStorage.getItem(VOICE_PROFILE_STORAGE_KEY);
    if (storedProfile) {
      const parsed: unknown = JSON.parse(storedProfile);
      if (isVoiceProfileId(parsed)) activeProfile = parsed;
    }
    const storedSpeed = window.localStorage.getItem(SPEECH_SPEED_STORAGE_KEY);
    if (storedSpeed) {
      const parsed: unknown = JSON.parse(storedSpeed);
      if (isSpeechSpeed(parsed)) activeSpeed = parsed;
    }
  } catch {
    // Ignore storage access failures in private browsing
  }

  // Prime Chromium's asynchronous SpeechSynthesis voice list immediately
  syncBrowserVoices();
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', syncBrowserVoices);
    } catch {
      // Ignore event binding errors in older engines
    }
  }
}

initSpeechRuntime();

export function getVoiceProfile(): VoiceProfileId {
  return activeProfile;
}

export function setVoiceProfile(profile: VoiceProfileId): void {
  activeProfile = profile;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        VOICE_PROFILE_STORAGE_KEY,
        JSON.stringify(profile)
      );
    } catch {
      // Ignore storage errors
    }
  }
}

export function getSpeechSpeed(): SpeechSpeed {
  return activeSpeed;
}

export function setSpeechSpeed(speed: SpeechSpeed): void {
  activeSpeed = speed;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        SPEECH_SPEED_STORAGE_KEY,
        JSON.stringify(speed)
      );
    } catch {
      // Ignore storage errors
    }
  }
}

/**
 * Sanitize text for crisp Mandarin pronunciation (strip parenthetical notes & homograph digits).
 */
export function sanitizeSpeechText(raw: string): string {
  return raw
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/[¹²³⁴⁵⁶⁷⁸⁹⁰]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Split long Chinese passages (>160 chars) into natural sentence chunks for MP3 TTS.
 */
export function splitSpeechChunks(cleanText: string, maxLen = 160): string[] {
  if (!cleanText) return [];
  if (cleanText.length <= maxLen) return [cleanText];

  const segments = cleanText
    .split(/(?<=[。！？；\n])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let buffer = '';

  const flushBuffer = () => {
    if (buffer) {
      chunks.push(buffer);
      buffer = '';
    }
  };

  for (const seg of segments) {
    if (seg.length > maxLen) {
      flushBuffer();
      for (let i = 0; i < seg.length; i += maxLen) {
        chunks.push(seg.slice(i, i + maxLen));
      }
      continue;
    }

    if (buffer && buffer.length + seg.length > maxLen) {
      flushBuffer();
    }
    buffer = buffer ? `${buffer}${seg}` : seg;
  }

  flushBuffer();
  return chunks.length > 0 ? chunks : [cleanText.slice(0, maxLen)];
}

const FEMALE_VOICE_HINTS = [
  'xiaoxiao',
  'xiaoyi',
  'ting-ting',
  'tingting',
  'meijia',
  'mei-jia',
  'yaoyao',
  'huihui',
  'lili',
  'hsiaochen',
  'google 普通话',
  'female',
];

const MALE_VOICE_HINTS = [
  'yunxi',
  'yunjian',
  'yunyang',
  'kangkang',
  'yunye',
  'yunze',
  'yunjhe',
  'male',
];

function pickChineseVoice(profile: VoiceProfileId): {
  voice: SpeechSynthesisVoice | null;
  matchedGender: boolean;
  hasAnyZhVoice: boolean;
} {
  try {
    syncBrowserVoices();
    const voices =
      cachedVoices.length > 0
        ? cachedVoices
        : window.speechSynthesis.getVoices();
    if (!voices.length) {
      return { voice: null, matchedGender: false, hasAnyZhVoice: false };
    }

    const targetLang = profile === 'native-tw' ? 'zh-tw' : 'zh-cn';
    const zhVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('zh'));
    if (!zhVoices.length) {
      return { voice: null, matchedGender: false, hasAnyZhVoice: false };
    }

    const hints =
      profile === 'browser-male' ? MALE_VOICE_HINTS : FEMALE_VOICE_HINTS;

    const preferredByGender = zhVoices.find((v) => {
      const name = v.name.toLowerCase();
      return hints.some((hint) => name.includes(hint));
    });
    if (preferredByGender) {
      return {
        voice: preferredByGender,
        matchedGender: true,
        hasAnyZhVoice: true,
      };
    }

    const byLang =
      zhVoices.find((v) => v.lang.toLowerCase() === targetLang) ??
      zhVoices[0] ??
      null;
    return { voice: byLang, matchedGender: false, hasAnyZhVoice: true };
  } catch {
    return { voice: null, matchedGender: false, hasAnyZhVoice: false };
  }
}

/**
 * Build ordered public Mandarin MP3 URLs for a given text and profile.
 * Prioritizes the same-origin `/api/tts` proxy (Netlify Function in production,
 * Vite middleware in dev) so the site keeps `strict-origin-when-cross-origin`
 * for Google AdSense & Analytics while upstream TTS hosts receive no Referer.
 */
export function buildNativeAudioUrls(
  cleanText: string,
  profile: VoiceProfileId
): string[] {
  if (!cleanText || cleanText.length > 180) return [];
  const encoded = encodeURIComponent(cleanText);
  const urls: string[] = [];

  if (profile === 'native-tw') {
    urls.push(`/api/tts?lang=zh-TW&text=${encoded}`);
    urls.push(
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-TW&client=tw-ob&q=${encoded}`
    );
    urls.push(
      `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=5&source=web`
    );
  } else if (profile === 'native-cn') {
    urls.push(`/api/tts?lang=zh-CN&text=${encoded}`);
    const isShortPureWord =
      cleanText.length <= 4 && !/[，。！？、；：,.!?;:\s]/.test(cleanText);
    if (isShortPureWord) {
      urls.push(`https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`);
    }
    urls.push(
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${encoded}`
    );
    urls.push(
      `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=5&source=web`
    );
  }

  return urls;
}

function clearAudioTimer(): void {
  if (activeAudioTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeAudioTimer);
    activeAudioTimer = null;
  }
}

function clearSynthTimer(): void {
  if (activeSynthTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(activeSynthTimer);
    activeSynthTimer = null;
  }
}

function speakWithBrowserSynthesis(
  text: string,
  profile: VoiceProfileId,
  rate: number,
  token: number,
  options: SpeakOptions
): boolean {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof SpeechSynthesisUtterance === 'undefined'
  ) {
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    clearSynthTimer();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = profile === 'native-tw' ? 'zh-TW' : 'zh-CN';
    utterance.rate = rate;

    const { voice, matchedGender } = pickChineseVoice(profile);
    if (voice) {
      utterance.voice = voice;
    }

    // Ensure Nữ / Nam profiles sound distinct even on OSes with a single Mandarin voice
    if (!matchedGender) {
      if (profile === 'browser-male') {
        utterance.pitch = 0.82;
      } else if (profile === 'browser-female') {
        utterance.pitch = 1.08;
      }
    }

    let settled = false;
    const finish = (isError: boolean) => {
      if (settled) return;
      settled = true;
      clearSynthTimer();
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (token === playToken) {
        if (isError) {
          options.onError?.();
        } else {
          options.onEnd?.();
        }
      }
    };

    utterance.onend = () => finish(false);

    utterance.onerror = (event) => {
      if (
        token !== playToken ||
        event.error === 'canceled' ||
        event.error === 'interrupted'
      ) {
        settled = true;
        clearSynthTimer();
        if (activeUtterance === utterance) activeUtterance = null;
        return;
      }
      finish(true);
    };

    // Guard against browsers/Linux builds where speechSynthesis never fires onend
    const maxDurationMs = Math.min(
      25000,
      Math.max(4500, Math.round((text.length * 480) / Math.max(0.5, rate)))
    );
    activeSynthTimer = window.setTimeout(() => finish(false), maxDurationMs);

    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    clearSynthTimer();
    activeUtterance = null;
    return false;
  }
}

function playSingleAudioUrlQueue(
  urls: string[],
  index: number,
  chunkText: string,
  profile: VoiceProfileId,
  rate: number,
  token: number,
  onChunkDone: () => void,
  onChunkError: () => void
): void {
  if (token !== playToken) return;

  const url = urls[index];
  if (!url) {
    const fallbackOk = speakWithBrowserSynthesis(chunkText, profile, rate, token, {
      onEnd: onChunkDone,
      onError: onChunkError,
    });
    if (!fallbackOk && token === playToken) {
      onChunkError();
    }
    return;
  }

  try {
    const audio = new Audio();
    audio.preload = 'auto';
    // Set defaultPlaybackRate BEFORE setting src, and re-apply playbackRate AFTER src & on metadata
    // so Chromium/Safari never reset speed back to 1.0x on load!
    audio.defaultPlaybackRate = rate;
    audio.src = url;
    audio.playbackRate = rate;
    activeAudio = audio;

    let settled = false;
    const cleanup = () => {
      clearAudioTimer();
      audio.onloadedmetadata = null;
      audio.onplaying = null;
      audio.onended = null;
      audio.onerror = null;
    };

    const handleFailure = () => {
      if (settled || token !== playToken) return;
      settled = true;
      cleanup();
      try {
        audio.pause();
        audio.src = '';
      } catch {
        // Ignore cleanup errors
      }
      if (activeAudio === audio) {
        activeAudio = null;
      }
      playSingleAudioUrlQueue(
        urls,
        index + 1,
        chunkText,
        profile,
        rate,
        token,
        onChunkDone,
        onChunkError
      );
    };

    audio.onloadedmetadata = () => {
      audio.playbackRate = rate;
    };

    audio.onplaying = () => {
      clearAudioTimer();
      audio.playbackRate = rate;
    };

    audio.onended = () => {
      if (settled) return;
      settled = true;
      cleanup();
      if (activeAudio === audio) {
        activeAudio = null;
      }
      if (token === playToken) {
        onChunkDone();
      }
    };

    audio.onerror = handleFailure;

    // Protect against slow/blocked external audio hosts by falling through promptly
    activeAudioTimer = window.setTimeout(handleFailure, AUDIO_LOAD_TIMEOUT_MS);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(handleFailure);
    }
  } catch {
    playSingleAudioUrlQueue(
      urls,
      index + 1,
      chunkText,
      profile,
      rate,
      token,
      onChunkDone,
      onChunkError
    );
  }
}

function playNativeChunks(
  chunks: string[],
  chunkIndex: number,
  profile: VoiceProfileId,
  rate: number,
  token: number,
  options: SpeakOptions
): void {
  if (token !== playToken) return;

  const chunk = chunks[chunkIndex];
  if (!chunk) {
    options.onEnd?.();
    return;
  }

  const urls = buildNativeAudioUrls(chunk, profile);
  playSingleAudioUrlQueue(
    urls,
    0,
    chunk,
    profile,
    rate,
    token,
    () => {
      if (chunkIndex + 1 < chunks.length) {
        playNativeChunks(chunks, chunkIndex + 1, profile, rate, token, options);
      } else if (token === playToken) {
        options.onEnd?.();
      }
    },
    () => {
      if (token === playToken) {
        options.onError?.();
      }
    }
  );
}

export function stopSpeech(): void {
  playToken += 1;
  clearAudioTimer();
  clearSynthTimer();
  if (activeAudio) {
    try {
      activeAudio.onloadedmetadata = null;
      activeAudio.onplaying = null;
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      // Ignore audio pause errors
    }
    activeAudio = null;
  }
  activeUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors in restricted environments
    }
  }
}

export function speakChinese(
  text: string,
  optionsOrOnEnd?: (() => void) | SpeakOptions
): boolean {
  if (typeof window === 'undefined') return false;

  const cleanText = sanitizeSpeechText(text);
  if (!cleanText) return false;

  const options: SpeakOptions =
    typeof optionsOrOnEnd === 'function'
      ? { onEnd: optionsOrOnEnd }
      : (optionsOrOnEnd ?? {});

  const profile = options.profile ?? activeProfile;
  const rate = options.rate ?? activeSpeed;

  stopSpeech();
  const token = playToken;

  const canPlayHtmlAudio =
    typeof Audio !== 'undefined' &&
    (typeof navigator === 'undefined' || navigator.onLine !== false);

  const chunks = splitSpeechChunks(cleanText);

  if (
    canPlayHtmlAudio &&
    (profile === 'native-cn' || profile === 'native-tw') &&
    chunks.length > 0
  ) {
    playNativeChunks(chunks, 0, profile, rate, token, options);
    return true;
  }

  // For browser-female / browser-male: use OS Chinese voices when available,
  // or fall back smoothly to native MP3 when online and the OS lacks zh TTS packs
  if (profile === 'browser-female' || profile === 'browser-male') {
    const { hasAnyZhVoice } = pickChineseVoice(profile);
    if (!hasAnyZhVoice && canPlayHtmlAudio && chunks.length > 0) {
      playNativeChunks(chunks, 0, 'native-cn', rate, token, options);
      return true;
    }
  }

  return speakWithBrowserSynthesis(cleanText, profile, rate, token, options);
}
