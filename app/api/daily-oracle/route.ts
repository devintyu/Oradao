import { NextResponse } from 'next/server';

// Heavenly Stems cycle
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const STEMS_EN = ['Jiǎ', 'Yǐ', 'Bǐng', 'Dīng', 'Wù', 'Jǐ', 'Gēng', 'Xīn', 'Rén', 'Guǐ'];
const STEM_ELEMENTS = ['Yang Wood', 'Yin Wood', 'Yang Fire', 'Yin Fire', 'Yang Earth', 'Yin Earth', 'Yang Metal', 'Yin Metal', 'Yang Water', 'Yin Water'];

// Earthly Branches cycle
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const BRANCHES_EN = ['Zi', 'Chǒu', 'Yín', 'Mǎo', 'Chén', 'Sì', 'Wǔ', 'Wèi', 'Shēn', 'Yǒu', 'Xū', 'Hài'];
const BRANCH_ANIMALS = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
const BRANCH_ELEMENTS = ['Water', 'Earth', 'Wood', 'Wood', 'Earth', 'Fire', 'Fire', 'Earth', 'Metal', 'Metal', 'Earth', 'Water'];

// Guidance by stem element
const GUIDANCE_BY_ELEMENT: Record<string, { energy: string; favorable: string[]; avoid: string[]; shadowAlert: string; manifestWindow: string; energyCenter: string }> = {
  'Yang Wood': { energy: 'Initiation and forward momentum — the energy of the new sprout breaking through earth.', favorable: ['Starting new projects', 'Making bold decisions', 'Physical activity', 'Creative expression'], avoid: ['Prolonged deliberation', 'Settling for less', 'Stagnation'], shadowAlert: 'Watch for the Stagnation Shadow — rage or frustration when growth feels blocked. Channel it into action.', manifestWindow: 'Growth intentions amplified. Launch, pitch, or plant seeds today.', energyCenter: 'Heart chakra (Anahata) activated — expansion and compassion energy flowing.' },
  'Yin Wood': { energy: 'Gentle persistence and adaptability — the vine finding its way around obstacles.', favorable: ['Relationship cultivation', 'Artistic work', 'Flexible negotiation', 'Healing practices'], avoid: ['Confrontation', 'Rigid demands', 'Forcing outcomes'], shadowAlert: 'Watch for passive stagnation disguised as patience. Are you waiting, or avoiding?', manifestWindow: 'Relationship intentions supported. Reach out, reconnect, cultivate.', energyCenter: 'Heart chakra (Anahata) gently opening — soft growth, not forced expansion.' },
  'Yang Fire': { energy: 'Radiance and leadership — the blazing sun illuminating what was hidden.', favorable: ['Public speaking', 'Presentations', 'Social connection', 'Visibility'], avoid: ['Isolation', 'Excessive caution', 'Secrecy'], shadowAlert: 'Watch for the Inflation Shadow — ego-driven visibility without substance. Lead with warmth, not heat.', manifestWindow: 'Visibility intentions at peak. Go public, share, present, perform.', energyCenter: 'Solar Plexus (Manipura) blazing — confidence and identity power available.' },
  'Yin Fire': { energy: 'Illumination and warmth — the candle flame that reveals subtle truths.', favorable: ['Intuitive work', 'Nurturing others', 'Creative insight', 'Quiet celebration'], avoid: ['Overextension', 'Burning at both ends', 'Ignoring inner signals'], shadowAlert: 'Watch for burnout patterns — giving light to others while your own flame dims.', manifestWindow: 'Intuition-guided intentions work best. Follow gut feelings today.', energyCenter: 'Solar Plexus (Manipura) in warm glow — inner confidence, not outward blaze.' },
  'Yang Earth': { energy: 'Stability and foundation-building — the mountain offering reliable ground.', favorable: ['Contracts and commitments', 'Real estate', 'Long-term planning', 'Teaching'], avoid: ['Impulsive changes', 'Financial speculation', 'Cutting corners'], shadowAlert: 'Watch for the Codependency Shadow — over-nurturing others to avoid your own growth.', manifestWindow: 'Stability intentions supported. Commit, sign, build permanent structures.', energyCenter: 'Root chakra (Muladhara) strengthened — grounding and material security enhanced.' },
  'Yin Earth': { energy: 'Nourishment and careful cultivation — the fertile field ready for seeds.', favorable: ['Service to others', 'Detailed work', 'Home and family', 'Community building'], avoid: ['Selfishness', 'Rushing processes', 'Neglecting foundations'], shadowAlert: 'Watch for worry spiraling — overthinking disguised as careful planning.', manifestWindow: 'Nurturing intentions supported. Feed what you want to grow.', energyCenter: 'Root chakra (Muladhara) in receptive mode — receive support, don\'t just give.' },
  'Yang Metal': { energy: 'Precision and decisive action — the sword cutting through confusion.', favorable: ['Important decisions', 'Negotiations', 'Justice matters', 'Discipline'], avoid: ['Harshness without compassion', 'Rigid thinking', 'Unnecessary conflict'], shadowAlert: 'Watch for the Rigidity Shadow — perfectionism that paralyzes rather than refines.', manifestWindow: 'Clarity intentions peak. Decide, cut away excess, define precisely what you want.', energyCenter: 'Throat chakra (Vishuddha) sharpened — speak truth, set boundaries, express clearly.' },
  'Yin Metal': { energy: 'Refinement and clarity — the jewel revealing its brilliance through polish.', favorable: ['Aesthetic work', 'Communication', 'Financial refinement', 'Strategic planning'], avoid: ['Procrastination', 'Over-criticism', 'Perfectionism that blocks action'], shadowAlert: 'Watch for harsh self-judgment. Polish requires gentleness, not force.', manifestWindow: 'Refinement intentions work. Improve what exists rather than starting new.', energyCenter: 'Throat chakra (Vishuddha) in refinement mode — edit, polish, clarify your message.' },
  'Yang Water': { energy: 'Wisdom and deep flow — the ocean holding all possibilities within stillness.', favorable: ['Research and study', 'Travel', 'Spiritual practice', 'Business strategy'], avoid: ['Shallow thinking', 'Surface-level commitments', 'Fear of depth'], shadowAlert: 'Watch for the Dissolution Shadow — escapism, avoidance, or numbing through distraction.', manifestWindow: 'Visualization and WISH phase ideal. Go deep. Define what you truly want.', energyCenter: 'Sacral chakra (Svadhisthana) + Third Eye (Ajna) — creativity and intuition flow together.' },
  'Yin Water': { energy: 'Intuition and mystery — the still pool reflecting the truth beneath appearances.', favorable: ['Meditation', 'Healing work', 'Sensitive conversations', 'Artistic inspiration'], avoid: ['Over-analysis', 'Mistrust without cause', 'Emotional avoidance'], shadowAlert: 'Watch for emotional flooding or dissociation. Stay present without drowning.', manifestWindow: 'Inner work intentions supported. Journal, meditate, vision-quest.', energyCenter: 'Third Eye (Ajna) illuminated — trust what you sense beneath the surface.' },
};

function getGanzhiForDate(date: Date): { stemIdx: number; branchIdx: number } {
  // Reference point: Jan 1, 2024 = 甲辰 (Jiazi year, but day pillar needs epoch offset)
  // Day 0 of the 60-cycle: Use the astronomical epoch
  // Jan 1, 2000 CE was a Gengchen day (庚辰) — stem index 6 (庚), branch index 4 (辰)
  const epoch = new Date(2000, 0, 1);
  const epochStemIdx = 6; // 庚
  const epochBranchIdx = 4; // 辰

  const msPerDay = 86400000;
  const daysSinceEpoch = Math.floor((date.getTime() - epoch.getTime()) / msPerDay);

  const stemIdx = ((epochStemIdx + daysSinceEpoch) % 10 + 10) % 10;
  const branchIdx = ((epochBranchIdx + daysSinceEpoch) % 12 + 12) % 12;

  return { stemIdx, branchIdx };
}

export async function GET() {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];

  const { stemIdx, branchIdx } = getGanzhiForDate(today);

  const stem = STEMS[stemIdx];
  const stemEn = STEMS_EN[stemIdx];
  const stemElement = STEM_ELEMENTS[stemIdx];
  const branch = BRANCHES[branchIdx];
  const branchEn = BRANCHES_EN[branchIdx];
  const branchAnimal = BRANCH_ANIMALS[branchIdx];
  const branchElement = BRANCH_ELEMENTS[branchIdx];

  const ganzhi = `${stem}${branch}`;
  const elementKey = stemElement as keyof typeof GUIDANCE_BY_ELEMENT;
  const guidance = GUIDANCE_BY_ELEMENT[elementKey] ?? GUIDANCE_BY_ELEMENT['Yang Wood'];

  return NextResponse.json(
    {
      date: dateStr,
      ganzhi,
      ganzhiPinyin: `${stemEn} ${branchEn}`,
      heavenlyStem: { character: stem, pinyin: stemEn, element: stemElement },
      earthlyBranch: { character: branch, pinyin: branchEn, animal: branchAnimal, element: branchElement },
      element: stemElement,
      energy: guidance.energy,
      guidance: `Today carries ${ganzhi} (${stemEn} ${branchEn}) energy — ${stemElement} stem meeting ${branchElement} branch. ${guidance.energy}`,
      favorable: guidance.favorable,
      avoid: guidance.avoid,
      shadowAlert: guidance.shadowAlert,
      manifestWindow: guidance.manifestWindow,
      energyCenter: guidance.energyCenter,
      dailyAction: `${guidance.favorable[0]} — aligned with today's ${stemElement} energy.`,
      readingUrl: 'https://oradao.com/reading/free',
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}
