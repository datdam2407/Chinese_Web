// Keep a strong reference to the active utterance so Chromium's GC does not
// prematurely collect it before `onend` fires.
let activeUtterance: SpeechSynthesisUtterance | null = null;

function pickChineseVoice(): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ??
      null
    );
  } catch {
    return null;
  }
}

export interface SpeakOptions {
  onEnd?: () => void;
  onError?: () => void;
  rate?: number;
}

export function speakChinese(
  text: string,
  optionsOrOnEnd?: (() => void) | SpeakOptions
): boolean {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof SpeechSynthesisUtterance === 'undefined'
  ) {
    return false;
  }

  const options: SpeakOptions =
    typeof optionsOrOnEnd === 'function'
      ? { onEnd: optionsOrOnEnd }
      : (optionsOrOnEnd ?? {});

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = options.rate ?? 0.85;

    const voice = pickChineseVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      options.onEnd?.();
    };

    utterance.onerror = (event) => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      // Manual stop / replacement triggers 'canceled' or 'interrupted' — not a real playback failure.
      if (event.error === 'canceled' || event.error === 'interrupted') {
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

export function stopSpeech(): void {
  activeUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors in restricted environments
    }
  }
}
