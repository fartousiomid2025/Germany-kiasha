export type LevelId = 'starter' | 'a1' | 'a2' | 'b1' | 'b2';

export type SkillType = 'speaking' | 'listening' | 'reading' | 'writing' | 'grammar' | 'vocabulary';

export type Gender = 'der' | 'die' | 'das' | 'none';

export type PartOfSpeech =
  | 'اسم'
  | 'فعل'
  | 'صفت'
  | 'قید'
  | 'حرف اضافه'
  | 'حرف ربط'
  | 'ضمیر'
  | 'عبارت'
  | 'عدد'
  | 'حرف تعریف';

export interface VocabExample {
  de: string;
  fa: string;
  phonetic?: string;
}

export interface VocabItem {
  id: string;
  de: string;
  article?: 'der' | 'die' | 'das';
  plural?: string;
  fa: string;
  en?: string;
  phonetic: string;
  pos: PartOfSpeech;
  level: LevelId;
  category: string;
  examples: VocabExample[];
  conjugation?: string;
  synonyms?: string[];
  note?: string;
}

export interface GalleryClip {
  id: string;
  order: number;
  category: 'animals' | 'colors' | 'numbers' | 'food' | 'school' | 'nature' | 'greetings' | 'daily';
  categoryFa: string;
  titleFa: string;
  wordDe: string;
  article?: 'der' | 'die' | 'das';
  wordFa: string;
  wordEn: string;
  phoneticFa: string;
  emoji: string;
  swatchHex?: string;
  numberValue?: number;
  accentHex: string;
  bgGradient: string;
  coverImage: string;
}

export interface DialogueLine {
  speaker: string;
  roleFa: string;
  de: string;
  fa: string;
  phonetic: string;
  tip?: string;
}

export interface GrammarPoint {
  title: string;
  summaryFa: string;
  tier: 'پایه' | 'متوسط' | 'پیشرفته';
  formula?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
  examples: { de: string; fa: string; highlight?: string }[];
  commonMistake?: { wrong: string; right: string; reasonFa: string };
}

export interface VideoSlide {
  id: string;
  titleFa: string;
  subtitleDe: string;
  narrationFa: string;
  narrationDe: string;
  durationSec: number;
  visualType: 'title' | 'concept' | 'dialogue' | 'table' | 'vocab' | 'tip';
  keyPoints: { de?: string; fa: string; highlight?: string }[];
  tablePreview?: { headers: string[]; rows: string[][] };
}

export interface ReadingPassage {
  titleDe: string;
  titleFa: string;
  textDe: string;
  textFa: string;
  questions: {
    questionFa: string;
    options: string[];
    answerIndex: number;
    explanationFa: string;
  }[];
}

export interface WritingTask {
  titleFa: string;
  promptFa: string;
  promptDe?: string;
  hintsFa: string[];
  sampleAnswerDe: string;
  sampleAnswerFa: string;
}

export interface ListeningScript {
  titleFa: string;
  scenarioFa: string;
  lines: { speaker: string; de: string; fa: string }[];
  comprehension: {
    questionFa: string;
    options: string[];
    answerIndex: number;
    explanationFa: string;
  }[];
}

export interface Lesson {
  id: string;
  level: LevelId;
  order: number;
  titleFa: string;
  titleDe: string;
  durationMin: number;
  summaryFa: string;
  objectivesFa: string[];
  skills: SkillType[];
  grammarTier: 'پایه' | 'متوسط' | 'پیشرفته';
  videoSlides: VideoSlide[];
  vocabulary: VocabItem[];
  grammarPoints: GrammarPoint[];
  dialogue: DialogueLine[];
  listening: ListeningScript;
  reading: ReadingPassage;
  writing: WritingTask;
  speakingPrompts: { promptFa: string; starterDe: string; modelDe: string; modelFa: string }[];
  audioSummaryText: string;
}

export interface LevelInfo {
  id: LevelId;
  code: string;
  labelFa: string;
  titleFa: string;
  cefr: string;
  grammarTier: 'پایه' | 'متوسط' | 'پیشرفته';
  descriptionFa: string;
  goalsFa: string[];
  image: string;
  colorClass: string;
}

export type CourseTrackId = 'intro' | 'interchange-1' | 'interchange-2' | 'interchange-3';

export type StudyLang = 'de' | 'en';

export type QuizLang = 'de' | 'en' | 'both';

export interface LibraryItem {
  id: string;
  title: string;
  kind: 'pdf' | 'audio';
  level: LevelId | CourseTrackId | 'general';
  lessonId?: string;
  unitNumber?: number;
  trackOrder?: number;
  linkedBatchId?: string;
  linkedBaseName?: string;
  notes?: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: number;
  blob: Blob;
}

export interface LibraryItemMeta {
  id: string;
  title: string;
  kind: 'pdf' | 'audio';
  level: LevelId | CourseTrackId | 'general';
  lessonId?: string;
  unitNumber?: number;
  trackOrder?: number;
  linkedBatchId?: string;
  linkedBaseName?: string;
  notes?: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: number;
}

export type QuizMode = 'multiple' | 'writing' | 'mixed';

export interface QuizQuestion {
  id: string;
  lessonId: string;
  type: 'multiple' | 'writing';
  lang?: 'de' | 'en';
  category: 'واژگان' | 'آرتیکل' | 'گرامر' | 'شنیدار' | 'مکالمه' | 'نوشتن';
  promptFa: string;
  promptDe?: string;
  audioTextDe?: string;
  audioTextEn?: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanationFa: string;
}

export interface QuizAttempt {
  id: string;
  date: number;
  lessonIds: string[];
  titleFa: string;
  mode: QuizMode;
  quizLang?: QuizLang;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
}

export interface AppProgress {
  completedLessonIds: string[];
  favoriteWordIds: string[];
  masteredWordIds: string[];
  lastLessonId?: string;
  offlineCachedAt?: number;
  quizHistory: QuizAttempt[];
}

export type TabId = 'home' | 'lessons' | 'gallery' | 'dictionary' | 'quiz' | 'library';
