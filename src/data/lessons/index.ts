import { Lesson, LevelId } from '../../types';
import { STARTER_LESSONS } from './starter';
import { A1_LESSONS } from './a1';
import { A2_LESSONS } from './a2';
import { B1_LESSONS } from './b1';
import { B2_LESSONS } from './b2';
import { EXPANDED_LESSONS } from './expandedLessons';

export const ALL_LESSONS: Lesson[] = [
  ...STARTER_LESSONS,
  ...A1_LESSONS,
  ...A2_LESSONS,
  ...B1_LESSONS,
  ...B2_LESSONS,
  ...EXPANDED_LESSONS,
].sort((a, b) => {
  const order: Record<LevelId, number> = { starter: 0, a1: 1, a2: 2, b1: 3, b2: 4 };
  if (order[a.level] !== order[b.level]) return order[a.level] - order[b.level];
  return a.order - b.order;
});

export function getLessonsByLevel(level: LevelId): Lesson[] {
  return ALL_LESSONS.filter((l) => l.level === level).sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
