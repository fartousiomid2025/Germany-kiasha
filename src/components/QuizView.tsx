import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_LESSONS } from '../data/lessons';
import { LEVELS } from '../data/levels';
import { AppProgress, QuizAttempt, QuizLang, QuizMode, QuizQuestion } from '../types';
import { checkWrittenAnswer, generateQuizQuestions } from '../utils/quizEngine';
import { speakText } from '../utils/speech';

interface QuizViewProps {
  initialLessonId?: string | null;
  progress: AppProgress;
  onSaveAttempt: (attempt: QuizAttempt) => void;
}

const GERMAN_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

export const QuizView: React.FC<QuizViewProps> = ({
  initialLessonId,
  progress,
  onSaveAttempt,
}) => {
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>(
    initialLessonId ? [initialLessonId] : [ALL_LESSONS[0].id]
  );
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [mode, setMode] = useState<QuizMode>('mixed');
  const [quizLang, setQuizLang] = useState<QuizLang>('both');

  // Active quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [correctMap, setCorrectMap] = useState<Record<string, boolean>>({});
  const [writingInput, setWritingInput] = useState('');
  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');

  const toggleLesson = (id: string) => {
    setSelectedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectStudiedLessons = () => {
    if (progress.completedLessonIds.length > 0) {
      setSelectedLessonIds(progress.completedLessonIds);
    }
  };

  const selectLevelLessons = (levelId: string) => {
    const ids = ALL_LESSONS.filter((l) => l.level === levelId).map((l) => l.id);
    setSelectedLessonIds(ids);
  };

  const startQuiz = (customQuestions?: QuizQuestion[]) => {
    const targetIds = selectedLessonIds.length > 0 ? selectedLessonIds : [ALL_LESSONS[0].id];
    const generated = customQuestions ?? generateQuizQuestions(targetIds, questionCount, mode, quizLang);
    setQuestions(generated);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedMap({});
    setCorrectMap({});
    setWritingInput('');
    setPhase('running');
  };

  const currentQ = questions[currentIdx];

  const handleSubmitCurrent = (chosenVal?: string) => {
    if (!currentQ || checkedMap[currentQ.id]) return;
    const val = chosenVal !== undefined ? chosenVal : writingInput;
    const isCorrect =
      currentQ.type === 'multiple'
        ? val === currentQ.correctAnswer
        : checkWrittenAnswer(val, currentQ);

    setAnswers((p) => ({ ...p, [currentQ.id]: val }));
    setCheckedMap((p) => ({ ...p, [currentQ.id]: true }));
    setCorrectMap((p) => ({ ...p, [currentQ.id]: isCorrect }));
  };

  const handleNextOrFinish = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setWritingInput('');
    } else {
      const correctCount = Object.values(correctMap).filter(Boolean).length;
      const pct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
      const firstLesson = ALL_LESSONS.find((l) => l.id === selectedLessonIds[0]);
      const title =
        selectedLessonIds.length === 1 && firstLesson
          ? `${firstLesson.titleFa}`
          : `آزمون ترکیبی (${selectedLessonIds.length} درس)`;

      onSaveAttempt({
        id: `qa-${Date.now()}`,
        date: Date.now(),
        lessonIds: selectedLessonIds,
        titleFa: title,
        mode,
        quizLang,
        totalQuestions: questions.length,
        correctCount,
        scorePercent: pct,
      });
      setPhase('summary');
    }
  };

  const summaryStats = useMemo(() => {
    const correctCount = Object.values(correctMap).filter(Boolean).length;
    const wrongQuestions = questions.filter((q) => !correctMap[q.id]);
    const pct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
    return { correctCount, wrongQuestions, pct };
  }, [correctMap, questions]);

  return (
    <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Setup Phase */}
      {phase === 'setup' && (
        <div className="space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              آزمون و تمرین هوشمند
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              درس‌های مطالعه‌شده را انتخاب کنید، تعداد سوالات را بین ۵ تا ۳۰ مشخص کنید و نوع آزمون (تستی، نوشتاری یا ترکیبی) را تعیین نمایید.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            {/* Step 0: Language Choice (German / English / Both Random) */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                ۱. زبان آزمون را انتخاب کنید
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: 'de', title: 'آلمانی', desc: 'آزمون کلمات، آرتیکل و گرامر آلمانی' },
                    { id: 'en', title: 'انگلیسی', desc: 'آزمون کلمات، شنیدار و املای انگلیسی' },
                    { id: 'both', title: 'آلمانی و انگلیسی', desc: 'سوالات تصادفی از هر دو زبان' },
                  ] as { id: QuizLang; title: string; desc: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setQuizLang(opt.id)}
                    className={`text-right rounded-xl border p-4 transition-colors cursor-pointer space-y-1 ${
                      quizLang === opt.id
                        ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/50'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{opt.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 1: Lesson Selection */}
            <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  ۲. انتخاب درس یا دروس ({selectedLessonIds.length} انتخاب شده)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {progress.completedLessonIds.length > 0 && (
                    <button
                      type="button"
                      onClick={selectStudiedLessons}
                      className="rounded-md border border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40 px-2.5 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300 cursor-pointer"
                    >
                      فقط دروس مطالعه‌شده ({progress.completedLessonIds.length})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedLessonIds(ALL_LESSONS.map((l) => l.id))}
                    className="rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    انتخاب همه
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLessonIds([])}
                    className="rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    پاک کردن
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {LEVELS.map((lv) => {
                  const lessons = ALL_LESSONS.filter((l) => l.level === lv.id);
                  return (
                    <div key={lv.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          {lv.labelFa}
                        </span>
                        <button
                          type="button"
                          onClick={() => selectLevelLessons(lv.id)}
                          className="text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          انتخاب کل این سطح
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-48 overflow-y-auto pl-1">
                        {lessons.map((l) => {
                          const checked = selectedLessonIds.includes(l.id);
                          const studied = progress.completedLessonIds.includes(l.id);
                          return (
                            <button
                              key={l.id}
                              type="button"
                              onClick={() => toggleLesson(l.id)}
                              className={`text-right rounded-lg border px-3.5 py-2.5 text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                checked
                                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              <span className="truncate">
                                {l.order}. {l.titleFa}
                              </span>
                              {studied && (
                                <span className="text-xs text-emerald-700 dark:text-emerald-400 shrink-0">
                                  خوانده‌شده
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Question Count Slider (5 to 30) */}
            <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
              <div className="flex items-center justify-between">
                <label htmlFor="quiz-count-slider" className="text-base font-bold text-slate-900 dark:text-white">
                  ۲. تعداد سوالات آزمون
                </label>
                <span className="font-mono-num text-xl font-bold text-blue-700 dark:text-blue-400">
                  {questionCount} سوال
                </span>
              </div>
              <input
                id="quiz-count-slider"
                type="range"
                min={5}
                max={30}
                step={1}
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono-num">
                <span>5</span>
                <span>10</span>
                <span>15</span>
                <span>20</span>
                <span>25</span>
                <span>30</span>
              </div>
            </div>

            {/* Step 3: Mode */}
            <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                ۳. نوع آزمون
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'multiple', title: 'تستی (چهارگزینه‌ای)', desc: 'معنی، آرتیکل، گرامر و شنیدار' },
                  { id: 'writing', title: 'نوشتاری و املا', desc: 'تایپ معادل آلمانی با کیبورد حروف ویژه' },
                  { id: 'mixed', title: 'ترکیبی (پیشنهادی)', desc: 'نیمی تستی و نیمی نوشتاری' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id as QuizMode)}
                    className={`text-right rounded-xl border p-4 transition-colors cursor-pointer space-y-1 ${
                      mode === opt.id
                        ? 'border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-950/50'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{opt.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                disabled={selectedLessonIds.length === 0}
                onClick={() => startQuiz()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>شروع آزمون {questionCount} سوالی</span>
              </button>
            </div>
          </div>

          {/* Quiz History */}
          {progress.quizHistory.length > 0 && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                تاریخچه آزمون‌های اخیر
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="pb-2.5 font-medium">عنوان</th>
                      <th className="pb-2.5 font-medium">نوع</th>
                      <th className="pb-2.5 font-medium">نتیجه</th>
                      <th className="pb-2.5 font-medium">درصد</th>
                      <th className="pb-2.5 font-medium">تاریخ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {progress.quizHistory.slice(0, 8).map((h) => (
                      <tr key={h.id}>
                        <td className="py-3 font-medium text-slate-900 dark:text-white">{h.titleFa}</td>
                        <td className="py-3 text-slate-600 dark:text-slate-300">
                          {h.mode === 'multiple' ? 'تستی' : h.mode === 'writing' ? 'نوشتاری' : 'ترکیبی'}
                          {h.quizLang ? ` (${h.quizLang === 'de' ? 'آلمانی' : h.quizLang === 'en' ? 'انگلیسی' : 'ترکیبی DE/EN'})` : ''}
                        </td>
                        <td className="py-3 font-mono-num text-slate-700 dark:text-slate-300">
                          {h.correctCount}/{h.totalQuestions}
                        </td>
                        <td className={`py-3 font-mono-num font-bold ${h.scorePercent >= 70 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                          {h.scorePercent}%
                        </td>
                        <td className="py-3 text-xs text-slate-500 tabular-nums">
                          {new Date(h.date).toLocaleDateString('fa-IR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Running Quiz Phase */}
      {phase === 'running' && currentQ && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              سوال <span className="font-bold text-slate-900 dark:text-white">{currentIdx + 1}</span> از {questions.length}
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{currentQ.category}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{currentQ.lang === 'en' ? 'انگلیسی' : 'آلمانی'}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{currentQ.type === 'multiple' ? 'تستی' : 'نوشتاری'}</span>
            </div>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              بازگشت به تنظیمات
            </button>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-200"
              style={{ width: `${((currentIdx + (checkedMap[currentQ.id] ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
                {currentQ.promptFa}
              </h2>
              {currentQ.promptDe && (
                <p className="font-de text-2xl font-bold text-blue-700 dark:text-blue-400">
                  {currentQ.promptDe}
                </p>
              )}
              {(currentQ.audioTextDe || currentQ.audioTextEn) && (
                <button
                  type="button"
                  onClick={() =>
                    currentQ.audioTextEn
                      ? speakText(currentQ.audioTextEn, { lang: 'en-US', rate: 0.88 })
                      : speakText(currentQ.audioTextDe!, { lang: 'de-DE', rate: 0.85 })
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{currentQ.audioTextEn ? 'پخش صوت انگلیسی' : 'پخش صوت آلمانی'}</span>
                </button>
              )}
            </div>

            {currentQ.type === 'multiple' && currentQ.options ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((opt, oi) => {
                  const isChecked = checkedMap[currentQ.id];
                  const isChosen = answers[currentQ.id] === opt;
                  const isRight = opt === currentQ.correctAnswer;
                  let cls =
                    'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-slate-800';
                  if (isChecked) {
                    if (isRight)
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                    else if (isChosen)
                      cls = 'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/50 dark:text-red-200';
                    else cls = 'border-slate-200 dark:border-slate-800 opacity-60';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={isChecked}
                      onClick={() => handleSubmitCurrent(opt)}
                      className={`text-right rounded-xl border px-4 py-3.5 text-sm sm:text-base font-medium transition-colors cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {currentQ.lang !== 'en' && (
                  <div className="flex flex-wrap gap-1.5">
                    {GERMAN_CHARS.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        disabled={checkedMap[currentQ.id]}
                        onClick={() => setWritingInput((w) => w + ch)}
                        className="font-de h-9 min-w-[36px] rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 cursor-pointer disabled:opacity-40"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    disabled={checkedMap[currentQ.id]}
                    value={writingInput}
                    onChange={(e) => setWritingInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !checkedMap[currentQ.id] && writingInput.trim()) {
                        handleSubmitCurrent();
                      }
                    }}
                    placeholder={currentQ.lang === 'en' ? 'پاسخ انگلیسی را بنویسید...' : 'پاسخ آلمانی را بنویسید...'}
                    className="font-de flex-1 min-w-[200px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-base text-slate-900 dark:text-white focus:border-blue-600 focus:outline-none"
                  />
                  {!checkedMap[currentQ.id] && (
                    <button
                      type="button"
                      disabled={!writingInput.trim()}
                      onClick={() => handleSubmitCurrent()}
                      className="rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-medium text-white disabled:opacity-40 cursor-pointer"
                    >
                      بررسی پاسخ
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Instant Feedback */}
            {checkedMap[currentQ.id] && (
              <div
                className={`rounded-xl p-4 border space-y-2 ${
                  correctMap[currentQ.id]
                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30'
                    : 'border-red-200 bg-red-50/70 dark:border-red-900 dark:bg-red-950/30'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {correctMap[currentQ.id] ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                      <span className="text-emerald-900 dark:text-emerald-300">پاسخ صحیح!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-red-700 dark:text-red-400" />
                      <span className="text-red-900 dark:text-red-300">
                        پاسخ نادرست — جواب درست: <span className="font-de">{currentQ.correctAnswer}</span>
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {currentQ.explanationFa}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    className="rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 text-sm font-medium cursor-pointer"
                  >
                    {currentIdx + 1 < questions.length ? 'سوال بعدی' : 'مشاهده کارنامه نهایی'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Summary Phase */}
      {phase === 'summary' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">کارنامه آزمون</p>
            <p className="font-mono-num text-5xl font-bold text-blue-700 dark:text-blue-400">
              {summaryStats.pct}%
            </p>
            <p className="text-base text-slate-700 dark:text-slate-200 tabular-nums">
              {summaryStats.correctCount} پاسخ صحیح از {questions.length} سوال
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {summaryStats.wrongQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => startQuiz(summaryStats.wrongQuestions)}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-amber-700 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>مرور مجدد {summaryStats.wrongQuestions.length} سوال اشتباه</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => startQuiz()}
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
              >
                آزمون جدید با سوالات تصادفی
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                تغییر دروس و تنظیمات
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              مرور کامل پاسخ‌ها
            </h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {questions.map((q, i) => {
                const ok = !!correctMap[q.id];
                return (
                  <div key={q.id} className="py-3.5 space-y-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {i + 1}. {q.promptFa} {q.promptDe ? `(${q.promptDe})` : ''}
                      </p>
                      <span className={`text-xs font-semibold shrink-0 ${ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
                        {ok ? 'صحیح' : 'نادرست'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      پاسخ شما: <span className="font-medium">{answers[q.id] || '—'}</span> · پاسخ صحیح: <span className="font-medium">{q.correctAnswer}</span>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{q.explanationFa}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
