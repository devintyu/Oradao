import type { LessonContent } from '../types';

export const BA_ZI_LESSONS: LessonContent[] = [
  {
    slug: 'what-is-ba-zi',
    pathSlug: 'ba-zi-four-pillars',
    title: 'What Is Ba Zi? The Complete Beginner Guide',
    accessTier: 'free',
    orderIndex: 1,
    estimatedMinutes: 8,
    summary: 'Understand the foundational structure of Ba Zi — the Eight Characters, the four pillars, the Ganzhi cycle, and why birth hour determines everything.',
    keyTakeaways: [
      'Ba Zi uses your exact birth year, month, day AND hour to generate 8 characters across 4 pillars',
      'Each character consists of a Heavenly Stem (天干) and Earthly Branch (地支)',
      'Your Day Master — the Heavenly Stem of your Day Pillar — is the most important character in your entire chart',
      'The system runs on a 60-year Ganzhi cycle combining 10 Stems with 12 Branches',
      'The birth hour changes every 2 hours — precision matters enormously',
    ],
    quiz: [
      { q: 'How many characters make up a complete Ba Zi chart?', options: ['4', '6', '8', '12'], answer: 2 },
      { q: 'Which pillar contains your Day Master?', options: ['Year Pillar', 'Month Pillar', 'Day Pillar', 'Hour Pillar'], answer: 2 },
      { q: 'How often does the Hour Pillar change?', options: ['Every hour', 'Every 2 hours', 'Every 4 hours', 'Every 6 hours'], answer: 1 },
    ],
    content: `# What Is Ba Zi? The Complete Beginner Guide

## The Eight Characters That Map Your Life

Ba Zi (八字) literally means "Eight Characters." It is China's most precise destiny mapping system, developed during the Tang Dynasty (618–907 AD) and refined over 1,400 years of imperial use.

The eight characters come from four "pillars" — your Year, Month, Day, and Hour of birth. Each pillar contains two characters: one Heavenly Stem (天干, tiān gān) and one Earthly Branch (地支, dì zhī).

**Year Pillar (年柱, Nián Zhù)**
Your generational energy and ancestral inheritance. How the world perceives you publicly. Your relationship with authority figures, grandparents, and society at large. People born in the same year share the same Year Pillar — this is why Chinese zodiac signs (which are based on birth year) describe generational character rather than individual personality.

**Month Pillar (月柱, Yuè Zhù)**
Your career path, life purpose, and the environment that shaped your formative years. Often called the "Parents Palace" — it shows the conditions of your early life and the path your destiny was most shaped to follow. The Month Pillar is the strongest indicator of professional calling and the area where your elemental nature expresses most publicly.

**Day Pillar (日柱, Rì Zhù)**
The most important pillar. The Heavenly Stem of your Day Pillar is your **Day Master** (日主, Rì Zhǔ) — your core elemental identity, the soul of your entire chart. Everything else in Ba Zi is interpreted in relation to your Day Master. The Day Branch is your "Spouse Palace" — it shows your relationship patterns and what you seek in partnership.

**Hour Pillar (時柱, Shí Zhù)**
Your hidden self, inner world, deepest motivations, and the legacy you leave. Also governs children and the second half of life (after age ~50). The Hour Pillar is the most personal and least visible — it represents what lies beneath the surface of your public persona.

## The 60-Year Ganzhi Cycle

Ba Zi is built on the **Ganzhi system** (干支, Gān Zhī) — a 60-year cycle created by pairing:

**10 Heavenly Stems (天干, Tiān Gān):**

| Stem | Pinyin | Element | Polarity |
|------|--------|---------|----------|
| 甲 | Jiǎ | Wood | Yang (+) |
| 乙 | Yǐ | Wood | Yin (–) |
| 丙 | Bǐng | Fire | Yang (+) |
| 丁 | Dīng | Fire | Yin (–) |
| 戊 | Wù | Earth | Yang (+) |
| 己 | Jǐ | Earth | Yin (–) |
| 庚 | Gēng | Metal | Yang (+) |
| 辛 | Xīn | Metal | Yin (–) |
| 壬 | Rén | Water | Yang (+) |
| 癸 | Guǐ | Water | Yin (–) |

**12 Earthly Branches (地支, Dì Zhī):**

| Branch | Pinyin | Animal | Primary Element |
|--------|--------|--------|-----------------|
| 子 | Zǐ | Rat | Yang Water |
| 丑 | Chǒu | Ox | Yin Earth |
| 寅 | Yín | Tiger | Yang Wood |
| 卯 | Mǎo | Rabbit | Yin Wood |
| 辰 | Chén | Dragon | Yang Earth |
| 巳 | Sì | Snake | Yang Fire |
| 午 | Wǔ | Horse | Yang Fire |
| 未 | Wèi | Goat | Yin Earth |
| 申 | Shēn | Monkey | Yang Metal |
| 酉 | Yǒu | Rooster | Yin Metal |
| 戌 | Xū | Dog | Yang Earth |
| 亥 | Hài | Pig | Yang Water |

Combined in sequence, these produce 60 unique pairs — the 60-year Jiazi cycle (甲子周期). After 60 years, the cycle repeats exactly. This is why reaching your 60th birthday is called the completion of a full cycle in Chinese culture — you have experienced every possible Ganzhi combination.

## Why Your Birth Hour Changes Everything

Unlike Western sun sign astrology, which only needs your birth date, Ba Zi requires your **exact birth hour**. Here's why:

The Hour Pillar changes every two hours. Someone born at 1:00 AM has a completely different chart from someone born at 3:00 AM on the same day. The Hour Stem and Branch affect your inner self, relationship depth, and life's second half profoundly.

**The 12 Two-Hour Periods (時辰):**

| Branch | Time Period | Animal |
|--------|-----------|--------|
| 子時 | 23:00–01:00 | Rat |
| 丑時 | 01:00–03:00 | Ox |
| 寅時 | 03:00–05:00 | Tiger |
| 卯時 | 05:00–07:00 | Rabbit |
| 辰時 | 07:00–09:00 | Dragon |
| 巳時 | 09:00–11:00 | Snake |
| 午時 | 11:00–13:00 | Horse |
| 未時 | 13:00–15:00 | Goat |
| 申時 | 15:00–17:00 | Monkey |
| 酉時 | 17:00–19:00 | Rooster |
| 戌時 | 19:00–21:00 | Dog |
| 亥時 | 21:00–23:00 | Pig |

## Reading a Ba Zi Chart: What You're Looking At

A complete Ba Zi chart looks like this (using an example):

|  | Year | Month | Day | Hour |
|--|------|-------|-----|------|
| Stem | 甲 | 丙 | 壬 | 庚 |
| Branch | 子 | 寅 | 午 | 申 |

The Day Stem 壬 (Yang Water) is the Day Master — this person's core elemental identity. Every other character is interpreted in relation to what it means for Yang Water.

This is the first lesson in reading your destiny: identify your Day Master and understand its fundamental nature. Everything else builds from there.`,
  },

  {
    slug: 'day-master-elements',
    pathSlug: 'ba-zi-four-pillars',
    title: 'The Day Master: Your Elemental Soul',
    accessTier: 'free',
    orderIndex: 2,
    estimatedMinutes: 10,
    summary: 'Deep dive into all 10 Day Masters — their elemental nature, personality, strengths, challenges, and how to find yours.',
    keyTakeaways: [
      'The Day Master is the Heavenly Stem of your Day Pillar — NOT your Chinese zodiac animal',
      'There are 10 possible Day Masters, one for each Heavenly Stem',
      'Yang and Yin polarities of the same element express very differently',
      'Your Day Master determines your favorable and unfavorable elements',
      'Day Master is different from your Sun sign — it describes your core self, not your ego expression',
    ],
    quiz: [
      { q: 'A person who is radiant, generous, and tends to exhaust themselves giving to others is likely which Day Master?', options: ['甲木 Yang Wood', '丙火 Yang Fire', '庚金 Yang Metal', '壬水 Yang Water'], answer: 1 },
      { q: 'Which Day Master is described as "the ocean" — intelligent, strategic, and always seeking new paths?', options: ['癸水 Yin Water', '壬水 Yang Water', '丙火 Yang Fire', '戊土 Yang Earth'], answer: 1 },
      { q: 'The "flexible vine" that finds its way around obstacles rather than through them describes which Day Master?', options: ['甲木 Yang Wood', '乙木 Yin Wood', '己土 Yin Earth', '辛金 Yin Metal'], answer: 1 },
    ],
    content: `# The Day Master: Your Elemental Soul

## What Is the Day Master?

The Day Master (日主, rì zhǔ) is the Heavenly Stem of your Day Pillar. It is the single most important character in your entire Ba Zi chart — the lens through which everything else is interpreted.

Think of it this way: your Day Master is your **elemental DNA**. Everything in your chart — your wealth, career, relationships, health — is understood in relation to what those elements mean *for your specific Day Master*. The same element that signals wealth for one Day Master signals relationship challenges for another.

There are 10 possible Day Masters, each carrying a specific element and polarity. Here is the complete guide to all 10:

---

## 甲木 (Jiǎ Mù) — Yang Wood

**Symbol:** The towering oak tree, or a tall straight tree reaching for the sky

**Nature:** Upright, ambitious, principled, visionary. 甲木 people are natural leaders who grow steadily upward without compromise. They value integrity above all else and cannot easily bend their principles — to their credit and sometimes to their cost.

**Strengths:** Long-term vision, inspiring others, natural authority, principled leadership, persistence over decades
**Challenges:** Rigid when flexibility is needed. Struggles with sudden pivots. Can be stubborn to the point of self-damage.
**In relationships:** Loyal and protective, but can be controlling or emotionally detached
**Favorable elements:** Water (produces Wood, supports growth), Metal in controlled amounts (shapes Wood, creates discipline), Fire (Wood's output — means expression and achievement)
**Unfavorable elements:** Excessive Metal (cuts Wood), excessive Earth (weakens roots)
**Famous 甲木 themes:** Emperors, generals, founding figures — those who build lasting legacies through principled persistence

---

## 乙木 (Yǐ Mù) — Yin Wood

**Symbol:** The flexible vine, bamboo, or flowering plant

**Nature:** Adaptable, charming, persistent in a subtle way. 乙木 finds paths around obstacles rather than through them. They use social intelligence and relationships as their primary tool.

**Strengths:** Social intelligence, networking, emotional sensitivity, surviving adversity, creating beauty
**Challenges:** Indecisive, can be overly dependent on others for support, sometimes manipulative in subtle ways
**In relationships:** Warm, romantic, attentive — but can be clingy or emotionally demanding
**Favorable elements:** Water (nourishment), Metal (provides structure they need), Earth (stable ground)
**Famous 乙木 themes:** Artists, diplomats, those who succeed through soft power and relationships

---

## 丙火 (Bǐng Huǒ) — Yang Fire

**Symbol:** The blazing sun, a bonfire, radiant solar energy

**Nature:** Radiant, generous, naturally charismatic. 丙火 lights up every room they enter. They give warmth and illumination without asking for anything in return — which is both their gift and their vulnerability.

**Strengths:** Leadership, inspiration, bringing people together, optimism, charisma
**Challenges:** Burns too bright — exhausting themselves in service to others. Financial discipline is often weak.
**In relationships:** Passionate and giving, but needs an audience. Can feel unseen if not appreciated.
**Favorable elements:** Wood (feeds the fire), Earth (fire's output, channels energy productively)
**Unfavorable elements:** Excessive Water (extinguishes), excessive Metal (exhausts fire)
**Famous 丙火 themes:** Public leaders, entertainers, philanthropists — those who illuminate others

---

## 丁火 (Dīng Huǒ) — Yin Fire

**Symbol:** The candle flame, a lamp, focused illumination

**Nature:** Focused, intelligent, deeply insightful. Where 丙火 illuminates everything broadly, 丁火 illuminates specific things with extraordinary depth. 丁火 has inner light that persists even in darkness.

**Strengths:** Precision, depth of thought, emotional intelligence, intuition, artistic brilliance
**Challenges:** Easily extinguished by harsh conditions. Can be moody, secretive, emotionally complex.
**In relationships:** Deeply loyal once trust is earned, but slow to open. Highly sensitive to environment.
**Favorable elements:** Wood (sustains flame), Earth (directs energy)
**Unfavorable elements:** Excessive Water (extinguishes), Wind/Wood in excess can make the flame erratic
**Famous 丁火 themes:** Artists, writers, spiritual teachers — those who illuminate through depth rather than breadth

---

## 戊土 (Wù Tǔ) — Yang Earth

**Symbol:** A mountain, a vast plain, immovable bedrock

**Nature:** Stable, reliable, trustworthy. 戊土 is the foundation others build upon. They are immovable in their values — which makes them both profoundly reliable and sometimes impossibly stubborn.

**Strengths:** Endurance, reliability, natural authority, long-term thinking, ability to provide stable environments
**Challenges:** Resistance to change, stubbornness even when clearly wrong, can be overly conservative
**In relationships:** Steadfast and devoted — the most reliable partner, but can feel heavy or inflexible
**Favorable elements:** Fire (produces Earth, brings warmth), Wood (breaks up the mountain, forces needed change)
**Unfavorable elements:** Excessive Water (turns mountain to mud), excessive Wood can destabilize
**Famous 戊土 themes:** Founders of institutions, builders of lasting structures, protectors

---

## 己土 (Jǐ Tǔ) — Yin Earth

**Symbol:** The fertile farmland, garden soil, productive earth

**Nature:** Nurturing, detail-oriented, practical. 己土 makes things grow through careful tending. Unlike the immovable mountain (戊土), Yin Earth is the living, breathing soil that nourishes.

**Strengths:** Attention to detail, nurturing relationships, practical wisdom, ability to make things grow
**Challenges:** Overthinking, worry, can get lost in detail and miss the big picture, anxiety
**In relationships:** Deeply caring and attentive, sometimes smothering. Needs appreciation for their service.
**Favorable elements:** Fire (activates the soil), Wood (things growing in the soil — signs of productivity)
**Unfavorable elements:** Excessive Water (floods the soil), excessive Earth (becomes barren)
**Famous 己土 themes:** Healthcare providers, teachers, those who work behind the scenes to make others flourish

---

## 庚金 (Gēng Jīn) — Yang Metal

**Symbol:** A sword, axe, or raw forge metal — cutting and decisive

**Nature:** Decisive, principled, direct. 庚金 cuts through confusion and speaks the truth even when uncomfortable. They make the hard decisions others avoid.

**Strengths:** Courage, decisiveness, ability to see through pretense, leadership under pressure
**Challenges:** Can be harsh, blunt, and insensitive to others' feelings. May create enemies unnecessarily.
**In relationships:** Fiercely loyal and protective, but can feel cold or demanding. Needs a partner who isn't easily wounded.
**Favorable elements:** Earth (produces Metal, provides foundation), Fire (tempers the metal, shapes it)
**Unfavorable elements:** Excessive Fire can melt, excessive Wood weakens Metal's edge
**Famous 庚金 themes:** Military leaders, surgeons, judges — those who must make sharp, clean decisions

---

## 辛金 (Xīn Jīn) — Yin Metal

**Symbol:** A polished gemstone, fine jewelry, precious metal

**Nature:** Refined, aesthetic, deeply sensitive to quality. 辛金 has exquisite taste and feels imperfections acutely — including their own. They pursue refinement relentlessly.

**Strengths:** Aesthetic intelligence, precision, an eye for quality that borders on genius
**Challenges:** Overly sensitive to criticism, perfectionism that can paralyze, emotional vulnerability
**In relationships:** Selective, refined in affection, deeply wounded by rough handling
**Favorable elements:** Water (brings out the luster of metal), Earth (provides the mine from which gems emerge)
**Famous 辛金 themes:** Artists, designers, curators — those who refine the world into beauty

---

## 壬水 (Rén Shuǐ) — Yang Water

**Symbol:** The ocean, a great river, vast moving water

**Nature:** Intelligent, resourceful, always moving. 壬水 sees patterns others miss and finds paths others don't consider. The most intellectually versatile of all Day Masters.

**Strengths:** Strategic thinking, adaptability, intelligence, charisma, ability to navigate complex situations
**Challenges:** Can be scattered, commitment-averse, sometimes uses intelligence manipulatively
**In relationships:** Deeply attractive to others, but can be elusive and reluctant to commit fully
**Favorable elements:** Metal (produces Water, supports intelligence), Wood (absorbs Water, gives direction)
**Unfavorable elements:** Excessive Earth (dams the water), excessive Water (floods, loses direction)
**Famous 壬水 themes:** Strategists, philosophers, polymaths — those who see the whole ocean at once

---

## 癸水 (Guǐ Shuǐ) — Yin Water

**Symbol:** Rain, morning dew, an underground stream, mist

**Nature:** Intuitive, mysterious, deeply perceptive. 癸水 senses what others cannot see and knows things they cannot explain — a form of intelligence that operates below the surface of rational thought.

**Strengths:** Intuition, empathy, spiritual sensitivity, quiet wisdom, ability to work behind the scenes
**Challenges:** Secretive, can be withdrawn and isolated, difficulty with direct confrontation
**In relationships:** Deeply empathic and perceptive, but can be emotionally overwhelming or withholding
**Favorable elements:** Metal (produces Water), Wood (channels the rain into productive growth)
**Famous 癸水 themes:** Healers, mystics, researchers, therapists — those who work with what is hidden

---

## Finding Your Day Master

Your Day Master is calculated from your exact birth date using the Ganzhi solar calendar. It is **NOT** your Chinese zodiac animal (which is your Year Branch — very different). Two people born in the same year may have completely different Day Masters.

**Your OraDao free reading calculates your complete chart →**`,
  },

  {
    slug: 'reading-four-pillars',
    pathSlug: 'ba-zi-four-pillars',
    title: 'Your Four Pillars: Reading the Full Chart',
    accessTier: 'free',
    orderIndex: 3,
    estimatedMinutes: 12,
    summary: 'Learn the 10 Gods system — how every element in your chart relates to your Day Master — and understand chart strength.',
    keyTakeaways: [
      'The 10 Gods describe exactly how each element in your chart affects your Day Master',
      'Wealth Stars are the elements your Day Master controls — Direct Wealth (正財) and Indirect Wealth (偏財)',
      'Officer Stars are elements that control your Day Master — showing career and authority',
      'A strong Day Master benefits from Wealth and Officer; a weak Day Master needs Resource and Friend',
      'Chart balance matters more than any single strong star',
    ],
    quiz: [
      { q: 'In Ba Zi, what are Wealth Stars?', options: ['Elements your Day Master produces', 'Elements that produce your Day Master', 'Elements your Day Master controls', 'Elements that control your Day Master'], answer: 2 },
      { q: 'The "Hurting Officer" (傷官) represents which relationship?', options: ['Element DM produces, same polarity', 'Element DM produces, different polarity', 'Element that controls DM', 'Same element as DM'], answer: 1 },
      { q: 'A weak Day Master benefits most from which stars?', options: ['Wealth and Officer stars', 'Resource and Friend stars', 'Output stars only', 'All stars equally'], answer: 1 },
    ],
    content: `# Your Four Pillars: Reading the Full Chart

## The 10 Gods: The Heart of Ba Zi Analysis

The **10 Gods (十神, Shí Shén)** system is the analytical engine of Ba Zi. It describes exactly how every other element in your chart relates to your Day Master — and therefore what role it plays in your life.

Every stem or branch element has one of 10 possible relationships with your Day Master, determined by two factors:
1. Whether the element generates, controls, is generated by, or is controlled by your Day Master (or is the same)
2. Whether the polarity is the same or different

### The 10 Gods at a Glance

**Elements Identical to Day Master:**
- **比肩 (Bǐ Jiān) — Parallel/Friend Star:** Same element, same polarity. Represents: peers, siblings, competitors, people who share your nature. Positive: networking, teamwork, peer support. Negative: competition for resources, sharing wealth.
- **劫財 (Jié Cái) — Rob Wealth:** Same element, different polarity. Represents: close associates who drain resources, "frenemies." Positive: quick action, charitable impulse. Negative: financial loss through trusted people.

**Elements Your Day Master Produces (Output Stars):**
- **食神 (Shí Shén) — Eating God:** Element DM produces, same polarity. Represents: natural talent, self-expression, enjoyment, food and abundance. For women: children (most positive representation). Positive: creativity, ease, joy in expression. Negative: laziness, overindulgence.
- **傷官 (Shāng Guān) — Hurting Officer:** Element DM produces, different polarity. Represents: unconventional talent, challenging authority, intellectual brilliance that disrupts the status quo. Positive: innovation, artistic genius, strategic intelligence. Negative: conflict with authority, arrogance, relationship difficulties.

**Elements Your Day Master Controls (Wealth Stars):**
- **偏財 (Piān Cái) — Indirect/Eccentric Wealth:** Element DM controls, same polarity. Represents: irregular income, investments, business ventures, father (for men). Positive: entrepreneurial income, windfalls, financial flexibility. Negative: gambling losses, tax issues, volatile finances.
- **正財 (Zhèng Cái) — Direct/Proper Wealth:** Element DM controls, different polarity. Represents: salary, stable income, consistent accumulation, wife (traditionally for men). Positive: reliable earnings, financial responsibility, steady growth. Negative: miserliness, anxiety about money.

**Elements That Control Your Day Master (Officer Stars):**
- **七殺 (Qī Shā) — Seven Killings:** Element that controls DM, same polarity. Represents: challenges that forge strength, competition, surgery, authority that is aggressive. Positive: achievement through adversity, military/medical/legal careers, breaking through obstacles. Negative: accidents, aggression, legal trouble.
- **正官 (Zhèng Guān) — Direct Officer:** Element that controls DM, different polarity. Represents: career, stable authority, husband (traditionally for women), government position. Positive: status, discipline, moral authority, career advancement. Negative: excessive compliance, difficulty with entrepreneurial thinking.

**Elements That Produce Your Day Master (Resource Stars):**
- **偏印 (Piān Yìn) — Indirect Resource/Seal:** Element that produces DM, same polarity. Represents: unconventional learning, intuition, stepmother, esoteric knowledge. Positive: spiritual intelligence, quick learning, recovery from illness. Negative: when it meets Eating God — blocks natural talent.
- **正印 (Zhèng Yìn) — Direct Resource/Seal:** Element that produces DM, different polarity. Represents: mother, traditional education, official documents, protection and support. Positive: wisdom, academic achievement, institutional backing. Negative: over-dependence, procrastination.

## Example: Reading a 壬水 (Yang Water) Day Master

Let's say your chart contains the stem 甲 (Yang Wood).

For a 壬水 Day Master:
- Water produces Wood → 甲 Wood is your OUTPUT
- 甲 and 壬 are both Yang polarity → Same polarity
- Therefore: 甲木 is your **Eating God (食神)**

This tells you: natural talent, ease of expression, enjoyment, and children (if female) are prominent themes in your chart wherever 甲木 appears.

## Strong vs Weak Day Master

This is the most important preliminary assessment in Ba Zi:

**A STRONG Day Master** has:
- Many Friend/Rob Wealth stars in the chart (same element)
- Strong Resource stars supporting it
- Born in its favorable season (e.g., Water Day Master born in Winter)
- Root in the branches (Day Branch or other branches support the Day Master)

A Strong Day Master can handle and benefit from:
- Wealth stars (it's strong enough to manage wealth)
- Officer/Seven Killings stars (it can handle pressure and authority)
- Output stars (it has surplus energy to express)

**A WEAK Day Master** has:
- Few supporting elements
- Excessive controlling or draining elements
- Born in its unfavorable season
- Little root in the branches

A Weak Day Master needs:
- Resource stars (for support and nourishment)
- Friend stars (for peer support)
- Fewer Wealth and Officer stars (which drain an already weak master)

## Reading a Sample Chart Step by Step

**Sample: Yang Water (壬) Day Master**

Chart elements present: Year Branch 子(Water), Month Stem 甲(Wood), Month Branch 寅(Wood), Hour Stem 庚(Metal), Hour Branch 申(Metal)

Step 1: Identify Day Master — 壬水 (Yang Water)
Step 2: Assess support — 子水 (more Water) = Friend Star (比肩). 庚金 produces Water = Indirect Resource (偏印). 申金 produces Water = Indirect Resource in Branch.
Step 3: Assess drains — 甲木 and 寅木 are Water's output = Eating God (食神) × 2.
Step 4: Determine strength — Two Resource stars providing support, no controlling elements (no Earth). Moderate-to-strong chart.
Step 5: Identify key stars — Strong Eating God suggests: natural creative or intellectual talent, ease of expression, potential for children (for women), risk of over-relying on talent without discipline.

The complete picture: A Water Day Master with natural intellectual talent (Wood output), strong intuitive backing (Metal resources), and social/peer energy. The ideal path: fields requiring intelligence and communication, with discipline to channel the natural talent (Earth element would help as the missing anchor).`,
  },

  {
    slug: 'ten-gods-relationship-map',
    pathSlug: 'ba-zi-four-pillars',
    title: 'The 10 Gods: Your Complete Relationship Map',
    accessTier: 'seeker',
    orderIndex: 4,
    estimatedMinutes: 14,
    summary: 'How the 10 Gods govern every relationship in your life — marriage, parents, children, authority figures, and competitors.',
    keyTakeaways: [
      'Each of the 10 Gods represents specific people and relationships in your life, not just abstract concepts',
      'For men: Direct Wealth (正財) traditionally represents the wife; for women, Direct Officer (正官) represents the husband',
      'The presence of Hurting Officer (傷官) near the Officer Star creates marriage and career tension',
      'Resource Stars represent parental figures — Direct Resource is the mother, Indirect Resource the stepmother or non-traditional support',
      'Multiple Rob Wealth stars often indicate competition for spouse or financial drain through relationships',
    ],
    quiz: [
      { q: 'In a man\'s chart, which star traditionally represents the wife?', options: ['正官 Direct Officer', '正財 Direct Wealth', '食神 Eating God', '正印 Direct Resource'], answer: 1 },
      { q: '傷官 (Hurting Officer) in the Month Pillar near 正官 (Direct Officer) typically indicates:', options: ['Career success', 'Tension with authority and relationship challenges', 'Financial windfall', 'Academic achievement'], answer: 1 },
      { q: 'Which star represents the mother in Ba Zi?', options: ['偏財 Indirect Wealth', '偏印 Indirect Resource', '正印 Direct Resource', '比肩 Friend Star'], answer: 2 },
    ],
    content: `# The 10 Gods: Your Complete Relationship Map

## People, Not Just Concepts

The 10 Gods are not abstract archetypes — they map directly onto the real people in your life. Understanding which stars represent which people lets you read relationship patterns, timing for marriage, parent-child dynamics, and how authority figures will treat you.

## The People Each God Represents

### Wealth Stars (財星) — Relationships Through Control

**正財 Direct Wealth:**
- For men: Wife, primary romantic partner, consistent caretaker
- For all: Employees, people you manage and care for, steady income sources
- In the Day Branch (Spouse Palace): Particularly significant for marriage

**偏財 Indirect Wealth:**
- For men: Father (traditionally — the patriarch who provides irregularly or unconventionally)
- For all: Business partners, people who bring windfalls, secondary romantic relationships

### Officer Stars (官星) — Authority Relationships

**正官 Direct Officer:**
- For women: Husband, committed partner, the person who provides structure
- For all: Bosses, government officials, those with legitimate authority over you
- Presence in the Month Pillar suggests a career involving institutional authority

**七殺 Seven Killings:**
- For women: Challenging relationship — a partner who is powerful but demanding; sometimes aggressive or controlling
- For all: Demanding authority figures, competitors who pressure you, surgeons/police/military superiors
- A strong 七殺 WITHOUT restraining element = potential for volatile relationships

### Resource Stars (印星) — Nurturing Relationships

**正印 Direct Resource:**
- Mother, maternal grandmother, nurturing authority figures
- Institutional support: scholarships, government backing, official recognition
- Teachers in traditional educational settings

**偏印 Indirect Resource:**
- Stepmother, adoptive mother, unconventional nurturers
- Mentors outside the mainstream: spiritual teachers, alternative healers
- The doctor who gives you medicine (recovers your energy)

### Output Stars (食傷星) — Expressions and Children

**食神 Eating God:**
- For women: Children (particularly daughters/the first child)
- For all: Natural talents, creative expressions, things you produce with joy
- Students, those you mentor with pleasure and ease

**傷官 Hurting Officer:**
- For women: Children (particularly challenging children, or when combined with Officer star creates tension)
- For all: Rebellious expressions, unconventional work, the intelligence that breaks rules

### Friend Stars (比劫星) — Peer Relationships

**比肩 Parallel/Friend:**
- Siblings of same gender, peers, colleagues
- Business partners who share your values
- Competition for resources or romantic interest

**劫財 Rob Wealth:**
- Close friends who are also rivals
- Siblings of opposite gender
- Those who "borrow" but don't return

## Critical Relationship Patterns

### The Classic Marriage Tension: 傷官見官

This is one of the most discussed patterns in Ba Zi:

When **傷官 (Hurting Officer)** appears strongly AND **正官 (Direct Officer)** also appears in the chart — especially when they interact — it creates 傷官見官 (Hurting Officer seeing Officer).

**The pattern means:** The person's natural expression (傷官) is in direct tension with authority and structure (正官). In career terms: brilliant but rebellious, likely to conflict with management. In marriage terms (for women): the husband (正官) and the person's natural self (傷官) clash — creating friction in committed relationships.

**This does NOT mean**: The person can't succeed or marry happily. It means: they need a partner who appreciates their unconventional nature, or they'll consistently feel constrained.

### Seven Killings Without Restraint: 七殺無制

When 七殺 (Seven Killings) appears powerfully without a Resource Star to moderate it or a Friend Star to share the burden, the challenges it brings can overwhelm the Day Master.

**In relationships:** An overwhelmingly strong 七殺 for a woman's chart (if it's the husband star) may indicate a domineering or volatile partner. The remedy: strengthen the Day Master or find the controlling element for 七殺.

### The Spouse Palace: Reading the Day Branch

The Day Branch (地支 of the Day Pillar) is called the Spouse Palace (妻宮/夫宮). Its element and the 10 God it represents for your Day Master reveals:

- The elemental nature of your ideal partner
- The 10 God tells you: what role your partner plays in your life (resource? Officer? Output?)
- Clashes to the Day Branch in running cycles signal relationship disruption

### When Officer Stars Are Absent: No Husband Star

Some women's charts have no Officer Star (neither 正官 nor 七殺). This doesn't mean "never marries" — it means: traditional indicators are absent, and relationship comes through unconventional means. Often: meeting through work, international connections, or later in life when a Da Yun cycle brings Officer energy.

## The 10 Gods in the Palaces

The position of each God in the four pillars adds crucial context:

**Year Pillar:** Patterns from grandparents, childhood environment, public reputation
**Month Pillar:** Career path, how others see your professional self, parents' influence
**Day Pillar:** Marriage and partnership, your core self's direct expression
**Hour Pillar:** Children, legacy, hidden motivations, late-life patterns`,
  },

  {
    slug: 'wealth-in-ba-zi',
    pathSlug: 'ba-zi-four-pillars',
    title: 'Wealth in Ba Zi: Finding Your Wealth Stars',
    accessTier: 'seeker',
    orderIndex: 5,
    estimatedMinutes: 12,
    summary: 'Identify your Wealth Stars, understand what activates and blocks wealth in your chart, and learn when your wealth cycles peak.',
    keyTakeaways: [
      'Wealth in Ba Zi = the elements your Day Master controls. A strong Day Master makes wealth manageable; a weak one is overwhelmed by it.',
      'Direct Wealth (正財) = salary, stable accumulation. Indirect Wealth (偏財) = investments, windfalls, business.',
      'The "Wealth Root" — Wealth element in an Earthly Branch — creates lasting financial foundation versus floating wealth',
      'Seven Killings without control often appears in wealthy people\'s charts — it forces the achievement that generates wealth',
      'The most dangerous financial pattern: Weak Day Master + Strong Wealth Stars = "Wealth controls the master"',
    ],
    quiz: [
      { q: 'A Yang Wood (甲木) Day Master has which Wealth Stars?', options: ['Fire (Wood produces Fire)', 'Earth (Wood controls Earth)', 'Metal (Metal controls Wood)', 'Water (Water produces Wood)'], answer: 1 },
      { q: 'What does it mean when a weak Day Master has very strong Wealth Stars?', options: ['Guaranteed financial success', '"Wealth controls the master" — wealth becomes burden', 'Indicates inheritance', 'Neutral — no effect'], answer: 1 },
      { q: 'What is "Wealth Root" (財根)?', options: ['A parent who is wealthy', 'Wealth element appearing in Earthly Branches', 'Wealth star appearing in the Year Pillar', 'Two Wealth Stars appearing together'], answer: 1 },
    ],
    content: `# Wealth in Ba Zi: Finding Your Wealth Stars

## The Fundamental Rule of Wealth

In Ba Zi, wealth (財, cái) is always represented by the element your Day Master controls. This is a foundational principle: **you must have the strength to handle what you control.**

For each Day Master, the Wealth Elements are:

| Day Master | Controls (Wealth Element) |
|------------|--------------------------|
| 甲/乙 Wood | Earth (土) |
| 丙/丁 Fire | Metal (金) |
| 戊/己 Earth | Water (水) |
| 庚/辛 Metal | Wood (木) |
| 壬/癸 Water | Fire (火) |

## Direct vs Indirect Wealth

**正財 (Zhèng Cái) — Direct/Proper Wealth**
Same element as Wealth, opposite polarity to Day Master.
Nature: Stable, consistent, earned through diligence. Salary, regular income, accumulated savings.
Profile: The conservative accumulator. May not become a billionaire, but builds steadily and reliably.
Challenge: Can be overly cautious, miss big opportunities, or become miserly.

**偏財 (Piān Cái) — Indirect/Eccentric Wealth**
Same element as Wealth, same polarity as Day Master.
Nature: Irregular, opportunistic, obtained through multiple channels. Business profits, investments, commissions, inheritance, luck.
Profile: The entrepreneur or investor. Potential for large sums but also large losses.
Challenge: Volatile, difficult to sustain. Brilliant at making money, challenging at keeping it.

**Both stars together in a chart:** Can indicate both types of income — a salaried position alongside investments or business. Often found in successful executives who also invest actively.

## The Critical Variable: Day Master Strength

This is where most beginner analysts go wrong.

### Strong Day Master + Wealth Stars = Opportunity

A strong Day Master (one with good rooting and supporting elements) can handle the pressure that Wealth Stars bring. Wealth is productive and manageable. The person can earn, hold, and grow money effectively.

### Weak Day Master + Strong Wealth Stars = "財多身弱" (Excessive Wealth, Weak Self)

This is the most misunderstood pattern. When Wealth Stars are very strong and the Day Master is weak, the classic formula applies: **財多身弱** — "Wealth is too heavy, the self is too weak."

What this actually means in life:
- Money comes but is difficult to hold — it arrives and leaves
- Financial opportunities appear but create stress rather than prosperity
- Wealth-related relationships (business partners, investors) drain energy
- Feeling chronically "almost there" financially

**The remedy:** Strengthen the Day Master through Resource Stars (bring in elements that support and nourish). Only once the Day Master is strong can wealth be properly wielded.

## Wealth Root (財根): The Foundation of Lasting Wealth

The concept of **財根 (cái gēn)** — Wealth Root — distinguishes lasting wealth from temporary abundance.

When the Wealth element appears not just in the Heavenly Stems (which are more surface and changeable) but also in the Earthly Branches (which are deeper and more stable), the wealth has "root" — a foundation that sustains it.

Example: A 甲木 Day Master who has Earth (Wealth) in both a Stem AND a Branch has deeper financial stability than one who has Earth only in Stems.

Branches that carry Earth energy: 丑 (Ox), 辰 (Dragon), 未 (Goat), 戌 (Dog)

## Peach Blossom and Wealth: A Special Combination

When the Wealth Star appears alongside the **Peach Blossom Star** (桃花, the romance star of the chart), wealth and relationships become deeply intertwined. This person may:
- Earn money through beauty-related industries, entertainment, or social networking
- Use charm and social intelligence as their primary financial tool
- Experience financial swings linked to romantic relationships

## Timing Wealth: Da Yun Cycles

Even a chart with strong Wealth potential may experience wealth suppression during a Da Yun that weakens the Day Master, or wealth activation during a Da Yun that finally strengthens it.

**Wealth Da Yun**: When the running cycle brings the Wealth element strongly → Financial acceleration period
**Resource Da Yun**: When the running cycle brings the element that supports the Day Master → Preparation and foundation-building period before wealth

The Oracle maps your complete wealth timing →`,
  },

  {
    slug: 'career-purpose-stars',
    pathSlug: 'ba-zi-four-pillars',
    title: 'Career & Purpose: The Officer and Resource Stars',
    accessTier: 'seeker',
    orderIndex: 6,
    estimatedMinutes: 12,
    summary: 'How to read career path, professional calling, and purpose from Ba Zi — using Officer Stars, Resource Stars, and Output Stars.',
    keyTakeaways: [
      'Three star systems reveal career: Officer Stars (authority/structure), Resource Stars (knowledge/support), Output Stars (talent/expression)',
      'Direct Officer (正官) favors traditional employment and institutional careers; Seven Killings (七殺) favors entrepreneurship and challenge',
      'Hurting Officer (傷官) strongly placed indicates exceptional talent that needs unconventional expression — not suited for bureaucracy',
      'Eating God (食神) in Month Pillar often indicates career based on natural talent — arts, food, teaching, healing',
      'The Month Pillar governs career most directly — the 10 God there gives the strongest career indicator',
    ],
    quiz: [
      { q: 'Which star most favors entrepreneurship and unconventional career paths?', options: ['正官 Direct Officer', '七殺 Seven Killings', '正財 Direct Wealth', '比肩 Friend Star'], answer: 1 },
      { q: 'A 傷官 (Hurting Officer) in the Month Pillar is most suited for:', options: ['Government bureaucracy', 'Military service', 'Creative, innovative, or entrepreneurial fields', 'Stable corporate employment'], answer: 2 },
      { q: 'Resource Stars in a Ba Zi chart primarily indicate:', options: ['Wealth and financial ability', 'Support, education, and protective backing', 'Competitive drive', 'Relationship patterns'], answer: 1 },
    ],
    content: `# Career & Purpose: The Officer and Resource Stars

## Three Career-Indicating Systems

Ba Zi reveals career through three overlapping star systems, each providing a different layer of insight:

1. **Officer Stars (官星):** Reveal your relationship with authority and institutional career
2. **Resource Stars (印星):** Reveal your relationship with knowledge, education, and support
3. **Output Stars (食傷):** Reveal your innate talents and how you express them professionally

The Month Pillar is the primary career indicator — it represents your public professional path and the environment where you thrive.

## Officer Stars and Career Type

### 正官 (Direct Officer) — The Institutional Path
Characteristics in the chart: Discipline, structure, moral authority, respect for hierarchy
Career indicators: Government, large corporations, medicine (conventional), law, military (commissioned), education (traditional)
Success pattern: Slow and steady advancement through demonstrated competence and reliability. Rarely becomes a disruptive innovator — instead becomes the reliable authority that institutions need.
Challenge: Can be overly conventional, miss entrepreneurial opportunities, stay too long in situations that have peaked.

**When the Direct Officer is strong AND the Day Master is strong:** The person excels in a career that rewards diligence, integrity, and institutional loyalty. Often rises to genuine authority.

**When the Direct Officer is weak:** Career is less about hierarchy and more about independent contribution. The person may struggle in highly bureaucratic environments.

### 七殺 (Seven Killings) — The Entrepreneurial/Challenge Path
Characteristics in the chart: Competitive drive, willingness to take risks, ability to perform under pressure
Career indicators: Entrepreneurship, surgery, martial arts/combat sports, military (special forces), police/detective work, investment banking, competitive sales
Success pattern: Achievement through overcoming serious obstacles. The person is forged by challenges — their best performances come under pressure.

**Critical qualifier:** A 七殺 that is controlled or restrained (by Food/Eating God or by a Resource Star) produces exceptional achievers. An **unrestrained 七殺** (七殺無制) creates someone who faces constant aggression, legal issues, or dangerous situations.

## Output Stars and Talent

### 食神 (Eating God) — Natural Talent Expression
**Career profile:** Whenever the Eating God is the strongest Output star in a chart, the career should involve natural, effortless expression of talent.

High-probability career areas: Arts and creativity, culinary arts (食 literally means "food"), teaching (natural transmission of knowledge), healing arts, entertainment, any field where the person gets paid to be genuinely themselves.

**The ideal:** The Eating God person should never force their career. When they're doing what comes naturally, abundance flows. When they fight their nature to conform, income dries up.

### 傷官 (Hurting Officer) — Disruptive Brilliance
**Career profile:** The Hurting Officer career path is unconventional by definition. This person's greatest professional asset is ALSO the thing that gets them fired from conventional jobs.

High-probability career areas: Startups, consulting (their own terms), creative direction, writing/content creation, any field where challenging assumptions IS the value
Common experience: Multiple careers, frequent pivots, periods of conflict with management before finding their true arena

**Important:** 傷官 combined with Resource Stars (which temper the disruption with wisdom) creates the most powerful professional archetype: unconventionally brilliant but mature enough to work within some structure.

## Resource Stars and Knowledge-Based Careers

### 正印 (Direct Resource) — The Scholar/Institutional Expert
Career profile: Academic achievement, credentials, institutional backing. This person's career is typically built on knowledge, formal education, and official recognition.
Career areas: Academia, traditional medicine, law (particularly theory and precedent), religious/spiritual leadership within institutions, publishing

### 偏印 (Indirect Resource) — The Intuitive Expert
Career profile: Non-traditional expertise, spiritual or alternative knowledge, intuitive skills that can't be formally certified.
Career areas: Alternative medicine, astrology/metaphysics (appropriately), spiritual counseling, research in unconventional fields, artistic mentorship

## Reading Career Path in Your Chart

**Step 1:** Identify the 10 God in your Month Pillar — this is your primary career indicator
**Step 2:** Identify the strongest star in your chart overall — this shapes your professional character
**Step 3:** Assess Day Master strength — are you strong enough to handle the career demands indicated?
**Step 4:** Look at the Da Yun — are you currently in a career-supporting or career-challenging cycle?

**Common patterns and their meaning:**
- 正官 in Month + strong Day Master = Traditional institutional career peak
- 傷官 in Month + strong Day Master = Successful creative/entrepreneurial career
- 食神 in Month + moderate Day Master = Career through natural talent, needs to avoid overwork
- 七殺 in Month + strong Resource = Achiever through adversity, unusually successful
- 七殺 in Month + weak Day Master = Career is a source of pressure rather than achievement`,
  },

  {
    slug: 'ba-zi-compatibility',
    pathSlug: 'ba-zi-four-pillars',
    title: 'Ba Zi Compatibility: How Charts Interact',
    accessTier: 'seeker',
    orderIndex: 7,
    estimatedMinutes: 13,
    summary: 'How to assess compatibility between Ba Zi charts — elemental harmony, Day Master relationships, Branch combinations, and timing for marriage.',
    keyTakeaways: [
      'True Ba Zi compatibility analyzes the full chart interaction — not just zodiac animals',
      'The Day Branch interaction is the most important compatibility indicator (the Spouse Palace)',
      'Branch "Six Harmonies" (六合) combinations create magnetic attraction; Branch "Six Clashes" (六冲) create conflict and change',
      'A relationship chart that creates mutual strength in both Day Masters is the most favorable',
      'Timing for meeting and marriage is often visible in Da Yun and Liu Nian cycles',
    ],
    quiz: [
      { q: 'In Ba Zi compatibility, which pillar interaction is MOST important?', options: ['Year Pillar harmony', 'Month Pillar harmony', 'Day Branch interaction', 'Hour Pillar harmony'], answer: 2 },
      { q: 'What are "Six Clashes" (六冲) in Ba Zi?', options: ['Six positive relationship combinations', 'Six pairs of opposing Earthly Branches that create conflict', 'Six years of bad luck', 'Six friend stars in one chart'], answer: 1 },
      { q: 'The most favorable compatibility pattern is when two charts:', options: ['Have identical Day Masters', 'Have opposite elements (Water and Fire)', 'Mutually strengthen each other\'s Day Masters', 'Share the same Year Pillar'], answer: 2 },
    ],
    content: `# Ba Zi Compatibility: How Charts Interact

## Beyond Zodiac Animals

The popular Chinese zodiac compatibility charts (Tiger and Pig are compatible, etc.) are a gross oversimplification of Ba Zi compatibility analysis. They use only the Year Branch — one of eight characters — and ignore the other seven.

True Ba Zi compatibility analyzes:
1. How the two Day Masters relate to each other
2. How the Branches interact (especially Day Branches — the Spouse Palaces)
3. Whether each person's chart strengthens or weakens the other's Day Master
4. The timing of their meeting (which Da Yun and Liu Nian)

## The Day Branch Interaction: Most Critical Factor

The Day Branch is the Spouse Palace. When two people's Day Branches interact powerfully, the relationship connection is deep and often fated.

### The Six Harmonies (六合, Liù Hé): Magnetic Attraction
These pairs of Branches combine to create new elemental energy:

| Branch Pair | Combined Element | Nature |
|-------------|-----------------|--------|
| 子 (Rat) + 丑 (Ox) | Earth | Grounding, stabilizing |
| 寅 (Tiger) + 亥 (Pig) | Wood | Growth, beginning |
| 卯 (Rabbit) + 戌 (Dog) | Fire | Warming, passionate |
| 辰 (Dragon) + 酉 (Rooster) | Metal | Refining, committed |
| 巳 (Snake) + 申 (Monkey) | Water | Flowing, deep |
| 午 (Horse) + 未 (Goat) | Fire/Earth | Sustaining, comfortable |

When your Day Branch and your partner's Day Branch form a Six Harmony: there is often a sense of inexplicable rightness, ease in the relationship, and natural compatibility.

### The Six Clashes (六冲, Liù Chōng): Friction and Change
These pairs of Branches clash when they meet — creating either productive tension or destructive conflict, depending on chart context:

| Clash Pair |
|-----------|
| 子 (Rat) ↔ 午 (Horse) |
| 丑 (Ox) ↔ 未 (Goat) |
| 寅 (Tiger) ↔ 申 (Monkey) |
| 卯 (Rabbit) ↔ 酉 (Rooster) |
| 辰 (Dragon) ↔ 戌 (Dog) |
| 巳 (Snake) ↔ 亥 (Pig) |

**Important:** Clashing Day Branches do NOT automatically mean bad relationships. They mean: the relationship will involve significant change, challenge, and transformation. Some of the most powerful and transformative partnerships involve Day Branch clashes. The question is whether both people have the chart strength to handle the friction productively.

## Day Master Relationships

How the two Day Masters relate to each other creates the basic elemental dynamic:

**Same Day Master (e.g., both 壬水):** Mirror relationship. Deep understanding of each other's nature. Potential: mutual support, camaraderie. Challenge: compete for the same resources, same blind spots.

**Generating Relationship (e.g., Wood + Fire):** One person naturally nourishes the other. The nourishing person gives energy; the nourished person receives it. Positive when both understand the asymmetry and neither resents it.

**Controlling Relationship (e.g., Water + Fire):** One person's nature challenges the other's. Can be magnetic (opposites attract) or exhausting (constant friction). Whether positive or negative depends on chart strength — a weak Day Master in a controlling relationship feels drained; a strong one feels stimulated.

## Mutual Strengthening: The Ideal Pattern

The most favorable compatibility pattern is when each person's chart brings elements that strengthen the other's Day Master without overpowering it.

Example: 甲木 (Yang Wood) Day Master + 壬水 (Yang Water) Day Master
- 壬水 produces 甲木 (Water feeds Wood) → The Water person naturally supports and nourishes the Wood person
- 甲木 produces 丙/丁火 (Wood's output) → The Wood person's accomplishments create warmth and success that benefits the relationship
- The 壬水 person may feel they give more; the 甲木 person may receive more support

This isn't necessarily unequal — if the Wood person's success and expression (their output) creates something the Water person values, the exchange can be beautiful.

## Timing for Marriage

Ba Zi can identify **when** marriage is most likely in a person's chart:

1. **Officer Star enters the chart** (in Da Yun or Liu Nian): For women, a year when 正官 or 七殺 energy arrives strongly often coincides with meeting a significant partner.

2. **Wealth Star arrives strongly** (for men): The year when Wealth energy is strongest often brings both financial activation AND relationship opportunity.

3. **Day Branch gets "combined"**: When a running cycle brings the Branch that harmonizes with your Day Branch (see Six Harmonies), relationship events often occur.

4. **Clash to the Day Branch**: Sometimes a clash year triggers a relationship change — meeting someone, deepening a relationship, or relationship disruption.

The OraDao Oracle calculates your complete relationship timing →`,
  },

  {
    slug: 'advanced-ba-zi-special-stars',
    pathSlug: 'ba-zi-four-pillars',
    title: 'Advanced Chart Reading: Special Stars & Combinations',
    accessTier: 'seeker',
    orderIndex: 8,
    estimatedMinutes: 14,
    summary: 'Master the special stars, Branch combinations, and advanced patterns that separate basic Ba Zi reading from genuine mastery.',
    keyTakeaways: [
      'Special stars like 天乙貴人 (Heavenly Noble Star) indicate points of extraordinary support and protection in the chart',
      'The "Three Harmonies" (三合) and "Three Penalties" (三刑) are powerful Branch combinations that amplify or create tension',
      'The Peach Blossom Star (桃花) reveals romance, charm, and potential for scandals',
      'Specific stem combinations (天干合, Stem Combinations) transform elements and change 10 God interpretations',
      'A chart with too many special stars and transformations requires extra care — the more active the chart, the more volatile the life',
    ],
    quiz: [
      { q: 'What does the Heavenly Noble Star (天乙貴人) generally indicate in a chart?', options: ['Guaranteed wealth', 'Access to helpful people and protection at key moments', 'Artistic talent', 'Travel and movement'], answer: 1 },
      { q: 'The Three Harmonies (三合) in the Branches create:', options: ['Three clashing elements', 'A powerful combined elemental force from three specific Branches', 'Bad luck for three years', 'Three marriage indicators'], answer: 1 },
      { q: 'The Peach Blossom Star (桃花) relates most strongly to:', options: ['Financial luck', 'Travel and foreign connections', 'Romantic energy, charm, and attractiveness', 'Academic achievement'], answer: 2 },
    ],
    content: `# Advanced Chart Reading: Special Stars & Combinations

## Beyond the 10 Gods: The Special Stars

While the 10 Gods system is the analytical backbone of Ba Zi, advanced reading also uses a system of **Special Stars (神煞, Shén Shà)** that are calculated from specific combinations within the chart. Here are the most important:

## 天乙貴人 (Tiān Yǐ Guì Rén) — Heavenly Noble Star

**Calculation:** Based on Day Master's stem. Find which Branches are your Noble Stars:
- 甲/戊 Day Master: Noble in 丑 and 未
- 乙/己 Day Master: Noble in 子 and 申
- 丙/丁 Day Master: Noble in 亥 and 酉
- 庚 Day Master: Noble in 丑 and 未
- 辛 Day Master: Noble in 午 and 寅
- 壬/癸 Day Master: Noble in 卯 and 巳

**What it means:** When the Heavenly Noble Branch appears in your chart, it indicates: access to helpful mentors, protection in times of danger, rescue from difficult situations through the assistance of others. People with multiple Noble Stars in their chart often have extraordinary access to assistance that others find remarkable.

## 驛馬 (Yì Mǎ) — Travelling Horse Star

**Calculation:** Based on your Year or Day Branch:
- Branches 申/子/辰 (Monkey, Rat, Dragon): Travelling Horse is 寅 (Tiger)
- Branches 亥/卯/未 (Pig, Rabbit, Goat): Travelling Horse is 巳 (Snake)
- Branches 寅/午/戌 (Tiger, Horse, Dog): Travelling Horse is 申 (Monkey)
- Branches 巳/酉/丑 (Snake, Rooster, Ox): Travelling Horse is 亥 (Pig)

**What it means:** When the Travelling Horse appears in your chart — especially in the Month or Hour Pillar — it indicates constant movement, frequent travel, changes of residence, dynamic career involving mobility. The person rarely stays in one place. When the Travelling Horse gets "combined" (harmonized by a Six Harmony partner), the movement settles. When it gets "clashed," sudden travel or relocation is triggered.

## 桃花 (Táo Huā) — Peach Blossom / Romantic Star

**Calculation:** Also based on Year or Day Branch, same groups as Travelling Horse:
- Group 申/子/辰: Peach Blossom at 酉 (Rooster)
- Group 亥/卯/未: Peach Blossom at 子 (Rat)
- Group 寅/午/戌: Peach Blossom at 卯 (Rabbit)
- Group 巳/酉/丑: Peach Blossom at 午 (Horse)

**What it means:** The Peach Blossom represents romance, attractiveness, charm, and social magnetism. When present in the chart:
- In the Month Pillar: Natural social charisma, career benefiting from attractiveness
- In the Hour Pillar: Hidden romantic nature, affairs possible in later life
- When Peach Blossom aligns with Wealth Star: Career in beauty, entertainment, or social networking
- In excess (multiple): High romantic energy but instability in relationships; possible scandals

## Branch Combination Patterns

### 三合 (Sān Hé) — Three Harmonies: Powerful Elemental Combination

Three specific Branches together form a powerful combined element:

| Three Branches | Combined Element |
|----------------|-----------------|
| 申+子+辰 | Water (Water Frame) |
| 亥+卯+未 | Wood (Wood Frame) |
| 寅+午+戌 | Fire (Fire Frame) |
| 巳+酉+丑 | Metal (Metal Frame) |

When all three branches of a frame appear in a chart, that element becomes extremely strong — often stronger than what appears in the Stems alone. This is why you can't read a chart only from the Stems; the Branches contain hidden power.

### 三刑 (Sān Xíng) — Three Penalties

Unlike the harmonious Three Harmonies, the Three Penalties create friction, tension, and challenges:

- **刑 Group 1: 寅+巳+申** — Tiger, Snake, Monkey — Mutual destruction. These three together create aggressive friction, potential legal issues, or aggressive competition.
- **刑 Group 2: 丑+戌+未** — Ox, Dog, Goat — Unkindness penalty. These create a more subtle but persistent strain, often manifesting as self-harm tendencies, difficulty receiving help.
- **自刑 (Self-Penalty): 子+子, 午+午, 酉+酉, 辰+辰** — When the same Branch appears twice, it creates a self-penalty: the person turns their own energy against themselves.

## Stem Combinations (天干合, Tiān Gān Hé)

When two specific Heavenly Stems appear in adjacent pillars (Year+Month, Month+Day, or Day+Hour), they combine and may transform into a new element:

| Combination | Transforms To |
|-------------|--------------|
| 甲 + 己 | Earth |
| 乙 + 庚 | Metal |
| 丙 + 辛 | Water |
| 丁 + 壬 | Wood |
| 戊 + 癸 | Fire |

**The critical question:** Does the combination actually transform? Only if the combined element is supported by the chart environment. If the season or other elements in the chart support the transformed element, the transformation is real. If not, the stems are "attracted" to each other (合而不化 — combined but not transformed) — they still interact but don't fully merge.

**Practical implication:** If your Day Master stem combines with another stem in an adjacent pillar, your Day Master is "occupied" or "attracted" — making it less available for the functions it normally performs. This can weaken the Day Master's effectiveness in the area where the combined stem sits.

## Reading a Complex Chart: Putting It All Together

Advanced Ba Zi reading requires holding all of this simultaneously:
1. Day Master identity and strength
2. 10 Gods and what they represent
3. Branch interactions (Harmonies, Clashes, Combinations, Penalties)
4. Stem Combinations
5. Special Stars
6. Da Yun and Liu Nian running cycles

The OraDao Oracle synthesizes all of this automatically for your exact chart, then adds the Western natal chart layer for the complete picture →`,
  },
];
