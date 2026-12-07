import { describe, expect, it } from 'vitest';
import { resolveSceneInfo } from '../features/vocab/vocabSceneMatcher';
import type { VocabItem } from '../types/learning';

function makeVocab(overrides: Partial<VocabItem>): VocabItem {
  return {
    id: 'test-1',
    level: 'HSK 1',
    hanzi: '测试',
    pinyin: 'cèshì',
    pos: 'Từ vựng',
    meaning: 'kiểm tra',
    exCn: '',
    exPy: '',
    exVi: '',
    ...overrides,
  };
}

describe('Vietnamese-meaning flashcard illustration matcher', () => {
  it('detects dynamic numerals from Chinese digits and Vietnamese meanings', () => {
    const eight = resolveSceneInfo(
      makeVocab({ hanzi: '八', pos: 'Số từ', meaning: 'số 8 (tám)' })
    );
    expect(eight.category).toBe('number');
    expect(eight.numberToken).toBe('8');

    const half = resolveSceneInfo(
      makeVocab({ hanzi: '半', pos: 'Số từ', meaning: 'một nửa, rưỡi' })
    );
    expect(half.category).toBe('number');
    expect(half.numberToken).toBe('½');
  });

  it('detects exact color swatch hexes from Vietnamese color meanings', () => {
    const red = resolveSceneInfo(
      makeVocab({ hanzi: '红色', meaning: 'màu đỏ' })
    );
    expect(red.category).toBe('color');
    expect(red.colorHex).toBe('#EF4444');

    const blue = resolveSceneInfo(
      makeVocab({ hanzi: '蓝色', meaning: 'màu xanh dương' })
    );
    expect(blue.category).toBe('color');
    expect(blue.colorHex).toBe('#2563EB');
  });

  it('distinguishes Vietnamese diacritics accurately (mưa vs mua)', () => {
    const rain = resolveSceneInfo(
      makeVocab({ hanzi: '下雨', meaning: 'trời mưa, đổ mưa' })
    );
    expect(rain.category).toBe('weather');
    expect(rain.subVariant).toBe('rain');

    const buy = resolveSceneInfo(
      makeVocab({ hanzi: '买', meaning: 'mua, mua sắm' })
    );
    expect(buy.category).toBe('shopping');
  });

  it('maps diverse Vietnamese semantic domains to intuitive flashcard scenes', () => {
    expect(
      resolveSceneInfo(makeVocab({ hanzi: '飞机', meaning: 'máy bay' }))
    ).toMatchObject({ category: 'transport', subVariant: 'plane' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '苹果', meaning: 'quả táo' }))
    ).toMatchObject({ category: 'fruit' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '律师', meaning: 'luật sư' }))
    ).toMatchObject({ category: 'law' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '悲伤', meaning: 'buồn bã, đau khổ' }))
    ).toMatchObject({ category: 'emotion_neg' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '高兴', meaning: 'vui vẻ, vui mừng' }))
    ).toMatchObject({ category: 'emotion_pos' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '小猫', meaning: 'con mèo' }))
    ).toMatchObject({ category: 'animal' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '做饭', meaning: 'nấu cơm' }))
    ).toMatchObject({ category: 'food' });

    expect(
      resolveSceneInfo(makeVocab({ hanzi: '医院', meaning: 'bệnh viện' }))
    ).toMatchObject({ category: 'health' });
  });
});
