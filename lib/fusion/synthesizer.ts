import type { BaZiChart, Element } from '../bazi/calculator';
import type { WesternChart, ZodiacSign } from '../western/planets';

export interface DestinyProfile {
  soulArchitecture: string;
  timingIntelligence: string;
  wealthGate: string;
  relationshipCode: string;
  missionBlueprint: string;
  criticalWindow: string;
  primaryBlockage: string;
  powerElements: {
    colors: string[];
    numbers: number[];
    directions: string[];
    crystals: string[];
  };
}

const ELEMENT_RISING_SYNTHESIS: Record<Element, Record<ZodiacSign, string>> = {
  Wood: {
    Aries: 'Yang Wood rising through Aries fire — the Warrior-Pioneer, born to break new ground with righteous force',
    Taurus: 'Yang Wood rooted in Taurus earth — the Patient Builder, whose empire grows silently but unstoppably',
    Gemini: 'Wood flexibility through Gemini air — the Adaptive Visionary, weaving ideas into living systems',
    Cancer: 'Wood nurturing through Cancer water — the Sacred Gardener, cultivating emotional and creative abundance',
    Leo: 'Wood expressing through Leo fire — the Creative Leader whose authentic voice ignites entire forests',
    Virgo: 'Wood precision through Virgo earth — the Master Craftsperson, perfecting the living art of service',
    Libra: 'Wood diplomacy through Libra air — the Elegant Negotiator, bending without breaking toward harmony',
    Scorpio: 'Wood persistence through Scorpio water — the Deep-Root Phoenix, regenerating through transformation',
    Sagittarius: 'Wood expansion through Sagittarius fire — the Philosophical Pioneer, seeding truth across horizons',
    Capricorn: 'Wood ambition through Capricorn earth — the Ancient Architect, building enduring structures of wisdom',
    Aquarius: 'Wood innovation through Aquarius air — the Revolutionary Cultivator, growing the future others cannot see',
    Pisces: 'Wood creativity through Pisces water — the Mystical Weaver, growing art from the depths of soul',
  },
  Fire: {
    Aries: 'Fire Yang through Aries — the Pure Flame Leader, whose boldness can ignite or consume; mastery is everything',
    Taurus: 'Fire warmth through Taurus — the Steady Torch, whose passion builds lasting warmth into solid form',
    Gemini: 'Fire brilliance through Gemini — the Scintillating Mind, whose quick-silver intelligence lights every room',
    Cancer: 'Fire heart through Cancer — the Passionate Nurturer, whose love runs molten and deep as earth\'s core',
    Leo: 'Double Fire through Leo — the Solar Emperor/Empress, born to illuminate and be seen across lifetimes',
    Virgo: 'Fire refinement through Virgo — the Alchemical Craftsperson, distilling brilliance into perfect service',
    Libra: 'Fire beauty through Libra — the Radiant Diplomat, whose charm and justice can move mountains',
    Scorpio: 'Fire intensity through Scorpio — the Transformational Alchemist, burning away dross to reveal pure gold',
    Sagittarius: 'Fire wisdom through Sagittarius — the Illumined Teacher, carrying ancient flame to future generations',
    Capricorn: 'Fire ambition through Capricorn — the Mountain-Climbing Phoenix, turning adversity into altitude',
    Aquarius: 'Fire revolution through Aquarius — the Civilizational Innovator, carrying the torch of human evolution',
    Pisces: 'Fire spirit through Pisces — the Mystic Flame, burning with divine love in the ocean of consciousness',
  },
  Earth: {
    Aries: 'Earth Yang through Aries — the Dynamic Consolidator, building empires through decisive, grounded action',
    Taurus: 'Double Earth through Taurus — the Master of Manifestation, whose patience transforms vision into dynasty',
    Gemini: 'Earth wisdom through Gemini — the Practical Sage, grounding vast knowledge into tangible wisdom',
    Cancer: 'Earth nourishment through Cancer — the Abundant Provider, whose home becomes a sanctuary for the world',
    Leo: 'Earth authority through Leo — the Magnanimous Sovereign, whose stable power creates lasting golden ages',
    Virgo: 'Double Earth through Virgo — the Sacred Steward, whose meticulous service creates profound transformation',
    Libra: 'Earth beauty through Libra — the Architect of Harmony, building lasting structures of elegance and justice',
    Scorpio: 'Earth depth through Scorpio — the Geological Force, patient as stone, powerful as tectonic shift',
    Sagittarius: 'Earth philosophy through Sagittarius — the Grounded Sage, anchoring cosmic wisdom in practical teaching',
    Capricorn: 'Earth mastery through Capricorn — the Peak Achiever, whose discipline carves legacy into stone',
    Aquarius: 'Earth innovation through Aquarius — the Practical Revolutionary, grounding radical change in working systems',
    Pisces: 'Earth spirit through Pisces — the Manifestation Mystic, bridging heaven and earth into tangible form',
  },
  Metal: {
    Aries: 'Metal Yang through Aries — the Precision Warrior, whose clarity and courage create razor-sharp destiny',
    Taurus: 'Metal value through Taurus — the Master Appraiser, whose discernment turns raw potential into pure gold',
    Gemini: 'Metal intellect through Gemini — the Analytical Virtuoso, whose mind cuts through confusion like a blade',
    Cancer: 'Metal protection through Cancer — the Armored Guardian, whose sharp boundaries protect deep love',
    Leo: 'Metal radiance through Leo — the Golden Sovereign, whose authentic power shines with crystalline clarity',
    Virgo: 'Metal perfection through Virgo — the Supreme Craftsperson, whose pursuit of excellence yields masterworks',
    Libra: 'Double Metal through Libra — the Justice Sword, whose balanced judgment cuts to the truth of all things',
    Scorpio: 'Metal intensity through Scorpio — the Alchemical Refiner, transforming base metal into spiritual gold',
    Sagittarius: 'Metal philosophy through Sagittarius — the Truth Seeker, whose arrows of insight pierce illusion',
    Capricorn: 'Metal mastery through Capricorn — the Legendary Achiever, whose discipline forges an unbreakable legacy',
    Aquarius: 'Metal innovation through Aquarius — the Technological Visionary, engineering the future with precision',
    Pisces: 'Metal spirit through Pisces — the Refined Mystic, whose spiritual practice crystallizes into pure wisdom',
  },
  Water: {
    Aries: 'Water Yang through Aries — the Flowing Warrior, whose adaptive intelligence overwhelms all resistance',
    Taurus: 'Water depth through Taurus — the Still Pool, whose patience and depth conceal extraordinary power',
    Gemini: 'Water intelligence through Gemini — the Mercurial Sage, whose fluid mind navigates all complexity',
    Cancer: 'Double Water through Cancer — the Ocean Soul, whose emotional depth and intuition are prophetic gifts',
    Leo: 'Water creativity through Leo — the Emotional Artist, whose feeling-intelligence creates moving works of power',
    Virgo: 'Water wisdom through Virgo — the Healing Practitioner, whose intuition refines service into sacred art',
    Libra: 'Water harmony through Libra — the Empathic Diplomat, reading the emotional undercurrents of all relations',
    Scorpio: 'Double Water through Scorpio — the Deep Ocean Oracle, whose psychic depth penetrates all hidden truths',
    Sagittarius: 'Water wisdom through Sagittarius — the Traveling Sage, whose flowing knowledge becomes universal truth',
    Capricorn: 'Water mastery through Capricorn — the Strategic Grandmaster, whose patience outlasts all opposition',
    Aquarius: 'Water vision through Aquarius — the Quantum Oracle, whose intuitive leaps shape collective consciousness',
    Pisces: 'Double Water through Pisces — the Cosmic Channel, whose boundless compassion carries divine intelligence',
  },
};

const WEALTH_ELEMENT_GATES: Record<Element, string> = {
  Wood: 'Your wealth element is Earth (土) — real estate, tangible assets, and patient accumulation are your golden paths. The Earth grows beneath Wood\'s roots.',
  Fire: 'Your wealth element is Metal (金) — financial systems, precious resources, and structured investments amplify Fire\'s brightness.',
  Earth: 'Your wealth element is Water (水) — cash flow, investments, and fluid money movement feed Earth\'s abundance.',
  Metal: 'Your wealth element is Wood (木) — growth industries, creative ventures, and expanding businesses are Metal\'s wealth pathways.',
  Water: 'Your wealth element is Fire (火) — recognition, reputation, and performance-based income ignite Water\'s latent wealth.',
};

const RELATIONSHIP_BRANCH_CODES: Record<string, string> = {
  '子': 'Rat — your partnership archetype seeks intellectual connection and shared vision in fluid, adaptable bonds',
  '丑': 'Ox — your relationship code calls for stable, loyal partnerships built on shared values and patient devotion',
  '寅': 'Tiger — you attract and need passionate, independent partners who honor your fierce need for authentic freedom',
  '卯': 'Rabbit — gentle yet tenacious, you thrive in harmonious partnerships marked by beauty, grace, and mutual care',
  '辰': 'Dragon — magnetic and ambitious, you call in powerful partners who match your cosmic vision and earthy depth',
  '巳': 'Snake — your relationships are intense, transformative encounters where nothing remains superficial',
  '午': 'Horse — freedom-loving and passionate, you need partnership that expands rather than constrains your horizon',
  '未': 'Goat — artistic and empathic, you attract creative souls who honor your depth of feeling and aesthetic sensitivity',
  '申': 'Monkey — wit and intelligence are your love languages; you bond deepest through shared laughter and clever minds',
  '酉': 'Rooster — precise and loyal, your ideal partnership is one of mutual refinement and shared standards of excellence',
  '戌': 'Dog — fiercely loyal and protective, you create partnerships built on unshakeable trust and shared purpose',
  '亥': 'Pig — generous and sensual, you attract abundance through relationships of genuine warmth and deep sincerity',
};

const NORTH_NODE_MISSIONS: Record<ZodiacSign, string> = {
  Aries: 'claim radical individuality and pioneer uncharted territory',
  Taurus: 'build lasting material abundance and embody earthy sensory wisdom',
  Gemini: 'master communication, weave connections, and embrace life\'s beautiful duality',
  Cancer: 'create sacred emotional sanctuary and nurture from authentic feeling',
  Leo: 'shine with undiluted creative self-expression and heart-led courage',
  Virgo: 'offer sacred service through refined mastery and discerning craft',
  Libra: 'co-create in harmonious partnership and embody living justice',
  Scorpio: 'master depth transformation and alchemize shadow into power',
  Sagittarius: 'expand through philosophical truth-seeking and visionary teaching',
  Capricorn: 'achieve worldly mastery and build a legacy that outlasts lifetimes',
  Aquarius: 'innovate for collective evolution and embody humanitarian vision',
  Pisces: 'dissolve into spiritual surrender and channel compassion as healing',
};

function addDays(date: Date, days: number): string {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function elementColors(element: Element): string[] {
  const map: Record<Element, string[]> = {
    Wood: ['Forest Green', 'Jade', 'Teal', 'Olive'],
    Fire: ['Crimson', 'Orange', 'Gold', 'Coral'],
    Earth: ['Amber', 'Ochre', 'Terracotta', 'Cream'],
    Metal: ['White', 'Silver', 'Light Grey', 'Champagne'],
    Water: ['Midnight Blue', 'Black', 'Deep Purple', 'Charcoal'],
  };
  return map[element];
}

function elementNumbers(element: Element): number[] {
  const map: Record<Element, number[]> = {
    Wood: [3, 4, 8, 43],
    Fire: [2, 7, 9, 27],
    Earth: [5, 10, 0, 50],
    Metal: [4, 9, 6, 49],
    Water: [1, 6, 8, 16],
  };
  return map[element];
}

function elementDirections(element: Element): string[] {
  const map: Record<Element, string[]> = {
    Wood: ['East', 'Southeast'],
    Fire: ['South'],
    Earth: ['Center', 'Northeast', 'Southwest'],
    Metal: ['West', 'Northwest'],
    Water: ['North'],
  };
  return map[element];
}

function elementCrystals(element: Element): string[] {
  const map: Record<Element, string[]> = {
    Wood: ['Malachite', 'Green Aventurine', 'Jade', 'Emerald'],
    Fire: ['Ruby', 'Carnelian', 'Garnet', 'Sunstone'],
    Earth: ['Citrine', 'Tiger\'s Eye', 'Yellow Jasper', 'Amber'],
    Metal: ['Clear Quartz', 'White Topaz', 'Selenite', 'Diamond'],
    Water: ['Black Tourmaline', 'Obsidian', 'Lapis Lazuli', 'Sapphire'],
  };
  return map[element];
}

export function synthesizeDestinyProfile(
  bazi: BaZiChart,
  western: WesternChart,
): DestinyProfile {
  const dayElement = bazi.dayMaster.element;
  const risingSign = western.risingSign;
  const now = new Date();

  // Soul Architecture
  const soulArchitecture = ELEMENT_RISING_SYNTHESIS[dayElement]?.[risingSign]
    ?? `${dayElement} Day Master rising through ${risingSign} — a soul of rare complexity bridging ancient wisdom and modern expression`;

  // Timing Intelligence
  const dyTheme = bazi.currentDaYun?.theme ?? 'a period of profound recalibration';
  const satTheme = western.saturn.sign;
  const jupReturnYear = western.jupiter.returnYear;
  const timingIntelligence = `Your Da Yun (大運) is now in a decade of ${bazi.currentDaYun?.element ?? 'Metal'} energy — ${dyTheme}. Saturn currently transits ${satTheme}, demanding ${satTheme === western.saturn.sign ? 'karmic completion of authority themes' : 'structural rebuilding in its realm'}. Your next Jupiter Return in ${jupReturnYear} initiates a 12-year expansion cycle — position now to harvest then.`;

  // Wealth Gate
  const wealthGate = WEALTH_ELEMENT_GATES[dayElement]
    + ` The 2nd house energy through your ${risingSign} rising amplifies this through ${risingSign === 'Taurus' || risingSign === 'Virgo' || risingSign === 'Capricorn' ? 'grounded material accumulation' : risingSign === 'Aries' || risingSign === 'Leo' || risingSign === 'Sagittarius' ? 'bold enterprise and leadership roles' : 'relational and communicative pathways'}.`;

  // Relationship Code
  const dayBranch = bazi.dayPillar.earthlyBranch;
  const branchCode = RELATIONSHIP_BRANCH_CODES[dayBranch] ?? 'a complex relational archetype requiring authentic partnership';
  const venusInfluence = western.moonSign;
  const relationshipCode = `Your Day Branch (日支) is ${dayBranch} — ${branchCode}. Your Moon in ${venusInfluence} adds ${venusInfluence === 'Scorpio' || venusInfluence === 'Pisces' || venusInfluence === 'Cancer' ? 'deep emotional sensitivity and psychic attunement to your beloved' : venusInfluence === 'Aries' || venusInfluence === 'Leo' || venusInfluence === 'Sagittarius' ? 'passionate fire and need for genuine adventurous connection' : 'a searching quality — you love through acts of service and intellectual companionship'}.`;

  // Mission Blueprint
  const yearStem = bazi.yearPillar.heavenlyStem;
  const nodeTheme = NORTH_NODE_MISSIONS[western.northNode.sign];
  const missionBlueprint = `Your Year Pillar (年柱) ${yearStem} ${bazi.yearPillar.earthlyBranch} carries ancestral ${bazi.yearPillar.element} energy — you arrived carrying ${bazi.yearPillar.polarity === 'Yang' ? 'a bold, pioneering mission your family could not complete' : 'a refined, subtle wisdom your lineage quietly gathered across generations'}. Your North Node in ${western.northNode.sign} confirms: your soul came to ${nodeTheme}.`;

  // Critical Window
  const windowStart = addDays(now, 7);
  const windowEnd = addDays(now, 97);
  const currentLiuNian = bazi.liuNian;
  const criticalWindow = `The ${windowStart} to ${windowEnd} window is cosmically charged. The ${currentLiuNian.stem}${currentLiuNian.branch} year (流年) activates ${currentLiuNian.element} energy in your chart while ${western.currentTransits[0]?.planet ?? 'Saturn'} forms a pivotal configuration. This 90-day window ${bazi.favorableElements[0] ? `favors actions aligned with ${bazi.favorableElements[0]}` : 'demands decisive movement'} — those who act within it will look back and recognize it as the moment everything changed.`;

  // Primary Blockage
  const unfavorable = bazi.unfavorableElements[0]?.split(' ')[0] ?? 'overextension';
  const primaryBlockage = `Your primary blockage pattern is ${unfavorable} energy overwhelming your Day Master — manifesting as ${dayElement === 'Wood' ? 'perfectionism that prevents completion and a tendency to overcommit to growth at the expense of roots' : dayElement === 'Fire' ? 'burnout cycles where intensity consumes the very fuel needed for sustained brilliance' : dayElement === 'Earth' ? 'inertia and over-caution that stalls your natural abundance-building capacity' : dayElement === 'Metal' ? 'rigidity and over-control that cuts off the organic growth your life requires' : 'fear and over-flexibility that disperses your power before it can crystallize'}. Until this pattern is recognized and transmuted, it will recycle every ${bazi.currentDaYun ? '10 years' : 'major life cycle'}.`;

  // Power Elements
  const favorableEl: Element = (bazi.favorableElements[0]?.split(' ')[0] as Element) ?? dayElement;
  const powerElements = {
    colors: elementColors(favorableEl),
    numbers: elementNumbers(favorableEl),
    directions: elementDirections(favorableEl),
    crystals: elementCrystals(favorableEl),
  };

  return {
    soulArchitecture,
    timingIntelligence,
    wealthGate,
    relationshipCode,
    missionBlueprint,
    criticalWindow,
    primaryBlockage,
    powerElements,
  };
}
