import { ALL_LESSONS } from '../data/lessons';
import { TRILINGUAL_DICTIONARY } from '../data/trilingualMap';
import { Lesson, QuizLang, QuizMode, QuizQuestion, VocabItem } from '../types';
import { normalizeGerman, normalizePersian } from './dictionaryEngine';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(correct: string, pool: string[], count = 3): string[] {
  const unique = Array.from(new Set(pool.filter((p) => p && p !== correct)));
  return shuffle(unique).slice(0, count);
}

export function generateQuizQuestions(
  selectedLessonIds: string[],
  count: number,
  mode: QuizMode,
  quizLang: QuizLang = 'de'
): QuizQuestion[] {
  const lessons: Lesson[] =
    selectedLessonIds.length > 0
      ? ALL_LESSONS.filter((l) => selectedLessonIds.includes(l.id))
      : [ALL_LESSONS[0]];

  const lessonVocab: VocabItem[] = [];
  const seenVocab = new Set<string>();
  for (const l of lessons) {
    for (const v of l.vocabulary) {
      if (!seenVocab.has(v.id)) {
        seenVocab.add(v.id);
        lessonVocab.push(v);
      }
    }
  }

  const selectedLevels = new Set(lessons.map((l) => l.level));
  const extraVocab = shuffle(
    TRILINGUAL_DICTIONARY.filter((d) => !seenVocab.has(d.id) && selectedLevels.has(d.level))
  );
  const fullVocabPool = [...shuffle(lessonVocab), ...extraVocab];

  const allFaPool = TRILINGUAL_DICTIONARY.map((d) => d.fa.split('/')[0].trim());
  const allDePool = TRILINGUAL_DICTIONARY.map((d) => `${d.article ? d.article + ' ' : ''}${d.de}`);
  const allEnPool = TRILINGUAL_DICTIONARY.filter((d) => d.en).map((d) =>
    d.en!.split('/')[0].replace(/\([^)]*\)/g, '').trim()
  );

  const allowDe = quizLang === 'de' || quizLang === 'both';
  const allowEn = quizLang === 'en' || quizLang === 'both';

  const candidatesDe: QuizQuestion[] = [];
  const candidatesEn: QuizQuestion[] = [];
  let qIndex = 0;

  // Reading, listening & grammar questions for German
  if (allowDe) {
    for (const lesson of lessons) {
      for (const rq of lesson.reading.questions) {
        if (mode !== 'writing') {
          candidatesDe.push({
            id: `q-r-${qIndex++}`,
            lessonId: lesson.id,
            type: 'multiple',
            lang: 'de',
            category: 'مکالمه',
            promptFa: `بر اساس درس «${lesson.reading.titleFa}»: ${rq.questionFa}`,
            options: rq.options,
            correctAnswer: rq.options[rq.answerIndex],
            explanationFa: rq.explanationFa,
          });
        }
      }
      for (const gp of lesson.grammarPoints) {
        if (gp.commonMistake && mode !== 'writing') {
          candidatesDe.push({
            id: `q-g-${qIndex++}`,
            lessonId: lesson.id,
            type: 'multiple',
            lang: 'de',
            category: 'گرامر',
            promptFa: `کدام گزینه آلمانی صحیح است؟ (${gp.title})`,
            options: shuffle([gp.commonMistake.right, gp.commonMistake.wrong]),
            correctAnswer: gp.commonMistake.right,
            explanationFa: gp.commonMistake.reasonFa,
          });
        }
      }
    }
  }

  for (const v of fullVocabPool) {
    if (candidatesDe.length + candidatesEn.length >= Math.max(count * 4, 90)) break;

    const fullDe = `${v.article ? v.article + ' ' : ''}${v.de}`;
    const primaryFa = v.fa.split('/')[0].trim();
    const primaryEn = v.en
      ? v.en.split('/')[0].replace(/\([^)]*\)/g, '').trim()
      : TRILINGUAL_DICTIONARY.find((d) => d.de.toLowerCase() === v.de.toLowerCase())?.en?.split('/')[0].replace(/\([^)]*\)/g, '').trim();

    // === GERMAN QUESTIONS ===
    if (allowDe) {
      if (mode === 'multiple' || mode === 'mixed') {
        candidatesDe.push({
          id: `q-de-fa-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'multiple',
          lang: 'de',
          category: 'واژگان',
          promptFa: `معنی فارسی این کلمه آلمانی چیست؟`,
          promptDe: fullDe,
          audioTextDe: fullDe,
          options: shuffle([primaryFa, ...pickDistractors(primaryFa, allFaPool, 3)]),
          correctAnswer: primaryFa,
          explanationFa: `آلمانی: ${fullDe} (${v.phonetic})${primaryEn ? ` · انگلیسی: ${primaryEn}` : ''}`,
        });

        if (v.article) {
          candidatesDe.push({
            id: `q-art-${qIndex++}`,
            lessonId: lessons[0].id,
            type: 'multiple',
            lang: 'de',
            category: 'آرتیکل',
            promptFa: `آرتیکل صحیح اسم «${v.de}» (${primaryFa}) کدام است؟`,
            promptDe: `___ ${v.de}`,
            audioTextDe: fullDe,
            options: ['der', 'die', 'das'],
            correctAnswer: v.article,
            explanationFa: `آرتیکل صحیح «${v.article} ${v.de}» است.`,
          });
        }

        candidatesDe.push({
          id: `q-fa-de-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'multiple',
          lang: 'de',
          category: 'واژگان',
          promptFa: `معادل آلمانی «${primaryFa}» کدام است؟`,
          options: shuffle([fullDe, ...pickDistractors(fullDe, allDePool, 3)]),
          correctAnswer: fullDe,
          explanationFa: `${fullDe} (${v.phonetic})${primaryEn ? ` · انگلیسی: ${primaryEn}` : ''}`,
        });
      }

      if (mode === 'writing' || mode === 'mixed') {
        candidatesDe.push({
          id: `q-w-de-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'writing',
          lang: 'de',
          category: 'نوشتن',
          promptFa: `معادل آلمانی «${primaryFa}» را بنویسید${v.article ? ' (با یا بدون آرتیکل)' : ''}:`,
          audioTextDe: fullDe,
          correctAnswer: fullDe,
          acceptedAnswers: [v.de, fullDe],
          explanationFa: `پاسخ صحیح آلمانی: ${fullDe} (${v.phonetic})`,
        });
      }
    }

    // === ENGLISH QUESTIONS ===
    if (allowEn && primaryEn) {
      if (mode === 'multiple' || mode === 'mixed') {
        candidatesEn.push({
          id: `q-en-fa-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'multiple',
          lang: 'en',
          category: 'واژگان',
          promptFa: `معنی فارسی این کلمه انگلیسی چیست؟`,
          promptDe: primaryEn,
          audioTextEn: primaryEn,
          options: shuffle([primaryFa, ...pickDistractors(primaryFa, allFaPool, 3)]),
          correctAnswer: primaryFa,
          explanationFa: `انگلیسی: ${primaryEn} · آلمانی: ${fullDe} (${v.phonetic})`,
        });

        candidatesEn.push({
          id: `q-fa-en-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'multiple',
          lang: 'en',
          category: 'واژگان',
          promptFa: `معادل انگلیسی «${primaryFa}» کدام است؟`,
          options: shuffle([primaryEn, ...pickDistractors(primaryEn, allEnPool, 3)]),
          correctAnswer: primaryEn,
          explanationFa: `انگلیسی: ${primaryEn} · آلمانی: ${fullDe}`,
        });
      }

      if (mode === 'writing' || mode === 'mixed') {
        const cleanVariants = v.en!
          .replace(/\([^)]*\)/g, '')
          .split('/')
          .map((s) => s.trim())
          .filter(Boolean);
        candidatesEn.push({
          id: `q-w-en-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'writing',
          lang: 'en',
          category: 'نوشتن',
          promptFa: `معادل انگلیسی «${primaryFa}» را تایپ کنید:`,
          audioTextEn: primaryEn,
          correctAnswer: primaryEn,
          acceptedAnswers: cleanVariants.length > 0 ? cleanVariants : [primaryEn],
          explanationFa: `پاسخ صحیح انگلیسی: ${primaryEn} (آلمانی: ${fullDe})`,
        });

        candidatesEn.push({
          id: `q-w-en-dict-${qIndex++}`,
          lessonId: lessons[0].id,
          type: 'writing',
          lang: 'en',
          category: 'شنیدار',
          promptFa: `به تلفظ انگلیسی گوش دهید و کلمه را بنویسید (راهنما: ${primaryFa}):`,
          audioTextEn: primaryEn,
          correctAnswer: primaryEn,
          acceptedAnswers: cleanVariants.length > 0 ? cleanVariants : [primaryEn],
          explanationFa: `املای صحیح انگلیسی: ${primaryEn}`,
        });
      }
    }
  }

  let combined: QuizQuestion[] = [];
  if (quizLang === 'both') {
    const deShuf = shuffle(candidatesDe.filter((c) => (mode === 'writing' ? c.type === 'writing' : mode === 'multiple' ? c.type === 'multiple' : true)));
    const enShuf = shuffle(candidatesEn.filter((c) => (mode === 'writing' ? c.type === 'writing' : mode === 'multiple' ? c.type === 'multiple' : true)));
    const half = Math.ceil(count / 2);
    for (let i = 0; i < Math.max(deShuf.length, enShuf.length) && combined.length < count; i++) {
      if (i < half && deShuf[i]) combined.push(deShuf[i]);
      if (combined.length < count && enShuf[i]) combined.push(enShuf[i]);
    }
    return shuffle(combined).slice(0, count);
  }

  combined = quizLang === 'en' ? candidatesEn : candidatesDe;

  if (mode === 'mixed') {
    const mult = shuffle(combined.filter((c) => c.type === 'multiple'));
    const writ = shuffle(combined.filter((c) => c.type === 'writing'));
    const half = Math.ceil(count / 2);
    const chosen: QuizQuestion[] = [];
    for (let i = 0; i < Math.max(mult.length, writ.length) && chosen.length < count; i++) {
      if (i < half && mult[i]) chosen.push(mult[i]);
      if (chosen.length < count && writ[i]) chosen.push(writ[i]);
    }
    return shuffle(chosen).slice(0, count);
  }

  const filtered = combined.filter((c) => (mode === 'writing' ? c.type === 'writing' : c.type === 'multiple'));
  return shuffle(filtered).slice(0, count);
}

export function checkWrittenAnswer(userInput: string, q: QuizQuestion): boolean {
  const cleanUserDe = normalizeGerman(userInput);
  const cleanUserFa = normalizePersian(userInput);
  if (!cleanUserDe && !cleanUserFa) return false;

  const targets = q.acceptedAnswers && q.acceptedAnswers.length > 0 ? q.acceptedAnswers : [q.correctAnswer];
  return targets.some((t) => {
    const tDe = normalizeGerman(t);
    const tRaw = t.toLowerCase().trim().replace(/^(to|the|a|an)\s+/i, '').replace(/[.,!?;:]/g, '');
    const uRaw = userInput.toLowerCase().trim().replace(/^(to|the|a|an)\s+/i, '').replace(/[.,!?;:]/g, '');
    return uRaw === tRaw || cleanUserDe === tDe;
  });
}
