// Ba Zi (Four Pillars of Destiny) Calculator
// Implements the traditional 60-year Ganzhi cycle

export const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;
export const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

export type HeavenlyStem = typeof HEAVENLY_STEMS[number];
export type EarthlyBranch = typeof EARTHLY_BRANCHES[number];
export type Element = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type Polarity = 'Yang' | 'Yin';

export interface Pillar {
  heavenlyStem: HeavenlyStem;
  earthlyBranch: EarthlyBranch;
  element: Element;
  polarity: Polarity;
}

export interface DaYun {
  startAge: number;
  endAge: number;
  stem: HeavenlyStem;
  branch: EarthlyBranch;
  element: Element;
  theme: string;
  startYear: number;
  endYear: number;
}

export interface BaZiChart {
  yearPillar: Pillar;
  monthPillar: Pillar;
  dayPillar: Pillar;
  hourPillar: Pillar;
  dayMaster: {
    stem: HeavenlyStem;
    element: Element;
    strength: 'strong' | 'weak' | 'neutral';
  };
  wuXingBalance: {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
  };
  missingElements: string[];
  favorableElements: string[];
  unfavorableElements: string[];
  daYun: DaYun[];
  currentDaYun: DaYun | null;
  liuNian: {
    year: number;
    stem: HeavenlyStem;
    branch: EarthlyBranch;
    element: Element;
  };
}

const STEM_ELEMENTS: Record<HeavenlyStem, Element> = {
  '甲': 'Wood', '乙': 'Wood',
  '丙': 'Fire', '丁': 'Fire',
  '戊': 'Earth', '己': 'Earth',
  '庚': 'Metal', '辛': 'Metal',
  '壬': 'Water', '癸': 'Water',
};

const STEM_POLARITY: Record<HeavenlyStem, Polarity> = {
  '甲': 'Yang', '乙': 'Yin',
  '丙': 'Yang', '丁': 'Yin',
  '戊': 'Yang', '己': 'Yin',
  '庚': 'Yang', '辛': 'Yin',
  '壬': 'Yang', '癸': 'Yin',
};

const BRANCH_ELEMENTS: Record<EarthlyBranch, Element> = {
  '子': 'Water', '丑': 'Earth', '寅': 'Wood', '卯': 'Wood',
  '辰': 'Earth', '巳': 'Fire', '午': 'Fire', '未': 'Earth',
  '申': 'Metal', '酉': 'Metal', '戌': 'Earth', '亥': 'Water',
};

const DA_YUN_THEMES: Record<Element, Record<Polarity, string>> = {
  Wood: {
    Yang: 'Expansion, ambition, and pioneering new territory. Growth through bold action.',
    Yin: 'Steady cultivation, artistic refinement, and nurturing existing foundations.',
  },
  Fire: {
    Yang: 'Peak vitality, recognition, and radiant leadership. The sun at its zenith.',
    Yin: 'Inner illumination, passion projects, and heart-centered connections.',
  },
  Earth: {
    Yang: 'Consolidation of power, real estate, and building lasting legacy.',
    Yin: 'Quiet accumulation, service, and deepening spiritual roots.',
  },
  Metal: {
    Yang: 'Authority, precision, and cutting away what no longer serves.',
    Yin: 'Refinement, introspection, and crystallizing true values.',
  },
  Water: {
    Yang: 'Flow, wisdom acquisition, travel, and breaking old boundaries.',
    Yin: 'Deep intuition, hidden resources, and karmic completion.',
  },
};

// Epoch: Jan 31, 1924 is Ganzhi day 0 (甲子 day)
const EPOCH_JD = 2423855;

function dateToJulianDay(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function getGanzhiIndex(jd: number): number {
  return ((jd - EPOCH_JD) % 60 + 60) % 60;
}

function indexToPillar(stemIdx: number, branchIdx: number): Pillar {
  const stem = HEAVENLY_STEMS[stemIdx % 10];
  const branch = EARTHLY_BRANCHES[branchIdx % 12];
  return {
    heavenlyStem: stem,
    earthlyBranch: branch,
    element: STEM_ELEMENTS[stem],
    polarity: STEM_POLARITY[stem],
  };
}

function getSolarMonth(year: number, month: number, day: number): number {
  const solarTermDays = [6, 4, 6, 5, 6, 6, 7, 7, 8, 8, 7, 7];
  if (day >= solarTermDays[month - 1]) return month;
  return month - 1 === 0 ? 12 : month - 1;
}

function getMonthPillar(baziYear: number, month: number, day: number): Pillar {
  const solarMonth = getSolarMonth(baziYear, month, day);
  const yearStemIdx = getGanzhiIndex(dateToJulianDay(baziYear, 2, 4)) % 10;
  const monthStemStart = (yearStemIdx % 5) * 2;
  // 寅 is month 1 (Feb/Mar), 子 is month 11
  const branchOffset = (solarMonth + 1) % 12; // 寅=2 maps to branch index 2
  const stemIdx = (monthStemStart + branchOffset) % 10;
  return indexToPillar(stemIdx, branchOffset);
}

function buildHourPillar(dayGanzhiIdx: number, hour: number): Pillar {
  const hourBranchIdx = Math.floor((hour + 1) / 2) % 12;
  const dayStemIdx = dayGanzhiIdx % 10;
  const hourStemStart = (dayStemIdx % 5) * 2;
  const stemIdx = (hourStemStart + hourBranchIdx) % 10;
  return indexToPillar(stemIdx, hourBranchIdx);
}

function calculateWuXingBalance(pillars: Pillar[]): BaZiChart['wuXingBalance'] {
  const counts: Record<Element, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  let total = 0;

  for (const p of pillars) {
    counts[p.element] += 1.5;
    counts[BRANCH_ELEMENTS[p.earthlyBranch]] += 1;
    total += 2.5;
  }

  const pct = (v: number) => Math.round((v / total) * 100);
  return {
    wood: pct(counts.Wood),
    fire: pct(counts.Fire),
    earth: pct(counts.Earth),
    metal: pct(counts.Metal),
    water: pct(counts.Water),
  };
}

function assessDayMasterStrength(
  dayMaster: HeavenlyStem,
  supportPillars: Pillar[],
): 'strong' | 'weak' | 'neutral' {
  const dmElement = STEM_ELEMENTS[dayMaster];
  const supportingElements = getProductiveAndSameElements(dmElement);
  let supportScore = 0;
  for (const p of supportPillars) {
    if (supportingElements.includes(p.element)) supportScore++;
    if (supportingElements.includes(BRANCH_ELEMENTS[p.earthlyBranch])) supportScore++;
  }
  if (supportScore >= 4) return 'strong';
  if (supportScore <= 1) return 'weak';
  return 'neutral';
}

function getProductiveAndSameElements(element: Element): Element[] {
  const productive: Record<Element, Element> = {
    Wood: 'Water', Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal',
  };
  return [element, productive[element]];
}

function elementChinese(e: Element): string {
  const map: Record<Element, string> = { Wood: '木', Fire: '火', Earth: '土', Metal: '金', Water: '水' };
  return map[e];
}

function getFavorableElements(
  dayMaster: HeavenlyStem,
  strength: 'strong' | 'weak' | 'neutral',
  balance: BaZiChart['wuXingBalance'],
): { favorable: string[]; unfavorable: string[] } {
  const dmElement = STEM_ELEMENTS[dayMaster];
  const allElements: Element[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

  const controllingElement: Record<Element, Element> = {
    Wood: 'Metal', Fire: 'Water', Earth: 'Wood', Metal: 'Fire', Water: 'Earth',
  };
  const productiveElement: Record<Element, Element> = {
    Wood: 'Water', Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal',
  };
  const outputElement: Record<Element, Element> = {
    Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood',
  };

  let favorable: Element[];
  let unfavorable: Element[];

  if (strength === 'weak') {
    favorable = [dmElement, productiveElement[dmElement]];
    unfavorable = [controllingElement[dmElement], outputElement[dmElement]];
  } else if (strength === 'strong') {
    favorable = [outputElement[dmElement], controllingElement[dmElement]];
    unfavorable = [productiveElement[dmElement], dmElement];
  } else {
    const sorted = [...allElements].sort(
      (a, b) => (balance as Record<string, number>)[a.toLowerCase()] - (balance as Record<string, number>)[b.toLowerCase()]
    );
    favorable = sorted.slice(0, 2);
    unfavorable = sorted.slice(3);
  }

  return {
    favorable: favorable.map(e => `${e} (${elementChinese(e)})`),
    unfavorable: unfavorable.map(e => `${e} (${elementChinese(e)})`),
  };
}

function getMissingElements(balance: BaZiChart['wuXingBalance']): string[] {
  const missing: string[] = [];
  if (balance.wood === 0) missing.push('Wood (木)');
  if (balance.fire === 0) missing.push('Fire (火)');
  if (balance.earth === 0) missing.push('Earth (土)');
  if (balance.metal === 0) missing.push('Metal (金)');
  if (balance.water === 0) missing.push('Water (水)');
  return missing;
}

function calculateDaYun(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  monthPillar: Pillar,
  dayMasterPolarity: Polarity,
): DaYun[] {
  const yearJd = dateToJulianDay(birthYear, 2, 4);
  const yearGanzhi = getGanzhiIndex(yearJd);
  const yearPolarity: Polarity = yearGanzhi % 2 === 0 ? 'Yang' : 'Yin';
  const isForward = yearPolarity === dayMasterPolarity;

  const birthJd = dateToJulianDay(birthYear, birthMonth, birthDay);
  const nextTermApprox = isForward
    ? dateToJulianDay(birthYear, birthMonth + 1, 6)
    : dateToJulianDay(birthYear, birthMonth - 1 || 12, 6);
  const daysToTerm = Math.abs(nextTermApprox - birthJd);
  const startAge = Math.max(1, Math.round(daysToTerm / 3));

  const monthStemIdx = HEAVENLY_STEMS.indexOf(monthPillar.heavenlyStem);
  const monthBranchIdx = EARTHLY_BRANCHES.indexOf(monthPillar.earthlyBranch);

  const daYun: DaYun[] = [];
  for (let i = 0; i < 8; i++) {
    const dir = isForward ? 1 : -1;
    const stemIdx = ((monthStemIdx + dir * (i + 1)) % 10 + 10) % 10;
    const branchIdx = ((monthBranchIdx + dir * (i + 1)) % 12 + 12) % 12;
    const stem = HEAVENLY_STEMS[stemIdx];
    const branch = EARTHLY_BRANCHES[branchIdx];
    const element = STEM_ELEMENTS[stem];
    const polarity = STEM_POLARITY[stem];
    const age = startAge + i * 10;
    daYun.push({
      startAge: age,
      endAge: age + 9,
      stem,
      branch,
      element,
      theme: DA_YUN_THEMES[element][polarity],
      startYear: birthYear + age,
      endYear: birthYear + age + 9,
    });
  }
  return daYun;
}

export function calculateBaZi(birthDate: string, birthTime: string): BaZiChart {
  const [yearStr, monthStr, dayStr] = birthDate.split('-');
  const [hourStr] = birthTime.split(':');
  const year = parseInt(yearStr);
  const month = parseInt(monthStr);
  const day = parseInt(dayStr);
  const hour = parseInt(hourStr);

  const birthJd = dateToJulianDay(year, month, day);

  // Year Pillar — Ba Zi year starts at Li Chun (approx Feb 4)
  const liChunJd = dateToJulianDay(year, 2, 4);
  const baziYear = birthJd < liChunJd ? year - 1 : year;
  const yearGanzhiIdx = getGanzhiIndex(dateToJulianDay(baziYear, 2, 4));
  const yearPillar = indexToPillar(yearGanzhiIdx % 10, yearGanzhiIdx % 12);

  // Month Pillar
  const monthPillar = getMonthPillar(baziYear, month, day);

  // Day Pillar
  const dayGanzhiIdx = getGanzhiIndex(birthJd);
  const dayPillar = indexToPillar(dayGanzhiIdx % 10, dayGanzhiIdx % 12);

  // Hour Pillar
  const hourPillar = buildHourPillar(dayGanzhiIdx, hour);

  const pillars = [yearPillar, monthPillar, dayPillar, hourPillar];

  const dayMasterStrength = assessDayMasterStrength(
    dayPillar.heavenlyStem,
    [yearPillar, monthPillar, hourPillar],
  );
  const wuXingBalance = calculateWuXingBalance(pillars);
  const missingElements = getMissingElements(wuXingBalance);
  const { favorable, unfavorable } = getFavorableElements(
    dayPillar.heavenlyStem,
    dayMasterStrength,
    wuXingBalance,
  );

  const daYun = calculateDaYun(year, month, day, monthPillar, dayPillar.polarity);

  const currentYear = new Date().getFullYear();
  const liuNianGanzhiIdx = getGanzhiIndex(dateToJulianDay(currentYear, 2, 4));
  const liuNianStem = HEAVENLY_STEMS[liuNianGanzhiIdx % 10];
  const liuNianBranch = EARTHLY_BRANCHES[liuNianGanzhiIdx % 12];

  const currentAge = currentYear - year;
  const currentDaYun = daYun.find(d => currentAge >= d.startAge && currentAge <= d.endAge) ?? daYun[0] ?? null;

  return {
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    dayMaster: {
      stem: dayPillar.heavenlyStem,
      element: dayPillar.element,
      strength: dayMasterStrength,
    },
    wuXingBalance,
    missingElements,
    favorableElements: favorable,
    unfavorableElements: unfavorable,
    daYun,
    currentDaYun,
    liuNian: {
      year: currentYear,
      stem: liuNianStem,
      branch: liuNianBranch,
      element: STEM_ELEMENTS[liuNianStem],
    },
  };
}
