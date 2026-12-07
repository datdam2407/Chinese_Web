import { describe, expect, it } from 'vitest';
import {
  buildNativeAudioUrls,
  getSpeechSpeed,
  getVoiceProfile,
  sanitizeSpeechText,
  setSpeechSpeed,
  setVoiceProfile,
} from '../utils/speech';

describe('dual-engine Mandarin speech utilities', () => {
  it('sanitizes parenthetical notes and homograph superscripts cleanly', () => {
    expect(sanitizeSpeechText('称¹（动词）')).toBe('称');
    expect(sanitizeSpeechText('  你好，世界！  ')).toBe('你好，世界！');
  });

  it('builds prioritized Youdao + Google MP3 URLs for concise Mandarin words', () => {
    const wordUrls = buildNativeAudioUrls('你好', 'native-cn');
    expect(wordUrls.length).toBe(2);
    expect(wordUrls[0]).toContain('dict.youdao.com/dictvoice');
    expect(wordUrls[1]).toContain('translate.google.com/translate_tts');
    expect(wordUrls[1]).toContain('tl=zh-CN');

    const sentenceUrls = buildNativeAudioUrls('今天晚上爸爸做饭。', 'native-cn');
    expect(sentenceUrls.length).toBe(1);
    expect(sentenceUrls[0]).toContain('translate.google.com/translate_tts');

    const twUrls = buildNativeAudioUrls('你好', 'native-tw');
    expect(twUrls.length).toBe(1);
    expect(twUrls[0]).toContain('tl=zh-TW');

    expect(buildNativeAudioUrls('你好', 'browser-female')).toEqual([]);
    expect(buildNativeAudioUrls('你好', 'browser-male')).toEqual([]);
  });

  it('updates and reads voice profile and speech speed cleanly', () => {
    setVoiceProfile('native-tw');
    expect(getVoiceProfile()).toBe('native-tw');
    setVoiceProfile('native-cn');
    expect(getVoiceProfile()).toBe('native-cn');

    setSpeechSpeed(1);
    expect(getSpeechSpeed()).toBe(1);
    setSpeechSpeed(0.85);
    expect(getSpeechSpeed()).toBe(0.85);
  });
});
