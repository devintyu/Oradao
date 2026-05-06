export { ACADEMY_PATHS } from './paths';
export type { AcademyPath } from './paths';
export type { LessonContent, QuizQuestion } from './types';

import { BA_ZI_LESSONS } from './lessons/ba-zi';
import { WU_XING_LESSONS } from './lessons/wu-xing';
import { DA_YUN_LESSONS } from './lessons/da-yun';
import { LIU_NIAN_LESSONS } from './lessons/liu-nian';
import { I_CHING_LESSONS } from './lessons/i-ching';
import { NATAL_CHART_LESSONS } from './lessons/natal-chart';
import { SATURN_RETURN_LESSONS } from './lessons/saturn-return';
import { JUPITER_LESSONS } from './lessons/jupiter';
import { NORTH_NODE_LESSONS } from './lessons/north-node';
import { MOON_SIGN_LESSONS } from './lessons/moon-sign';
import { FUSION_LESSONS } from './lessons/fusion';
import { SHADOW_WORK_LESSONS } from './lessons/shadow-work';
import { HUMAN_DESIGN_LESSONS } from './lessons/human-design';
import { ANGEL_NUMBERS_LESSONS } from './lessons/angel-numbers';
import { MANIFESTATION_LESSONS } from './lessons/manifestation';
import { CHAKRA_LESSONS } from './lessons/chakras';

export const ALL_LESSONS = [
  ...BA_ZI_LESSONS,
  ...WU_XING_LESSONS,
  ...DA_YUN_LESSONS,
  ...LIU_NIAN_LESSONS,
  ...I_CHING_LESSONS,
  ...NATAL_CHART_LESSONS,
  ...SATURN_RETURN_LESSONS,
  ...JUPITER_LESSONS,
  ...NORTH_NODE_LESSONS,
  ...MOON_SIGN_LESSONS,
  ...FUSION_LESSONS,
  ...SHADOW_WORK_LESSONS,
  ...HUMAN_DESIGN_LESSONS,
  ...ANGEL_NUMBERS_LESSONS,
  ...MANIFESTATION_LESSONS,
  ...CHAKRA_LESSONS,
];

export function getLessonsByPath(pathSlug: string) {
  return ALL_LESSONS.filter(l => l.pathSlug === pathSlug).sort((a, b) => a.orderIndex - b.orderIndex);
}

export function getLessonBySlug(slug: string) {
  return ALL_LESSONS.find(l => l.slug === slug) ?? null;
}
