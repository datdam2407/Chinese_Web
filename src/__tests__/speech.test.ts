import { describe, expect, it } from 'vitest';
import {
  buildNativeAudioUrls,
  formatSpeechSpeed,
  getSpeechSpeed,
  getVoiceProfile,
  sanitizeSpeechText,
  setSpeechSpeed,
  setVoiceProfile,
  splitSpeechChunks,
} from '../utils/speech';

describe('dual-engine Mandarin speech utilities', () => {
  it('sanitizes parenthetical notes and homograph superscripts cleanly', () => {
    expect(sanitizeSpeechText('称¹（动词）')).toBe('称');
    expect(sanitizeSpeechText('  你好，世界！  ')).toBe('你好，世界！');
  });

  it('builds prioritized /api/tts proxy + Youdao + Google + Baidu MP3 URLs', () => {
    const wordUrls = buildNativeAudioUrls('你好', 'native-cn');
    expect(wordUrls.length).toBe(4);
    expect(wordUrls[0]).toContain('/api/tts?lang=zh-CN');
    expect(wordUrls[1]).toContain('dict.youdao.com/dictvoice');
    expect(wordUrls[2]).toContain('translate.google.com/translate_tts');
    expect(wordUrls[2]).toContain('tl=zh-CN');
    expect(wordUrls[3]).toContain('fanyi.baidu.com/gettts');

    const sentenceUrls = buildNativeAudioUrls('今天晚上爸爸做饭。', 'native-cn');
    expect(sentenceUrls.length).toBe(3);
    expect(sentenceUrls[0]).toContain('/api/tts?lang=zh-CN');
    expect(sentenceUrls[1]).toContain('translate.google.com/translate_tts');
    expect(sentenceUrls[2]).toContain('fanyi.baidu.com/gettts');

    const twUrls = buildNativeAudioUrls('你好', 'native-tw');
    expect(twUrls.length).toBe(3);
    expect(twUrls[0]).toContain('/api/tts?lang=zh-TW');
    expect(twUrls[1]).toContain('tl=zh-TW');
    expect(twUrls[2]).toContain('fanyi.baidu.com/gettts');

    expect(buildNativeAudioUrls('你好', 'browser-female')).toEqual([]);
    expect(buildNativeAudioUrls('你好', 'browser-male')).toEqual([]);
  });

  it('chunks long passages at sentence boundaries and formats speech speeds cleanly', () => {
    const longText = '今天天气很好。'.repeat(30);
    const chunks = splitSpeechChunks(longText, 120);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.every((c) => c.length <= 120)).toBe(true);
    expect(chunks.join('')).toBe(longText);

    expect(formatSpeechSpeed(0.7)).toBe('0.7x');
    expect(formatSpeechSpeed(0.85)).toBe('0.85x');
    expect(formatSpeechSpeed(1)).toBe('1.0x');
    expect(formatSpeechSpeed(1.15)).toBe('1.15x');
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
