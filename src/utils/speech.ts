/**
 * Hanzii-inspired Dual-Engine Mandarin Audio Engine.
 *
 * Combines:
 * 1. Native Mandarin MP3 playback (Youdao DictVoice for concise words/idioms +
 *    Google Mandarin TTS zh-CN / zh-TW for full sentences and fallback).
 * 2. Automatic offline fallback to OS/Browser Neural SpeechSynthesis voices
 *    (zh-CN / zh-TW female & male voices) whenever network audio is blocked or offline.
 *
 * Note: Hanzii's internal `speech.hanzii.net` API is protected by Hanzii-scoped
 * auth tokens and Origin checks, so this module uses open public Mandarin MP3
 * endpoints + standard Web Speech API while mirroring Hanzii's voice-picker UX.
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
    label: 'Giọng Nữ trình duyệt (Offline)',
    shortLabel: 'Nữ AI',
    description: 'Ưu tiên giọng Neural Nữ (Xiaoxiao / Ting-Ting / Google)',
    lang: 'zh-CN',
    badge: 'Nữ',
  },
  {
    id: 'browser-male',
    label: 'Giọng Nam trình duyệt (Offline)',
    shortLabel: 'Nam AI',
    description: 'Ưu tiên giọng Neural Nam (Yunxi / Kangkang)',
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

let activeProfile: VoiceProfileId = 'native-cn';
let activeSpeed: SpeechSpeed = 0.85;
let activeAudio: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let playToken = 0;

function readInitialPreferences(): void {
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
}

readInitialPreferences();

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

function pickChineseVoice(profile: VoiceProfileId): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const targetLang = profile === 'native-tw' ? 'zh-tw' : 'zh-cn';
    const zhVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('zh'));
    if (!zhVoices.length) return null;

    const hints =
      profile === 'browser-male' ? MALE_VOICE_HINTS : FEMALE_VOICE_HINTS;

    const preferredByGender = zhVoices.find((v) => {
      const name = v.name.toLowerCase();
      return hints.some((hint) => name.includes(hint));
    });
    if (preferredByGender) return preferredByGender;

    return (
      zhVoices.find((v) => v.lang.toLowerCase() === targetLang) ??
      zhVoices[0] ??
      null
    );
  } catch {
    return null;
  }
}

/**
 * Build ordered public Mandarin MP3 URLs for a given text and profile.
 */
export function buildNativeAudioUrls(
  cleanText: string,
  profile: VoiceProfileId
): string[] {
  if (!cleanText || cleanText.length > 180) return [];
  const encoded = encodeURIComponent(cleanText);
  const urls: string[] = [];

  if (profile === 'native-cn') {
    const isShortPureWord =
      cleanText.length <= 4 && !/[，。！？、；：,.!?;:\s]/.test(cleanText);
    if (isShortPureWord) {
      urls.push(`https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh`);
    }
    urls.push(
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${encoded}`
    );
  } else if (profile === 'native-tw') {
    urls.push(
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-TW&client=tw-ob&q=${encoded}`
    );
  }

  return urls;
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
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = profile === 'native-tw' ? 'zh-TW' : 'zh-CN';
    utterance.rate = rate;

    const voice = pickChineseVoice(profile);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (token === playToken) {
        options.onEnd?.();
      }
    };

    utterance.onerror = (event) => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (
        token !== playToken ||
        event.error === 'canceled' ||
        event.error === 'interrupted'
      ) {
        return;
      }
      options.onError?.();
    };

    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    activeUtterance = null;
    return false;
  }
}

function playAudioUrlQueue(
  urls: string[],
  index: number,
  fallbackText: string,
  profile: VoiceProfileId,
  rate: number,
  token: number,
  options: SpeakOptions
): void {
  if (token !== playToken) return;

  const url = urls[index];
  if (!url) {
    const fallbackOk = speakWithBrowserSynthesis(
      fallbackText,
      profile,
      rate,
      token,
      options
    );
    if (!fallbackOk && token === playToken) {
      options.onError?.();
    }
    return;
  }

  try {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.playbackRate = rate;
    // Do not send Referer header so third-party public audio hosts behave consistently
    (audio as HTMLAudioElement & { referrerPolicy?: string }).referrerPolicy =
      'no-referrer';
    audio.src = url;
    activeAudio = audio;

    let settled = false;
    const handleFailure = () => {
      if (settled || token !== playToken) return;
      settled = true;
      if (activeAudio === audio) {
        activeAudio = null;
      }
      playAudioUrlQueue(
        urls,
        index + 1,
        fallbackText,
        profile,
        rate,
        token,
        options
      );
    };

    audio.onended = () => {
      if (settled) return;
      settled = true;
      if (activeAudio === audio) {
        activeAudio = null;
      }
      if (token === playToken) {
        options.onEnd?.();
      }
    };

    audio.onerror = handleFailure;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(handleFailure);
    }
  } catch {
    playAudioUrlQueue(
      urls,
      index + 1,
      fallbackText,
      profile,
      rate,
      token,
      options
    );
  }
}

export function stopSpeech(): void {
  playToken += 1;
  if (activeAudio) {
    try {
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

  if (
    canPlayHtmlAudio &&
    (profile === 'native-cn' || profile === 'native-tw')
  ) {
    const urls = buildNativeAudioUrls(cleanText, profile);
    if (urls.length > 0) {
      playAudioUrlQueue(urls, 0, cleanText, profile, rate, token, options);
      return true;
    }
  }

  return speakWithBrowserSynthesis(cleanText, profile, rate, token, options);
}
