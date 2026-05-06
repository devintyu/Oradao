import type { LessonContent } from '../types';

export const WU_XING_LESSONS: LessonContent[] = [
  {
    slug: 'five-elements-foundation',
    pathSlug: 'wu-xing-five-elements',
    title: 'The Five Elements: Foundation of All Chinese Wisdom',
    accessTier: 'free',
    orderIndex: 1,
    estimatedMinutes: 10,
    summary: 'Master the complete Wu Xing system — the nature of each element, the generating and controlling cycles, and why elemental balance shapes destiny.',
    keyTakeaways: [
      'Wood, Fire, Earth, Metal, and Water are not just symbols — each is a specific quality of energy with precise characteristics',
      'The Generating Cycle (相生): Wood → Fire → Earth → Metal → Water → Wood. Each element feeds the next.',
      'The Controlling Cycle (相克): Wood → Earth → Water → Fire → Metal → Wood. Each element restrains another.',
      'Excess of any element creates its shadow expression; deficiency creates its opposite problem',
      'Every organ system in Chinese medicine maps to an element — Wu Xing is as much a health system as a destiny system',
    ],
    quiz: [
      { q: 'In the Generating Cycle (相生), which element does Fire produce?', options: ['Wood', 'Earth', 'Metal', 'Water'], answer: 1 },
      { q: 'Which element controls (克) Water in the Controlling Cycle?', options: ['Wood', 'Fire', 'Earth', 'Metal'], answer: 2 },
      { q: 'Excess Earth element most commonly manifests as:', options: ['Anger and rigidity', 'Anxiety and scattered energy', 'Worry and overthinking', 'Grief and perfectionism'], answer: 2 },
    ],
    content: `# The Five Elements: Foundation of All Chinese Wisdom

## What Is Wu Xing?

Wu Xing (五行, Wǔ Xíng) — literally "Five Movements" or "Five Phases" — is the most fundamental organizing principle in Chinese metaphysics. It underlies Ba Zi astrology, Traditional Chinese Medicine, Feng Shui, Chinese cuisine, martial arts theory, military strategy (Sun Tzu's Art of War uses Five Element thinking), and even Chinese music theory.

The Five Elements are not static symbols — they are **dynamic energies in constant relationship**. The Chinese word 行 (xíng) means "movement" or "to walk" — these are phases of a continuous cycle, not isolated categories.

---

## Wood 木 (Mù) — The Force of Growth

**Season:** Spring | **Direction:** East | **Color:** Green/Blue-Green
**Planet:** Jupiter (木星) | **Organs:** Liver, Gallbladder | **Taste:** Sour
**Emotion:** Anger (frustrated) / Vision (balanced) | **Time of Day:** Dawn

**Nature:** Upward growth, expansion, new beginnings, creativity, flexibility with persistence. Wood energy is the force that breaks through concrete to reach sunlight. It cannot be suppressed indefinitely — it will find its way up.

**In a person:** Vision, ambition, the drive to create and grow, idealism, directness, occasional inflexibility

**Healthy expression:** Creative momentum, long-term planning, decisive action, inspiring others
**In excess:** Anger, rigidity, domineering behavior, inability to compromise, frustration at obstacles
**Deficient:** Loss of direction, indecision, timidity, depression, difficulty initiating

**Physical connections:** Tendons and ligaments (flexibility), eyes (vision), nails, morning hours, sour foods support Wood (e.g., lemon, vinegar)

---

## Fire 火 (Huǒ) — The Force of Transformation

**Season:** Summer | **Direction:** South | **Color:** Red
**Planet:** Mars (火星) | **Organs:** Heart, Small Intestine | **Taste:** Bitter
**Emotion:** Joy (balanced) / Anxiety (excess) | **Time of Day:** Noon

**Nature:** Passion, illumination, transformation, leadership, connection. Fire transforms everything it touches — raw becomes cooked, cold becomes warm, darkness becomes visible. Fire energy brings people together.

**In a person:** Charisma, enthusiasm, warmth, joy, the ability to inspire and connect

**Healthy expression:** Joyful connection, inspired leadership, creative transformation, bringing warmth to others
**In excess:** Anxiety, impulsiveness, scattered energy, burnout, inability to sustain
**Deficient:** Lack of joy, emotional coldness, difficulty connecting, depression, inability to feel enthusiasm

**Physical connections:** Blood circulation and vessels, tongue (speech and taste), complexion, noon hours, bitter foods support Fire

---

## Earth 土 (Tǔ) — The Force of Stability

**Season:** Late Summer / Between Seasons | **Direction:** Center | **Color:** Yellow/Brown
**Planet:** Saturn (土星) | **Organs:** Spleen, Stomach, Pancreas | **Taste:** Sweet
**Emotion:** Worry (excess) / Trust (balanced) | **Time of Day:** Afternoon

**Nature:** Stability, nourishment, transition, reliability, the center that holds all other elements in balance. Earth is the transitional phase between all seasons — it is present at every seasonal change as the stabilizing force.

**In a person:** Grounded reliability, nurturing instinct, practical wisdom, ability to mediate

**Healthy expression:** Reliable support, practical nurturing, ability to create stable environments for others
**In excess:** Overthinking, chronic worry, obsessive behavior, digestive issues, stagnation
**Deficient:** Lack of grounding, instability, inability to nurture self or others, blood sugar issues, insecurity

**Physical connections:** Muscles (flesh), mouth and lips, digestive system, sweet foods support Earth

---

## Metal 金 (Jīn) — The Force of Refinement

**Season:** Autumn | **Direction:** West | **Color:** White/Gold/Silver
**Planet:** Venus (金星) | **Organs:** Lungs, Large Intestine | **Taste:** Pungent/Spicy
**Emotion:** Grief/Sadness (excess) / Righteousness (balanced) | **Time of Day:** Evening

**Nature:** Refinement, precision, letting go, justice, discipline, condensation. Metal refines the raw into the pure — it is the force of autumn that draws inward, releases what is no longer needed, and concentrates what is essential.

**In a person:** Precision, strong sense of right and wrong, discipline, ability to cut away what is unnecessary

**Healthy expression:** Principled action, precision, ability to make hard decisions, setting necessary boundaries
**In excess:** Grief, rigidity, perfectionism, inability to release, chronic sadness, respiratory issues
**Deficient:** Lack of boundaries, indecisiveness, low self-worth, difficulty completing things, respiratory weakness

**Physical connections:** Skin and body hair, nose and breath, immune system, pungent foods support Metal

---

## Water 水 (Shuǐ) — The Force of Wisdom

**Season:** Winter | **Direction:** North | **Color:** Black/Dark Blue
**Planet:** Mercury (水星) | **Organs:** Kidneys, Bladder, Adrenals | **Taste:** Salty
**Emotion:** Fear (excess) / Wisdom (balanced) | **Time of Day:** Night/Midnight

**Nature:** Wisdom, depth, mystery, flow, potential, introspection. Water finds its own level — it moves around obstacles, fills every available space, and holds everything within its depths. Water in winter is stored potential.

**In a person:** Intelligence, adaptability, intuition, depth of thought, mysterious quality

**Healthy expression:** Deep wisdom, fluid adaptability, philosophical insight, holding space for others
**In excess:** Fear, isolation, secretiveness, overwhelm, paralysis, adrenal exhaustion
**Deficient:** Lack of depth and wisdom, fear, adrenal exhaustion, disconnection from inner knowing, shallow thinking

**Physical connections:** Bones and marrow, ears and hearing, reproductive system, hair on head, salty foods support Water

---

## The Two Great Cycles

### The Generating Cycle 相生 (Xiāng Shēng) — The Mother-Child Relationship

This is the nurturing cycle — each element produces and feeds the next:

**Wood feeds Fire** → As wood fuel feeds a fire
**Fire creates Earth** → As ash (fire's remnant) creates soil
**Earth produces Metal** → As ore is extracted from the earth
**Metal collects Water** → As metal holds and condenses water (dew on a cold metal surface)
**Water nourishes Wood** → As water feeds plant growth

In the generating cycle: the producing element is the "mother," the produced element is the "child." Too much mother energy smothers the child. Too little mother energy starves it.

### The Controlling Cycle 相克 (Xiāng Kè) — The Restraining Relationship

This is the disciplining cycle — each element restrains another:

**Wood controls Earth** → As tree roots break up and control soil
**Earth controls Water** → As dikes and banks contain water
**Water controls Fire** → As water extinguishes flame
**Fire controls Metal** → As fire melts and shapes metal
**Metal controls Wood** → As an axe cuts through wood

The controlling cycle is NOT inherently negative. Without control, any element would expand unchecked. The controlling element provides necessary structure. Problems arise when control becomes excessive (domination/destruction) rather than moderate (discipline/refinement).

---

## Why This Matters for Your Chart

Every character in your Ba Zi chart carries an element. The elemental distribution of your eight characters creates your Wu Xing profile — what's abundant, what's missing, and what this means for your life.

**A balanced chart** (elements represented in proportion) indicates: adaptability, well-rounded capabilities, fewer extreme manifestations

**A chart heavy in one element** indicates: strong expression of that element's qualities AND vulnerability to its shadow side when circumstances amplify it

**A chart missing an element** indicates: that element's qualities are a development area, AND its arrival through Da Yun or Liu Nian creates significant events

The Oracle calculates your complete Wu Xing profile and its practical implications →`,
  },

  {
    slug: 'element-balance-chart',
    pathSlug: 'wu-xing-five-elements',
    title: 'Your Element Balance: What Your Chart Reveals',
    accessTier: 'free',
    orderIndex: 2,
    estimatedMinutes: 9,
    summary: 'How to assess your personal elemental balance, identify your favorable and unfavorable elements, and understand practical remedies.',
    keyTakeaways: [
      'Your "favorable element" (用神, Yòng Shén) is the element that most benefits your Day Master given chart conditions',
      'Missing elements create significant events when they arrive through Da Yun or annual cycles',
      'Practical remedies (colors, directions, foods) can supplement deficient elements — these come from TCM and Feng Shui tradition',
      'Seasonal birth is a major factor: Wood Day Master born in Spring is strong; born in Autumn is weak',
      'A "pure" chart (dominated by 1-2 elements) creates powerful but potentially extreme life patterns',
    ],
    quiz: [
      { q: 'What is 用神 (Yòng Shén)?', options: ['The Day Master element', 'The favorable/useful element that most benefits the Day Master', 'The missing element in the chart', 'The controlling element'], answer: 1 },
      { q: 'A Fire Day Master born in Winter is likely:', options: ['Extremely strong', 'Moderately strong', 'Weak — winter Water suppresses Fire', 'Unaffected by season'], answer: 2 },
      { q: 'When a missing element arrives through a Da Yun cycle, it typically causes:', options: ['No effect since it\'s unfamiliar', 'Significant life events related to that element\'s domain', 'Only health effects', 'Financial loss'], answer: 1 },
    ],
    content: `# Your Element Balance: What Your Chart Reveals

## Counting Your Elements

The first step in Wu Xing analysis is counting the elemental representation in your chart:

Each of the 8 characters (4 Stems + 4 Branches) carries a primary element. The Earthly Branches also contain **hidden stems** (藏干, Zàng Gān) — additional elements stored within each Branch.

**Hidden Stems in Each Branch:**
- 子 (Rat): Holds only 壬水 (Yang Water)
- 丑 (Ox): Holds 己土, 癸水, 辛金
- 寅 (Tiger): Holds 甲木, 丙火, 戊土
- 卯 (Rabbit): Holds only 乙木 (Yin Wood)
- 辰 (Dragon): Holds 戊土, 乙木, 癸水
- 巳 (Snake): Holds 丙火, 庚金, 戊土
- 午 (Horse): Holds 丁火, 己土
- 未 (Goat): Holds 己土, 丁火, 乙木
- 申 (Monkey): Holds 庚金, 壬水, 戊土
- 酉 (Rooster): Holds only 辛金 (Yin Metal)
- 戌 (Dog): Holds 戊土, 辛金, 丁火
- 亥 (Pig): Holds 壬水, 甲木

This means your actual chart has far more than 8 elemental inputs when you include hidden stems. A thorough analysis considers all of them.

## Finding Your Favorable Element (用神)

The 用神 (Yòng Shén, "Useful Spirit" or favorable element) is the element that, if added to your chart, would create the most beneficial balance for your Day Master.

**For a STRONG Day Master** (heavily supported):
The favorable element is the one that uses the Day Master's excess energy:
- Output Stars (elements the Day Master produces) channel energy productively
- Controlling Stars (elements that control the Day Master) provide needed discipline
- Wealth Stars (elements the Day Master controls) give the strong master something to direct its power toward

**For a WEAK Day Master** (insufficiently supported):
The favorable element is the one that supports the Day Master:
- Resource Stars (elements that produce the Day Master) provide nourishment
- Friend Stars (same element as Day Master) provide peer support
- Avoid Wealth and Officer stars — they drain an already weak master

## Seasonal Birth and Day Master Strength

Season of birth dramatically affects Day Master strength:

| Day Master | Strong Season | Weak Season |
|------------|--------------|-------------|
| Wood (甲/乙) | Spring (Feb–Apr) | Autumn (Aug–Oct) |
| Fire (丙/丁) | Summer (May–Jul) | Winter (Nov–Jan) |
| Earth (戊/己) | Late Summer/transitions | Spring |
| Metal (庚/辛) | Autumn (Aug–Oct) | Summer (May–Jul) |
| Water (壬/癸) | Winter (Nov–Jan) | Summer (May–Jul) |

## Practical Remedies by Element

Traditional Chinese wisdom offers concrete ways to supplement deficient elements in daily life:

### Wood Remedies (for Wood-deficient charts)
- **Colors:** Green, blue-green, teal
- **Direction:** Face East or work in East-facing spaces
- **Foods:** Leafy greens, sprouts, sour foods (lemon, vinegar, pickles)
- **Activities:** Gardening, hiking, spending time near trees, morning exercise
- **Materials:** Natural wood furniture, plants in living spaces

### Fire Remedies (for Fire-deficient charts)
- **Colors:** Red, orange, pink, bright yellow
- **Direction:** Face South
- **Foods:** Bitter greens (radicchio, arugula), red fruits, warming spices
- **Activities:** Dance, group activities, candlelit practices, midday sun exposure
- **Materials:** Candles, fireplaces, natural light

### Earth Remedies (for Earth-deficient charts)
- **Colors:** Yellow, brown, ochre, terracotta
- **Direction:** Center of spaces, or Southwest/Northeast
- **Foods:** Root vegetables, sweet potatoes, dates, honey, yellow foods
- **Activities:** Meditation, grounding practices (bare feet on earth), pottery
- **Materials:** Ceramics, natural stone, clay

### Metal Remedies (for Metal-deficient charts)
- **Colors:** White, silver, gold, metallic tones
- **Direction:** Face West
- **Foods:** Pungent/spicy foods, white foods (daikon, pears, white rice)
- **Activities:** Decluttering, precision crafts, breathwork, autumn forest walks
- **Materials:** Metal objects, white stone, crystals

### Water Remedies (for Water-deficient charts)
- **Colors:** Black, dark blue, navy, charcoal
- **Direction:** Face North
- **Foods:** Salty foods, black foods (black sesame, black beans, seaweed), seafood
- **Activities:** Swimming, meditation, journaling, nighttime reflection
- **Materials:** Mirrors, water features, dark stones

## When Missing Elements Arrive

One of the most predictable phenomena in Ba Zi is the significance of events when a missing element arrives through Da Yun or Liu Nian:

A chart missing **Water** — when a Water Da Yun or Water year arrives: significant events in the domains Water governs (wisdom, career in intelligence fields, kidney health, relationships for Earth Day Masters)

A chart missing **Metal** — when Metal arrives: events related to precision, cutting decisions, health of lungs, financial structuring, authority figures

The intensity of these events is proportional to how completely absent the element was — a total absence creates much more dramatic activation than a partial deficiency.

**Your OraDao chart shows your complete Wu Xing balance and the years when missing elements arrive →**`,
  },

  {
    slug: 'elements-love-compatibility',
    pathSlug: 'wu-xing-five-elements',
    title: 'Elements in Love: Compatibility Through Wu Xing',
    accessTier: 'seeker',
    orderIndex: 3,
    estimatedMinutes: 10,
    summary: 'How Wu Xing elemental relationships create attraction, tension, and lasting love patterns between people.',
    keyTakeaways: [
      'Generating relationships (Wood-Fire, Fire-Earth, etc.) create natural nurturing attraction — but can become unbalanced over time',
      'Controlling relationships (Water-Fire, Metal-Wood, etc.) create magnetic tension and transformation — but require strength to sustain',
      'Same-element relationships mirror each other deeply — powerful understanding but shared blind spots',
      'The "parent-child" dynamic of generating pairs often mirrors in human relationships — one person tends to give more energy',
      'Long-term compatibility is better predicted by how the elements interact across both complete charts than by individual Day Masters alone',
    ],
    quiz: [
      { q: 'A Water Day Master and a Fire Day Master relationship is:', options: ['Always incompatible', 'A generating relationship — Water feeds Fire', 'A controlling relationship — Water extinguishes Fire', 'A same-element relationship'], answer: 2 },
      { q: 'In a generating pair (e.g., Wood and Fire), which dynamic often develops?', options: ['Equal exchange of energy', 'The producing element (Wood) tends to give more to the produced element (Fire)', 'Both partners become weaker over time', 'The produced element (Fire) always dominates'], answer: 1 },
      { q: 'Same-element couples (both Water Day Masters, for example) most commonly experience:', options: ['Instant attraction but rapid departure', 'Deep understanding with competition for similar things', 'One partner dominating completely', 'No romantic chemistry'], answer: 1 },
    ],
    content: `# Elements in Love: Compatibility Through Wu Xing

## The Elemental Love Language

Understanding Wu Xing compatibility goes far deeper than simply matching elements. It reveals the fundamental energetic dynamic of a relationship — who gives, who receives, who challenges, who comforts.

## Generating Pairs: The Nurturer and the Nourished

### Wood + Fire: The Visionary and the Spark

Wood feeds Fire — the Wood person naturally provides energy, inspiration, and fuel that ignites the Fire person's brilliance and charisma.

**The dynamic:** Wood gives direction and substance; Fire gives warmth and illumination. Wood creates; Fire expresses.
**Attraction:** The Fire person finds the Wood person's substance and steadiness deeply reassuring. The Wood person is drawn to Fire's radiant warmth and social ease.
**The risk:** Wood can be depleted feeding Fire. The Wood person may eventually feel drained if Fire doesn't actively nourish back through its own outputs.
**Long-term health:** Works beautifully when Fire achieves and expresses (its output creates Earth — achievement and substance) which comes back to support Wood indirectly.

### Fire + Earth: The Transformer and the Sustainer

Fire creates Earth (ash becomes soil). The Fire person's passionate transformations create the stable ground the Earth person embodies.

**The dynamic:** Fire brings passion and transformation; Earth provides stability and nurturing.
**Attraction:** Earth finds Fire exciting and energizing. Fire appreciates Earth's reliable grounding presence.
**The risk:** Fire may find Earth too static over time; Earth may feel overwhelmed by Fire's intensity.

### Earth + Metal: The Foundation and the Refinement

Earth produces Metal. The Earth person's practical support enables the Metal person's precision and refinement.

**The dynamic:** Earth provides the raw material; Metal creates beauty and precision from it.
**Attraction:** Metal appreciates Earth's reliability; Earth admires Metal's refined standards.
**The risk:** Earth may feel unappreciated if Metal's standards feel critical rather than aspirational.

### Metal + Water: The Container and the Flow

Metal collects and holds Water. The Metal person provides the structure that allows Water's intelligence to flow with direction.

**The dynamic:** Metal gives boundaries and discipline; Water gives depth and adaptability.
**Attraction:** Water finds Metal's decisiveness clarifying. Metal finds Water's depth fascinating.
**The risk:** Metal's rigidity can dam Water; Water's formlessness can frustrate Metal.

### Water + Wood: The Nourisher and the Growth

Water feeds Wood. The Water person nourishes the Wood person's growth and vision.

**The dynamic:** Water provides wisdom and support; Wood provides direction and expression.
**Attraction:** Wood finds Water's depth and support deeply sustaining. Water finds Wood's purposeful growth satisfying.
**The risk:** Wood may absorb all of Water's energy without adequate return; Water may feel invisible.

## Controlling Pairs: The Productive Tension

Controlling relationships are often the most magnetically attractive — opposites that pull at each other, challenge each other's assumptions, and force growth. But they require strength from both partners.

### Water and Fire: The Deep Emotional Encounter

Water controls Fire. These two are the most dramatically opposite elements.

**The attraction:** Profound — Fire's warmth and brightness draws Water's depth. Water's mystery captivates Fire's curiosity.
**The dynamic:** They challenge each other's fundamental nature. Fire wants to illuminate; Water wants to go deep and private.
**Functional relationship:** When Water is moderate (not flooding) and Fire is strong enough to steam without extinguishing — this creates extraordinary creative partnership.
**Dysfunctional:** When Water overwhelms, Fire's joy and vitality is suppressed. When Fire is too intense, Water evaporates — the relationship becomes too volatile.

### Wood and Earth: The Pioneer and the Stable Ground

Wood controls Earth. Wood's growth-energy displaces and disrupts Earth's stability.

**The attraction:** Earth finds Wood's vision inspiring. Wood finds Earth's grounding stabilizing.
**The dynamic:** Wood wants to grow and change; Earth wants things to remain stable and nourishing.
**The friction:** Wood may find Earth too conservative; Earth may find Wood too unsettling.

## Same-Element Pairs: The Mirror Relationship

When two people share the same Day Master element, they see themselves in each other with profound clarity — both the gifts and the shadows.

**Deep understanding:** They instinctively know how the other thinks, what motivates them, what frightens them.
**Shared blind spots:** Two Water people may both struggle with commitment. Two Fire people may both struggle with follow-through. Two Metal people may both be harsh critics.
**Competition:** Depending on polarity (Yang/Yang or Yin/Yin), they may compete for the same resources, the same social territory, the same type of partners.

**Best same-element combination:** Different polarities (Yang + Yin of same element, e.g., 甲木 + 乙木). The Yang brings structure, the Yin brings flexibility — they balance each other's expression of the same energy.

## Practical Application

Wu Xing compatibility analysis is most accurate when done across complete charts, not just Day Masters. A 壬水 (Yang Water) Day Master whose chart is predominantly Fire may actually create a very different relational dynamic than another 壬水 whose chart is predominantly Metal.

**The OraDao compatibility report analyzes your complete chart against your partner's →**`,
  },

  {
    slug: 'elements-and-wealth',
    pathSlug: 'wu-xing-five-elements',
    title: 'Elements and Wealth: Which Element Is Your Money?',
    accessTier: 'seeker',
    orderIndex: 4,
    estimatedMinutes: 9,
    summary: 'Every Day Master has a specific Wealth Element. Learn how each element generates wealth differently and what elemental environments accelerate financial flow.',
    keyTakeaways: [
      'Your Wealth Element is always the element you control — different for each Day Master',
      'How you GENERATE wealth is described by your Output Stars (the element you produce)',
      'The most financially successful people typically have: strong Day Master + clear Wealth Element + Output Stars to generate income',
      'Water as Wealth Element (Earth Day Masters) = wisdom-based wealth; Metal as Wealth Element (Fire Day Masters) = precision and refinement-based wealth',
      'Financial timing aligns with Da Yun and Liu Nian bringing your Wealth Element — not just "money years" in general',
    ],
    quiz: [
      { q: 'A 戊土 (Yang Earth) Day Master has which Wealth Element?', options: ['Wood (which controls Earth)', 'Metal (which Earth produces)', 'Water (which Earth controls)', 'Fire (which produces Earth)'], answer: 2 },
      { q: 'The "Output Stars" in Ba Zi indicate:', options: ['How wealth is spent', 'How income is generated through natural talent and expression', 'Inheritance and gifts', 'Property and real estate'], answer: 1 },
      { q: 'For a weak Day Master, the most important prerequisite before pursuing wealth is:', options: ['Finding investors', 'Strengthening the Day Master first through Resource Stars', 'Avoiding all Wealth Stars', 'Increasing output at all costs'], answer: 1 },
    ],
    content: `# Elements and Wealth: Which Element Is Your Money?

## The Wealth Element Map

In Ba Zi, wealth is always the element you control. This creates a direct mapping:

| Day Master | Wealth Element | Nature of Wealth |
|------------|---------------|-----------------|
| 甲木/乙木 Wood | Earth 土 | Tangible assets, property, grounded accumulation |
| 丙火/丁火 Fire | Metal 金 | Precision work, valuable objects, structured finance |
| 戊土/己土 Earth | Water 水 | Intelligence-based income, flow, multiple streams |
| 庚金/辛金 Metal | Wood 木 | Growth industries, organic expansion, creative fields |
| 壬水/癸水 Water | Fire 火 | Fame-based income, leadership, warming industries |

## The Three Layers of Financial Capacity

### Layer 1: The Wealth Element (How Wealthy)

The presence, strength, and rooting of your Wealth Element in your chart determines your basic financial potential:

**Strong, rooted Wealth Element:** Significant financial capacity. The element is present in both Stems and Branches, indicating that wealth has "root" — it can sustain.

**Weak or absent Wealth Element:** Financial potential is there but needs activation through Da Yun cycles. When the Wealth element arrives through running cycles, significant financial activity occurs.

### Layer 2: The Output Stars (How Income Is Generated)

Before you can grasp wealth (control another element), you must produce something of value. Output Stars show HOW your income is generated:

**食神 (Eating God) → income through natural talent:** Artists, chefs, healers, educators — those who monetize what flows naturally from them. The Eating God monetizes joy and ease.

**傷官 (Hurting Officer) → income through unconventional brilliance:** Entrepreneurs, innovators, those who challenge existing models. Higher potential ceiling but more volatile income pattern.

**Both Output Stars strong:** Versatile income generation — both traditional talent-based income AND entrepreneurial activity.

### Layer 3: Day Master Strength (How Wealth Is Held)

This is the crucial layer most people overlook.

**Strong Day Master:** Can grasp wealth when it arrives, hold it, and continue growing it. The wealth stays.

**Weak Day Master:** Even when substantial money arrives, difficulty holding and managing it. The pattern: wealth arrives and departs without lasting impact on net worth.

**The formula for financial breakthrough:** Strengthen Day Master (through Resource Stars or favorable elemental environment) → THEN allow Wealth activation.

## Wealth Patterns By Day Master

### 甲木/乙木 (Wood): Earth is Your Wealth

Wood controls Earth — meaning property, real estate, land, physical assets, and grounded accumulation are the wealth domain.

Best wealth-generating approach: Building something tangible and lasting. Wood energy naturally grows toward structure and substance (Earth). Real estate investment, creating institutional structures, tangible product businesses.

Wealth challenge: Earth controls Water (which produces Wood) — if too much wealth is pursued too fast, the Water that nourishes Wood gets depleted. Balance growth with sustaining resources.

### 丙火/丁火 (Fire): Metal is Your Wealth

Fire controls Metal — meaning the realm of precision, valuable crafted objects, structured finance, jewelry, luxury goods, and refined services.

Best wealth-generating approach: High-value, precision-based work. Products and services with high perceived value. Sectors: finance, luxury goods, aesthetic services, technology (precision work).

### 戊土/己土 (Earth): Water is Your Wealth

Earth controls Water — meaning intelligence, information, wisdom-based services, flowing multi-channel income.

Best wealth-generating approach: Building information systems, consulting, education, and services that require deep knowledge. Multiple income streams work well. The Water element is always moving — Earth's wealth comes from managing this movement intelligently.

### 庚金/辛金 (Metal): Wood is Your Wealth

Metal controls Wood — meaning organic growth industries, creative sectors, human resources, and anything that grows naturally.

Best wealth-generating approach: Businesses that work with natural growth, human capital, creative industries, education, healthcare. Metal's precision applied to Wood's growth creates highly refined products and services.

### 壬水/癸水 (Water): Fire is Your Wealth

Water controls Fire — meaning fame-based income, leadership roles, public-facing careers, entertainment, and anything that generates warmth and inspiration.

Best wealth-generating approach: Build visibility and reputation first. Water's intelligence directed toward Fire's public illumination creates income through influence, speaking, leadership, and public roles.

**The OraDao full report shows your complete wealth architecture and financial timing →**`,
  },

  {
    slug: 'balancing-elements-daily',
    pathSlug: 'wu-xing-five-elements',
    title: 'Balancing Your Elements: Practical Daily Remedies',
    accessTier: 'seeker',
    orderIndex: 5,
    estimatedMinutes: 10,
    summary: 'Practical, daily applications of Wu Xing balance — integrating elemental intelligence into environment, diet, schedule, and practice.',
    keyTakeaways: [
      'Environmental adjustments (colors, directions, materials) create a subtle but real elemental influence throughout the day',
      'Food and taste directly supplement the corresponding organ system and element in TCM tradition',
      'Time of day carries elemental energy — aligning your most demanding work with your favorable element\'s peak time is a high-leverage strategy',
      'Emotional patterns are elemental information — chronic anger points to Wood excess/Fire deficiency; chronic fear points to Water imbalance',
      'Remedies work by gradual accumulation, not instant transformation — consistency over months creates measurable change',
    ],
    quiz: [
      { q: 'According to Wu Xing and TCM, which foods supplement Water element?', options: ['Sour foods like lemon and vinegar', 'Bitter greens and red fruits', 'Salty foods and dark-colored foods like black sesame', 'Sweet root vegetables'], answer: 2 },
      { q: 'The emotion most associated with excess Metal element is:', options: ['Anger', 'Anxiety', 'Worry', 'Grief and sadness'], answer: 3 },
      { q: 'If a person\'s chart lacks Wood element, which direction is most beneficial according to Feng Shui?', options: ['South', 'West', 'East', 'North'], answer: 2 },
    ],
    content: `# Balancing Your Elements: Practical Daily Remedies

## The Philosophy of Elemental Practice

Wu Xing balance is not achieved through a single dramatic action — it is cultivated through consistent, gentle adjustments across every dimension of daily life. The ancient Chinese understood this as the Taoist principle of 調和 (tiáo hé) — harmonious adjustment.

The goal is not perfection but steady movement toward balance: amplifying what is deficient, gently moderating what is excessive.

## The Complete Element Remedy System

### Reading Your Current State

Before applying remedies, assess where you are RIGHT NOW:

**Signs of Wood imbalance:**
- Excess: Chronic irritability, inability to compromise, tension in shoulders and neck, eye strain
- Deficient: Indecision, lack of direction, procrastination, frequent sighing, nail brittleness

**Signs of Fire imbalance:**
- Excess: Anxiety, heart palpitations, difficulty sleeping, talking too much, scattered attention
- Deficient: Depression, emotional coldness, lack of joy, pale complexion, difficulty concentrating

**Signs of Earth imbalance:**
- Excess: Overthinking loops, digestive heaviness, fatigue after eating, obsessive concerns, muscle aches
- Deficient: Feeling ungrounded, inability to sustain projects, blood sugar fluctuations, poor digestion

**Signs of Metal imbalance:**
- Excess: Chronic sadness, respiratory tightness, perfectionist paralysis, skin issues, grief that won't lift
- Deficient: Porous boundaries, inability to release, lung weakness, low self-worth

**Signs of Water imbalance:**
- Excess: Chronic fear, social withdrawal, secretiveness, lower back pain, excessive caution
- Deficient: Shallow thinking, recklessness, kidney fatigue, hair loss, disconnection from intuition

## Daily Schedule Alignment

Each two-hour period of the day carries dominant elemental energy. Aligning your most important activities with compatible elements is a high-leverage strategy:

| Time | Element | Best Activities |
|------|---------|-----------------|
| 23:00–01:00 (子时) | Water | Deep sleep, integration |
| 01:00–03:00 (丑时) | Water/Earth | Liver restoration sleep (critical) |
| 03:00–05:00 (寅时) | Wood | Deep sleep into Wood waking |
| 05:00–07:00 (卯时) | Wood | Morning movement, stretching, vision-setting |
| 07:00–09:00 (辰时) | Earth | Breakfast, digestive activation |
| 09:00–11:00 (巳时) | Fire | Creative and analytical peak work |
| 11:00–13:00 (午时) | Fire | Leadership meetings, presentations, peak performance |
| 13:00–15:00 (未时) | Earth | Lunch, post-lunch rest (20 min supports Earth) |
| 15:00–17:00 (申时) | Metal | Precision work, editing, detailed tasks, decisions |
| 17:00–19:00 (酉时) | Metal | Completing, letting go, end of workday |
| 19:00–21:00 (戌时) | Earth | Family time, gentle movement, transition |
| 21:00–23:00 (亥时) | Water | Winding down, reading, preparation for sleep |

**Practical application:** If you need to make a difficult decision (Metal energy needed), schedule it for 15:00-17:00 when Metal energy is naturally strongest. If you need to do your most creative work, 09:00-13:00 Fire time is optimal.

## Seasonal Elemental Practices

Each season offers the opportunity to naturally amplify that season's element:

**Spring (Wood Season):**
Plant something. Walk in nature early in the morning. Face East during morning practice. Eat more leafy greens and sour foods. Begin new projects — spring's Wood energy makes beginnings easier.

**Summer (Fire Season):**
Gather with others. Be seen. Embrace visibility. Eat cooling bitter greens to moderate excess heat. Exercise during cooler parts of the day. Allow joy without guilt.

**Late Summer (Earth Season):**
Ground yourself. Eat warm, nourishing foods. Create stability in routines. Minimize rushing. Practice stillness. Strengthen digestive health.

**Autumn (Metal Season):**
Declutter and release what you no longer need. This is the natural time for letting go. Eat pungent foods. Practice breathwork. Make decisions you've been avoiding.

**Winter (Water Season):**
Rest more than usual. This is the most important season for internal development. Preserve energy rather than exhaust it. Eat warming, salty foods. Reflect, journal, and deepen wisdom practices.

## The Emotional Practice

Wu Xing teaches that emotions are elemental information, not problems to suppress:

**Anger → Wood needs expression or release:** Walk, exercise, express creatively, set clear boundaries
**Anxiety → Fire needs grounding:** Breathwork, regular meals, physical grounding, reducing stimulation
**Worry → Earth needs trust:** Meditation, embodied practices, nature, reducing information input
**Grief → Metal needs release:** Allow tears, declutter physical spaces, complete unfinished processes, breathwork
**Fear → Water needs safety:** Create routines, sleep before midnight, gentle movement, reduce unpredictability

Chronic presence of one emotion suggests elemental imbalance that may need addressing at the chart level — through Da Yun awareness, through environmental adjustment, or through TCM support.

**Your OraDao reading shows your specific imbalances and the periods when they're most activated →**`,
  },
];
