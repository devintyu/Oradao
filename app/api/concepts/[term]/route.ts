import { NextRequest, NextResponse } from 'next/server';

const CONCEPTS: Record<string, {
  chinese?: string;
  tradition: 'eastern' | 'western' | 'fusion';
  shortDefinition: string;
  longDefinition: string;
  relatedTerms: string[];
}> = {
  'bazi': {
    chinese: '八字',
    tradition: 'eastern',
    shortDefinition: 'The Four Pillars of Destiny — the foundational Chinese system of destiny analysis based on birth year, month, day, and hour.',
    longDefinition: 'Ba Zi (八字, "Eight Characters") is the complete Chinese metaphysical system for destiny analysis. It creates four pillars from your birth date and time: Year Pillar (年柱), Month Pillar (月柱), Day Pillar (日柱), and Hour Pillar (時柱). Each pillar consists of a Heavenly Stem (天干) and Earthly Branch (地支), producing eight characters total. The Day Stem represents the self (Day Master). The relationships between all eight characters reveal life patterns, timing, wealth, relationships, career, and health tendencies.',
    relatedTerms: ['four-pillars', 'day-master', 'heavenly-stems', 'earthly-branches', 'ganzhi'],
  },
  'four-pillars': {
    chinese: '四柱',
    tradition: 'eastern',
    shortDefinition: 'The four columns of a Ba Zi chart: Year, Month, Day, and Hour Pillars.',
    longDefinition: 'The Four Pillars (四柱) represent the four temporal dimensions of birth: Year Pillar (from the Chinese solar year), Month Pillar (from the solar month), Day Pillar (the most personal pillar, representing the self), and Hour Pillar (the most specific layer, revealing hidden self and later life). Each pillar contains one Heavenly Stem and one Earthly Branch.',
    relatedTerms: ['bazi', 'day-master', 'ganzhi'],
  },
  'wu-xing': {
    chinese: '五行',
    tradition: 'eastern',
    shortDefinition: 'The Five Elements: Wood (木), Fire (火), Earth (土), Metal (金), Water (水).',
    longDefinition: 'Wu Xing (五行, "Five Movements") describes the five elemental forces that govern all phenomena in Chinese metaphysics. Wood (木) represents growth and expansion. Fire (火) represents transformation and expression. Earth (土) represents stability and nourishment. Metal (金) represents precision and contraction. Water (水) represents wisdom and flow. Every Ba Zi chart has a Wu Xing balance profile. Excess or deficiency in any element creates specific life patterns — the Oracle identifies these and reveals what they mean for your path.',
    relatedTerms: ['bazi', 'day-master', 'elemental-balance'],
  },
  'five-elements': {
    chinese: '五行',
    tradition: 'eastern',
    shortDefinition: 'Wood, Fire, Earth, Metal, Water — the five forces governing all Chinese metaphysical analysis.',
    longDefinition: 'See Wu Xing (五行). The Five Elements govern Ba Zi analysis, Feng Shui, Traditional Chinese Medicine, and all branches of Chinese metaphysics. In Ba Zi, the elemental composition of your four pillars determines your natural strengths, challenges, and the types of years that will support or challenge you.',
    relatedTerms: ['wu-xing', 'bazi', 'da-yun'],
  },
  'da-yun': {
    chinese: '大運',
    tradition: 'eastern',
    shortDefinition: 'Ten-year fate cycles that change your elemental environment throughout life.',
    longDefinition: 'Da Yun (大運, "Major Cycle") are the most important timing tool in Ba Zi. Every 10 years, a person moves into a new Ganzhi combination (one Heavenly Stem and one Earthly Branch) that modifies their elemental environment. A favorable Da Yun can dramatically amplify success; an unfavorable one creates resistance regardless of effort. Understanding your current Da Yun is essential for timing major decisions. The Oracle calculates your complete Da Yun sequence from birth to age 100+.',
    relatedTerms: ['bazi', 'liu-nian', 'ganzhi', 'heavenly-stems'],
  },
  'liu-nian': {
    chinese: '流年',
    tradition: 'eastern',
    shortDefinition: 'Annual luck pillars — the Ganzhi energy of each calendar year.',
    longDefinition: 'Liu Nian (流年, "Flowing Year") refers to the Ba Zi pillar for each calendar year. Each year introduces a new Heavenly Stem and Earthly Branch combination that interacts with both your natal chart and your current Da Yun. When a Liu Nian strongly supports your Day Master and aligns with your Da Yun, extraordinary opportunities arise. When it clashes with your chart, obstacles appear. The Oracle identifies your specific annual patterns.',
    relatedTerms: ['da-yun', 'bazi', 'ganzhi'],
  },
  'ganzhi': {
    chinese: '干支',
    tradition: 'eastern',
    shortDefinition: 'The stem-branch combination system — the 60-year cycle of Heavenly Stems and Earthly Branches.',
    longDefinition: 'Ganzhi (干支) is the combination of Heavenly Stems (天干, 10 stems) and Earthly Branches (地支, 12 branches) that creates a 60-year cycle. Each combination has a unique elemental character. The year 2024 is Jiazi (甲子) — Wood Rat. The year 2025 is Yichou (乙丑) — Wood Ox. Every day also has a Ganzhi combination. The Ganzhi system is the foundation of Ba Zi, Da Yun, Liu Nian, and daily fortune analysis.',
    relatedTerms: ['heavenly-stems', 'earthly-branches', 'da-yun', 'bazi'],
  },
  'heavenly-stems': {
    chinese: '天干',
    tradition: 'eastern',
    shortDefinition: 'The 10 Heavenly Stems (甲乙丙丁戊己庚辛壬癸) — the Yang/Yin aspects of the five elements.',
    longDefinition: 'The 10 Heavenly Stems (天干) are: Jiǎ (甲, Yang Wood), Yǐ (乙, Yin Wood), Bǐng (丙, Yang Fire), Dīng (丁, Yin Fire), Wù (戊, Yang Earth), Jǐ (己, Yin Earth), Gēng (庚, Yang Metal), Xīn (辛, Yin Metal), Rén (壬, Yang Water), Guǐ (癸, Yin Water). Your Day Stem is your Day Master — the most important character in your chart, representing your core self.',
    relatedTerms: ['earthly-branches', 'day-master', 'ganzhi', 'wu-xing'],
  },
  'earthly-branches': {
    chinese: '地支',
    tradition: 'eastern',
    shortDefinition: 'The 12 Earthly Branches (子丑寅卯辰巳午未申酉戌亥) — corresponding to the 12 animals and 12 months.',
    longDefinition: 'The 12 Earthly Branches (地支) correspond to: Zi (子, Rat, Water), Chou (丑, Ox, Earth), Yin (寅, Tiger, Wood), Mao (卯, Rabbit, Wood), Chen (辰, Dragon, Earth), Si (巳, Snake, Fire), Wu (午, Horse, Fire), Wei (未, Goat, Earth), Shen (申, Monkey, Metal), You (酉, Rooster, Metal), Xu (戌, Dog, Earth), Hai (亥, Pig, Water). Each branch contains hidden stems that add nuance to chart analysis.',
    relatedTerms: ['heavenly-stems', 'ganzhi', 'bazi'],
  },
  'day-master': {
    chinese: '日主',
    tradition: 'eastern',
    shortDefinition: 'The Heavenly Stem of your Day Pillar — the most important character in Ba Zi, representing your core self.',
    longDefinition: 'The Day Master (日主) is the single most important element in Ba Zi analysis. It is the Heavenly Stem (天干) of your Day Pillar and represents YOU — your personality, natural tendencies, and the lens through which your entire chart is interpreted. A strong Day Master with good support suggests resilience and self-sufficiency. A weak Day Master needing resources suggests different optimal strategies. All other pillars and cycles are analyzed in relation to their effect on your Day Master.',
    relatedTerms: ['heavenly-stems', 'bazi', 'four-pillars', 'wu-xing'],
  },
  'saturn-return': {
    tradition: 'western',
    shortDefinition: 'When Saturn returns to its natal position (around ages 29-30, 58-59) — a major life restructuring threshold.',
    longDefinition: 'Saturn takes approximately 29.5 years to complete one full orbit. When it returns to its exact natal position, it triggers the Saturn Return — a period of profound restructuring, maturation, and accountability. The first Saturn Return (ages 28-31) forces questions of authentic life direction, career legitimacy, and relationship reality. The second (ages 57-60) prompts legacy, wisdom, and life meaning. OraDao cross-references your Saturn Return timing with your Ba Zi Da Yun for complete timing intelligence.',
    relatedTerms: ['north-node', 'jupiter-cycle', 'natal-chart'],
  },
  'north-node': {
    tradition: 'western',
    shortDefinition: 'The North Node (☊) — your karmic mission in Western astrology, pointing toward soul growth.',
    longDefinition: 'The North Node (☊, also called the Dragon\'s Head) represents the direction of karmic evolution — what your soul came to develop and embody in this lifetime. It is always opposite the South Node (your past-life comfort zone). North Node in Aries points toward individual courage; in Pisces toward spiritual surrender; in Scorpio toward deep transformation. OraDao identifies when your Ba Zicycles most strongly support pursuing your North Node mission.',
    relatedTerms: ['saturn-return', 'natal-chart'],
  },
  'natal-chart': {
    tradition: 'western',
    shortDefinition: 'The map of planetary positions at your exact moment of birth — the foundational document of Western astrology.',
    longDefinition: 'A natal chart (also called a birth chart or horoscope) maps the positions of the Sun, Moon, and planets at the exact moment and location of birth. It reveals personality architecture through Sun sign, emotional nature through Moon sign, social persona through Rising sign, and life themes through planetary house placements and aspects. OraDao calculates your natal chart simultaneously with your Ba Zi chart and synthesizes both into a unified Destiny Profile.',
    relatedTerms: ['saturn-return', 'north-node', 'bazi'],
  },
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ term: string }> }
) {
  const { term } = await params;
  const normalized = term.toLowerCase().trim();
  const concept = CONCEPTS[normalized];

  if (!concept) {
    const available = Object.keys(CONCEPTS);
    return NextResponse.json(
      { error: 'Term not found', available, suggestion: `Try one of: ${available.slice(0, 5).join(', ')}` },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      term: normalized,
      chinese: concept.chinese,
      tradition: concept.tradition,
      shortDefinition: concept.shortDefinition,
      longDefinition: concept.longDefinition,
      relatedTerms: concept.relatedTerms,
      learnMoreUrl: `https://oradao.com/about`,
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=86400',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}
