import { describe, expect, it } from 'vitest';
import { DIALOGUE_TOPICS } from '../data/dialogueData';
import { DRIVE_HSK_PACKS } from '../data/driveResourcesData';
import { EXAMS_DATA } from '../data/examsData';
import { GRAMMAR_DATA, GRAMMAR_QUIZZES } from '../data/grammarData';
import { KANGXI_RADICALS_214 } from '../data/radicals214Data';
import { READING_PASSAGES } from '../data/selfStudyData';
import { TEXTBOOKS_DATA } from '../data/textbooksData';
import { VOCAB_DATA } from '../data/vocabData';
import { TOTAL_VOCAB_COUNT, VOCAB_LEVEL_COUNTS } from '../data/vocabStats';

describe('learning data integrity', () => {
  it('keeps VOCAB_LEVEL_COUNTS and TOTAL_VOCAB_COUNT synced with VOCAB_DATA', () => {
    expect(VOCAB_DATA.length).toBe(TOTAL_VOCAB_COUNT);

    const ids = new Set(VOCAB_DATA.map((v) => v.id));
    expect(ids.size).toBe(VOCAB_DATA.length);

    for (const [level, expectedCount] of Object.entries(VOCAB_LEVEL_COUNTS)) {
      const actualCount = VOCAB_DATA.filter((v) => v.level === level).length;
      expect(actualCount, `Mismatch for ${level}`).toBe(expectedCount);
    }
  });

  it('contains all 214 Kangxi radicals with unique STT 1..214 and accurate pinyin for #7', () => {
    expect(KANGXI_RADICALS_214.length).toBe(214);
    const stts = KANGXI_RADICALS_214.map((r) => r.stt);
    expect(new Set(stts).size).toBe(214);
    expect(Math.min(...stts)).toBe(1);
    expect(Math.max(...stts)).toBe(214);

    const radical7 = KANGXI_RADICALS_214.find((r) => r.stt === 7);
    expect(radical7?.baseChar).toBe('二');
    expect(radical7?.pinyin).toBe('èr');
  });

  it('has valid answer indices for all exams, grammar quizzes, and reading passages', () => {
    for (const exam of EXAMS_DATA) {
      expect(exam.miniQuiz.length).toBeGreaterThan(0);
      for (const q of exam.miniQuiz) {
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
      }
    }

    for (const quiz of GRAMMAR_QUIZZES) {
      expect(quiz.answer).toBeGreaterThanOrEqual(0);
      expect(quiz.answer).toBeLessThan(quiz.options.length);
    }

    for (const passage of READING_PASSAGES) {
      expect(passage.question.answer).toBeGreaterThanOrEqual(0);
      expect(passage.question.answer).toBeLessThan(
        passage.question.options.length
      );
    }
  });

  it('has unique IDs across grammar, dialogues, textbooks, exams, and Drive packs', () => {
    expect(new Set(GRAMMAR_DATA.map((g) => g.id)).size).toBe(
      GRAMMAR_DATA.length
    );
    expect(new Set(DIALOGUE_TOPICS.map((d) => d.id)).size).toBe(
      DIALOGUE_TOPICS.length
    );
    expect(new Set(TEXTBOOKS_DATA.map((t) => t.id)).size).toBe(
      TEXTBOOKS_DATA.length
    );
    expect(new Set(EXAMS_DATA.map((e) => e.id)).size).toBe(EXAMS_DATA.length);

    const driveExamIds = DRIVE_HSK_PACKS.flatMap((p) =>
      p.exams.map((e) => e.id)
    );
    expect(new Set(driveExamIds).size).toBe(driveExamIds.length);
  });
});
