import { describe, expect, it } from 'vitest';
import {
  isBoolean,
  isNumberArray,
  isStringArray,
} from '../hooks/useLocalStorage';
import { normalizePinyin } from '../utils/pinyin';

describe('normalizePinyin', () => {
  it('strips tone diacritics and lowercases input', () => {
    expect(normalizePinyin('Nǐ hǎo')).toBe('ni hao');
    expect(normalizePinyin('yéye')).toBe('yeye');
    expect(normalizePinyin('Zhōngguó')).toBe('zhongguo');
  });

  it('normalizes ü/Ü to v for easy keyboard search', () => {
    expect(normalizePinyin('lǜ')).toBe('lv');
    expect(normalizePinyin('nǚ')).toBe('nv');
    expect(normalizePinyin('Lǚyóu')).toBe('lvyou');
  });
});

describe('localStorage runtime validators', () => {
  it('validates string arrays strictly', () => {
    expect(isStringArray([])).toBe(true);
    expect(isStringArray(['hsk1-1', 'hsk2-2'])).toBe(true);
    expect(isStringArray(null)).toBe(false);
    expect(isStringArray({})).toBe(false);
    expect(isStringArray('hsk1-1')).toBe(false);
    expect(isStringArray(['ok', 123])).toBe(false);
  });

  it('validates number arrays strictly', () => {
    expect(isNumberArray([0, 1, 2])).toBe(true);
    expect(isNumberArray([0, NaN])).toBe(false);
    expect(isNumberArray(['0'])).toBe(false);
    expect(isNumberArray(null)).toBe(false);
  });

  it('validates booleans strictly', () => {
    expect(isBoolean(true)).toBe(true);
    expect(isBoolean(false)).toBe(true);
    expect(isBoolean('true')).toBe(false);
    expect(isBoolean(1)).toBe(false);
    expect(isBoolean(null)).toBe(false);
  });
});
