import { GalleryClip } from '../types';
import { KIDS_PACK_IMAGES } from './levels';
import { ANIMALS_TUPLES, CompactClipTuple } from './gallery/galleryAnimals';
import { ANIMALS_EXTRA_TUPLES } from './gallery/galleryAnimalsExtra';
import { COLORS_TUPLES, NUMBERS_TUPLES } from './gallery/galleryColorsNumbers';
import { COLORS_EXTRA_TUPLES } from './gallery/galleryColorsExtra';
import { FOOD_TUPLES } from './gallery/galleryFood';
import { FOOD_EXTRA_TUPLES } from './gallery/galleryFoodExtra';
import { SCHOOL_TUPLES } from './gallery/gallerySchool';
import { SCHOOL_EXTRA_TUPLES } from './gallery/gallerySchoolExtra';
import { NATURE_TUPLES } from './gallery/galleryNature';
import { NATURE_EXTRA_TUPLES } from './gallery/galleryNatureExtra';
import { GREETINGS_TUPLES } from './gallery/galleryGreetings';
import { GREETINGS_EXTRA_TUPLES } from './gallery/galleryGreetingsExtra';
import { DAILY_TUPLES } from './gallery/galleryDaily';
import { DAILY_EXTRA_TUPLES } from './gallery/galleryDailyExtra';

function mergeUniqueTuples(base: CompactClipTuple[], extra: CompactClipTuple[]): CompactClipTuple[] {
  const seen = new Set<string>();
  const out: CompactClipTuple[] = [];
  for (const tuple of [...base, ...extra]) {
    const key = `${tuple[0].trim().toLowerCase()}`;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(tuple);
  }
  return out;
}

const ALL_ANIMALS_TUPLES = mergeUniqueTuples(ANIMALS_TUPLES, ANIMALS_EXTRA_TUPLES);
const ALL_COLORS_TUPLES = mergeUniqueTuples(COLORS_TUPLES, COLORS_EXTRA_TUPLES);
const ALL_FOOD_TUPLES = mergeUniqueTuples(FOOD_TUPLES, FOOD_EXTRA_TUPLES);
const ALL_SCHOOL_TUPLES = mergeUniqueTuples(SCHOOL_TUPLES, SCHOOL_EXTRA_TUPLES);
const ALL_NATURE_TUPLES = mergeUniqueTuples(NATURE_TUPLES, NATURE_EXTRA_TUPLES);
const ALL_GREETINGS_TUPLES = mergeUniqueTuples(GREETINGS_TUPLES, GREETINGS_EXTRA_TUPLES);
const ALL_DAILY_TUPLES = mergeUniqueTuples(DAILY_TUPLES, DAILY_EXTRA_TUPLES);

const CATEGORY_META: Record<
  GalleryClip['category'],
  { fa: string; img: string; accent: string; gradients: string[] }
> = {
  animals: {
    fa: 'حیوانات',
    img: KIDS_PACK_IMAGES.animals,
    accent: '#B45309',
    gradients: [
      'from-amber-100 via-orange-50 to-emerald-50',
      'from-sky-100 via-blue-50 to-amber-50',
      'from-emerald-100 via-green-50 to-lime-50',
      'from-rose-100 via-pink-50 to-orange-50',
    ],
  },
  colors: {
    fa: 'رنگ‌ها',
    img: KIDS_PACK_IMAGES.school,
    accent: '#7C3AED',
    gradients: [
      'from-slate-50 via-white to-slate-100',
      'from-sky-50 via-white to-rose-50',
    ],
  },
  numbers: {
    fa: 'اعداد ۱ تا ۱۰۰',
    img: KIDS_PACK_IMAGES.school,
    accent: '#1D4ED8',
    gradients: [
      'from-blue-100 via-sky-50 to-indigo-50',
      'from-cyan-100 via-blue-50 to-teal-50',
      'from-indigo-100 via-violet-50 to-sky-50',
    ],
  },
  food: {
    fa: 'خوراکی‌ها',
    img: KIDS_PACK_IMAGES.food,
    accent: '#DC2626',
    gradients: [
      'from-rose-100 via-orange-50 to-amber-50',
      'from-yellow-100 via-amber-50 to-lime-50',
      'from-emerald-100 via-lime-50 to-yellow-50',
    ],
  },
  school: {
    fa: 'مدرسه و خانواده',
    img: KIDS_PACK_IMAGES.greetings,
    accent: '#0F766E',
    gradients: [
      'from-teal-100 via-emerald-50 to-sky-50',
      'from-indigo-100 via-blue-50 to-cyan-50',
      'from-amber-100 via-yellow-50 to-sky-50',
    ],
  },
  nature: {
    fa: 'طبیعت و ماشین',
    img: KIDS_PACK_IMAGES.nature,
    accent: '#0284C7',
    gradients: [
      'from-sky-100 via-cyan-50 to-emerald-50',
      'from-emerald-100 via-teal-50 to-blue-50',
      'from-indigo-100 via-sky-50 to-slate-100',
    ],
  },
  greetings: {
    fa: 'سلام و ادب',
    img: KIDS_PACK_IMAGES.greetings,
    accent: '#2563EB',
    gradients: [
      'from-sky-100 via-blue-50 to-yellow-50',
      'from-violet-100 via-purple-50 to-pink-50',
      'from-amber-100 via-rose-50 to-sky-50',
    ],
  },
  daily: {
    fa: 'کلیپ‌های روزمره',
    img: KIDS_PACK_IMAGES.school,
    accent: '#4F46E5',
    gradients: [
      'from-indigo-100 via-blue-50 to-amber-50',
      'from-slate-100 via-sky-50 to-emerald-50',
      'from-orange-100 via-amber-50 to-rose-50',
    ],
  },
};

function buildCategoryClips(
  category: GalleryClip['category'],
  tuples: CompactClipTuple[],
  startOrder: number
): GalleryClip[] {
  const meta = CATEGORY_META[category];
  return tuples.map((t, idx) => {
    const [wordDe, article, wordFa, wordEn, phoneticFa, emoji, swatchHex, numberValue] = t;
    const order = startOrder + idx;
    const fullDe = article ? `${article} ${wordDe}` : wordDe;
    return {
      id: `${category}-${idx + 1}`,
      order,
      category,
      categoryFa: meta.fa,
      titleFa: `${wordFa} (${fullDe})`,
      wordDe,
      article: article || undefined,
      wordFa,
      wordEn,
      phoneticFa,
      emoji,
      swatchHex,
      numberValue,
      accentHex: swatchHex && swatchHex !== '#F8FAFC' && swatchHex !== '#E2E8F0' && swatchHex !== '#FEF08A'
        ? swatchHex
        : meta.accent,
      bgGradient: meta.gradients[idx % meta.gradients.length],
      coverImage: meta.img,
    };
  });
}

function buildAllClips(): GalleryClip[] {
  const groups: [GalleryClip['category'], CompactClipTuple[]][] = [
    ['animals', ALL_ANIMALS_TUPLES],
    ['colors', ALL_COLORS_TUPLES],
    ['numbers', NUMBERS_TUPLES],
    ['food', ALL_FOOD_TUPLES],
    ['school', ALL_SCHOOL_TUPLES],
    ['nature', ALL_NATURE_TUPLES],
    ['greetings', ALL_GREETINGS_TUPLES],
    ['daily', ALL_DAILY_TUPLES],
  ];

  const all: GalleryClip[] = [];
  let cursor = 1;
  for (const [cat, tuples] of groups) {
    const built = buildCategoryClips(cat, tuples, cursor);
    all.push(...built);
    cursor += built.length;
  }
  return all;
}

export const GALLERY_CLIPS: GalleryClip[] = buildAllClips();

export const GALLERY_CATEGORIES: { id: 'all' | GalleryClip['category']; labelFa: string; count: number }[] = [
  { id: 'all', labelFa: 'همه', count: GALLERY_CLIPS.length },
  { id: 'animals', labelFa: 'حیوانات', count: ALL_ANIMALS_TUPLES.length },
  { id: 'colors', labelFa: 'رنگ‌ها', count: ALL_COLORS_TUPLES.length },
  { id: 'numbers', labelFa: 'اعداد ۱ تا ۱۰۰', count: NUMBERS_TUPLES.length },
  { id: 'food', labelFa: 'خوراکی‌ها', count: ALL_FOOD_TUPLES.length },
  { id: 'school', labelFa: 'مدرسه و خانواده', count: ALL_SCHOOL_TUPLES.length },
  { id: 'nature', labelFa: 'طبیعت و ماشین', count: ALL_NATURE_TUPLES.length },
  { id: 'greetings', labelFa: 'سلام و ادب', count: ALL_GREETINGS_TUPLES.length },
  { id: 'daily', labelFa: 'روزمره', count: ALL_DAILY_TUPLES.length },
];
