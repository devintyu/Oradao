import type { LessonContent } from '../types';

export const NATAL_CHART_LESSONS: LessonContent[] = [
  {
    slug: 'natal-chart-beginner-guide',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'Your Natal Chart: A Complete Beginner\'s Guide',
    accessTier: 'free',
    orderIndex: 1,
    estimatedMinutes: 12,
    summary: 'Understand what a natal chart is, how it is calculated, and what the Sun, Moon, and Rising signs really mean — beyond pop astrology.',
    keyTakeaways: [
      'A natal chart maps every planet\'s position at your exact birth moment and location — it is a unique snapshot of the sky',
      'Sun sign is your conscious identity; Moon sign is your emotional nature; Rising sign is your approach to life and first impression',
      'The 12 houses divide the chart into life domains — which sign occupies each house matters enormously',
      'Sun sign alone represents perhaps 20% of your chart — relying on it alone misses the complete picture',
      'Rising sign requires birth time to calculate — without it, you lose the most personally specific layer of your chart',
    ],
    quiz: [
      { q: 'What does the Rising Sign (Ascendant) represent?', options: ['Your birth month', 'The zodiac sign rising on the eastern horizon at birth', 'Your Sun sign\'s opposite', 'The Moon\'s position'], answer: 1 },
      { q: 'Which of the three main chart points requires knowing your exact birth time?', options: ['Sun sign', 'Moon sign (roughly)', 'Rising sign', 'Saturn placement'], answer: 2 },
      { q: 'The 10th House in a natal chart governs:', options: ['Relationships and marriage', 'Home and family', 'Career, reputation, and public life', 'Hidden enemies and karma'], answer: 2 },
    ],
    content: `# Your Natal Chart: The Sky at Your Birth

## What Is a Natal Chart?

A natal chart (also called a birth chart or horoscope) is a map of the sky at the **exact moment and location** of your birth. It shows where every planet in our solar system was positioned relative to Earth — and more importantly, relative to the horizon at your birth location.

Unlike Ba Zi, which works on a time-cycle system, Western astrology works spatially — mapping the positions of celestial bodies across 12 zodiac signs and 12 astrological houses.

This is not a generalized reading based on your birth month. It is a precise astronomical document. Two people born on the same day but in different cities, or at different hours, will have substantially different natal charts.

## The Three Most Important Points

### 1. Sun Sign ☉

**What it is:** The zodiac sign the Sun occupied on your birth date.

**What it represents:** Your core identity, ego, conscious will, and the qualities you are learning to embody in this lifetime. The Sun describes the hero's journey your life is enacting.

**What it does NOT do:** Describe your complete personality. The Sun sign is the part of yourself you consciously identify with — but it sits within a much larger chart that includes your emotional nature, your relationship patterns, your career calling, your shadows, and more. A Sun in Aries does not mean you are constantly aggressive and impulsive — especially if your Moon is in Cancer and your Rising is in Libra.

**The key:** Sun sign is your direction of travel, not your whole vehicle.

### 2. Moon Sign ☽

**What it is:** The zodiac sign the Moon occupied at your birth hour and minute. The Moon moves through a sign every 2–3 days.

**What it represents:** Your emotional nature, instinctive reactions, what you need to feel safe and nurtured, how you process feelings, and your relationship with the past. Your Moon sign is your inner world — the part that most people close to you eventually discover, while strangers often don't see it at all.

**Why it matters more than your Sun for relationships:** In intimate relationships, Moon signs often create more immediate resonance (or friction) than Sun signs. Your Moon describes how you love, how you need to be loved, and what triggers your deepest emotional responses.

**For daily wellbeing:** Understanding your Moon sign reveals what environments, relationships, and practices restore you versus deplete you — information the Sun sign alone cannot provide.

### 3. Rising Sign / Ascendant ♑

**What it is:** The zodiac sign rising on the eastern horizon at your exact birth time and location. Changes approximately every 2 hours.

**What it represents:** Your outer personality, physical body, first impressions, the "mask" or interface you present to the world, and your fundamental approach to new situations. The Rising sign governs the structure of your entire chart — it determines which sign rules each of the 12 houses.

**Why it is critical:** Many astrologers argue the Rising sign is more important than the Sun sign for understanding day-to-day behavior and how life unfolds. Your Rising sign describes how you automatically respond to the world before conscious thought kicks in.

**The key:** You were born at the moment when this sign was literally rising. It is physically connected to your arrival.

## The 12 Zodiac Signs

Each sign carries a specific elemental quality, modality, and ruling planet:

| Sign | Dates | Element | Modality | Ruler |
|------|-------|---------|----------|-------|
| ♈ Aries | Mar 21–Apr 19 | Fire | Cardinal | Mars |
| ♉ Taurus | Apr 20–May 20 | Earth | Fixed | Venus |
| ♊ Gemini | May 21–Jun 20 | Air | Mutable | Mercury |
| ♋ Cancer | Jun 21–Jul 22 | Water | Cardinal | Moon |
| ♌ Leo | Jul 23–Aug 22 | Fire | Fixed | Sun |
| ♍ Virgo | Aug 23–Sep 22 | Earth | Mutable | Mercury |
| ♎ Libra | Sep 23–Oct 22 | Air | Cardinal | Venus |
| ♏ Scorpio | Oct 23–Nov 21 | Water | Fixed | Pluto/Mars |
| ♐ Sagittarius | Nov 22–Dec 21 | Fire | Mutable | Jupiter |
| ♑ Capricorn | Dec 22–Jan 19 | Earth | Cardinal | Saturn |
| ♒ Aquarius | Jan 20–Feb 18 | Air | Fixed | Uranus/Saturn |
| ♓ Pisces | Feb 19–Mar 20 | Water | Mutable | Neptune/Jupiter |

**Elements:** Fire (passion, initiative), Earth (stability, practicality), Air (intellect, communication), Water (emotion, intuition)

**Modalities:** Cardinal (initiates action), Fixed (sustains and stabilizes), Mutable (adapts and transitions)

## The 12 Houses

The natal chart is divided into 12 houses, each governing a specific area of life. The Rising sign determines which sign rules the 1st House, and the other houses follow in zodiac order:

| House | Domain |
|-------|--------|
| 1st — The Ascendant | Self, physical body, first impressions, approach to life |
| 2nd | Money, possessions, self-worth, personal values |
| 3rd | Communication, siblings, short travel, early education |
| 4th — The IC | Home, family, roots, private life, end of life |
| 5th | Creativity, romance, children, self-expression, pleasure |
| 6th | Daily routines, health, work habits, service |
| 7th — The Descendant | Partnership, marriage, open relationships, business contracts |
| 8th | Transformation, death and rebirth, shared resources, sexuality, the occult |
| 9th | Philosophy, higher education, foreign travel, spirituality, law |
| 10th — The Midheaven (MC) | Career, public reputation, social standing, achievement |
| 11th | Friendships, groups, social causes, hopes, technology |
| 12th | Hidden matters, karma, spirituality, isolation, undoing |

**When a planet occupies a house:** It activates and energizes that life domain with its specific qualities. Mars in the 7th house brings drive and occasional conflict to partnerships. Jupiter in the 2nd house expands financial potential.

## Why Your Sun Sign Isn't Enough

Here is a concrete example of why astrology requires the full chart:

Consider two people born on the same date (both Scorpio Sun):

- **Person A:** Scorpio Sun, Aries Moon, Sagittarius Rising
  - Projects adventurous, philosophical energy (Sagittarius Rising)
  - Emotionally impulsive and assertive (Aries Moon)
  - Core identity: Scorpionic depth and transformation

- **Person B:** Scorpio Sun, Taurus Moon, Cancer Rising
  - Projects nurturing, protective energy (Cancer Rising)
  - Emotionally needs security and comfort (Taurus Moon)
  - Core identity: Same Scorpionic depth, completely different expression

These two "Scorpios" will behave almost nothing alike in most situations. This is why reading only Sun sign horoscopes captures perhaps 20% of the astrological picture.

**The OraDao Oracle calculates your complete natal chart and synthesizes it with your Ba Zi chart →**`,
  },
  {
    slug: 'the-ten-planets',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'The 10 Planets: What Each One Governs',
    accessTier: 'free',
    orderIndex: 2,
    estimatedMinutes: 11,
    summary: 'What each of the 10 planets represents, rules, and reveals — from the personal planets (Sun through Mars) to the outer transpersonal planets.',
    keyTakeaways: [
      'Personal planets (Sun, Moon, Mercury, Venus, Mars) move quickly and describe personal, immediate experience',
      'Social planets (Jupiter, Saturn) describe generational themes and life structure over years',
      'Outer planets (Uranus, Neptune, Pluto) move slowly and describe transpersonal, collective forces that shape entire generations',
      'A planet\'s placement by sign shows HOW it expresses; by house shows WHERE in life it operates; by aspect shows how it interacts with other planets',
      'Pluto, Uranus, and Neptune stay in signs for years — everyone born within a similar window shares these outer planet placements',
    ],
    quiz: [
      { q: 'Which planet rules communication, thinking, and learning?', options: ['Venus', 'Mercury', 'Mars', 'Moon'], answer: 1 },
      { q: 'Saturn is associated with:', options: ['Luck and expansion', 'Discipline, structure, karma, and mastery through limitation', 'Romance and beauty', 'Sudden change and rebellion'], answer: 1 },
      { q: 'Pluto stays in a single zodiac sign for approximately:', options: ['1 year', '12 years', '12–30 years', '84 years'], answer: 2 },
    ],
    content: `# The 10 Planets: What Each One Governs

## Personal Planets (Move Quickly — Highly Personal)

### ☉ Sun — Identity and Life Force

**Rules:** Leo | **House:** 5th | **Cycle:** 1 year through all signs

The Sun is the center of your conscious identity — your will, ego, and the arc of your life's journey. It describes the qualities you are developing and expressing in this incarnation.

In the chart: The Sun's sign shows your primary identity orientation. Its house shows where you most naturally express your will and creativity. Strong aspects to the Sun (conjunctions, trines) from other planets show which planetary energies are integrated into your core self.

### ☽ Moon — Emotional Nature and Instinct

**Rules:** Cancer | **Cycle:** 2–3 days per sign, 29.5 days full cycle

The Moon governs your emotional body, instinctive responses, unconscious patterns, and your relationship with safety and belonging. Where the Sun is your direction, the Moon is your interior weather.

In the chart: Moon sign reveals emotional needs and how you express feelings. Moon house shows which life domain most activates your emotional responses. Moon aspects to Saturn (restriction), Venus (warmth), or Pluto (intensity) profoundly color your emotional life.

### ☿ Mercury — Mind and Communication

**Rules:** Gemini and Virgo | **Cycle:** ~88 days

Mercury governs all communication, thinking processes, learning style, short travel, and the nervous system. It shows HOW you process information, not what you think about.

In the chart: Mercury in Gemini = quick, curious, multi-threaded thinking. Mercury in Capricorn = methodical, practical, slow-to-speak. Mercury retrograde periods (3 times yearly, ~3 weeks each) slow and internalize Mercury's functions.

### ♀ Venus — Love, Beauty, and Values

**Rules:** Taurus and Libra | **Cycle:** ~225 days

Venus governs attraction, aesthetic sensibility, what you value, and how you approach relationships and pleasure. It shows what you love and how you love.

In the chart: Venus sign reveals your love style and aesthetic preferences. Venus house shows where you seek beauty and connection. Venus-Mars aspects describe the dynamic between your receptive and assertive relationship energies.

### ♂ Mars — Drive, Desire, and Action

**Rules:** Aries (and co-rules Scorpio) | **Cycle:** ~2 years

Mars governs assertiveness, desire, courage, sexual drive, and how you pursue what you want. It is your motivational engine.

In the chart: Mars sign shows HOW you take action and pursue desire. Mars in Aries = direct, immediate, bold. Mars in Libra = diplomatic, indirect, sometimes paralyzed by indecision. Mars retrograde (every ~2 years) turns drive inward.

---

## Social Planets (Move Slowly — Generational Themes)

### ♃ Jupiter — Expansion and Abundance

**Rules:** Sagittarius (and co-rules Pisces) | **Cycle:** ~12 years

Jupiter governs expansion, abundance, philosophy, foreign connections, higher learning, and optimism. It shows where life naturally grows and where you encounter luck and opportunity.

In the chart: Jupiter's sign (changes yearly) colors the quality of expansion. Jupiter's house shows which life domain receives the most natural growth. The Jupiter Return (every 12 years) is a peak opportunity window.

### ♄ Saturn — Structure, Discipline, and Mastery

**Rules:** Capricorn (and co-rules Aquarius) | **Cycle:** 29.5 years

Saturn governs structure, karma, limitation, mastery through effort, and time itself. Where Jupiter expands, Saturn contracts — and both are necessary. Saturn shows where you face your greatest tests and earn your deepest authority.

In the chart: Saturn's sign describes the *domain* of your karmic lessons (see Saturn Return lesson). Saturn's house shows the life area requiring the most disciplined development. The Saturn Return (ages 28-30, 58-60) is the most powerful predictable life transit.

---

## Outer Planets (Very Slow — Transpersonal and Generational)

### ♅ Uranus — Disruption and Liberation

**Rules:** Aquarius | **Cycle:** 84 years (7 years per sign)

Uranus governs sudden change, rebellion, innovation, technology, and liberation from outgrown structures. It breaks what is rigid and introduces what is new.

In the chart: Everyone born within the same ~7-year window shares the same Uranus sign — it describes a generational relationship with change and innovation. Uranus's house shows where disruption and liberation enter your personal life. Uranus opposes its natal position around age 42 — the "mid-life crisis" transit.

### ♆ Neptune — Spirituality and Dissolution

**Rules:** Pisces | **Cycle:** 165 years (14 years per sign)

Neptune governs spirituality, dreams, illusion, compassion, and the dissolution of ego boundaries. It connects you to the transcendent and to the unconscious collective.

In the chart: Neptune's sign (14-year spans) describes a generation's spiritual and illusory tendencies. Neptune's house shows where boundaries dissolve in your personal life — where you experience the most inspiration, and potentially the most confusion.

### ♇ Pluto — Transformation and Power

**Rules:** Scorpio | **Cycle:** 248 years (12–30 years per sign)

Pluto governs deep transformation, power, death and rebirth, the unconscious, and the irreversible forces of change. Where Pluto touches, things cannot remain the same.

In the chart: Pluto's sign describes a generation's relationship with power and transformation. Pluto in Scorpio (1983-1995) = a generation that transformed sexuality, psychology, and hidden power structures. Pluto's house shows the domain of deepest transformation in your personal life.

**OraDao calculates all 10 planetary placements in your complete chart →**`,
  },
  {
    slug: 'aspects-planetary-dialogue',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'Aspects: How Planets Talk to Each Other',
    accessTier: 'seeker',
    orderIndex: 3,
    estimatedMinutes: 11,
    summary: 'The five major aspects — conjunction, sextile, square, trine, opposition — and how they create the dynamic tensions and harmonies of your chart.',
    keyTakeaways: [
      'Aspects are angular distances between planets — they describe how two planetary energies interact',
      'Trines (120°) and sextiles (60°) are harmonious; squares (90°) and oppositions (180°) create productive tension',
      'Conjunctions (0°) merge energies — can be either harmonious or challenging depending on the planets involved',
      'Challenging aspects (squares, oppositions) often produce more achievement than easy aspects — they create the friction that drives development',
      'A chart with mostly trines but no squares can indicate comfort without drive; squares indicate where your growth edges are',
    ],
    quiz: [
      { q: 'A square aspect between two planets measures:', options: ['45 degrees', '60 degrees', '90 degrees', '120 degrees'], answer: 2 },
      { q: 'Which aspect is considered most harmonious and flowing?', options: ['Conjunction', 'Square', 'Trine', 'Opposition'], answer: 2 },
      { q: 'An opposition (180°) between your Sun and Moon typically creates:', options: ['No effect', 'Tension between conscious will and emotional needs', 'Enhanced creativity', 'Financial luck'], answer: 1 },
    ],
    content: `# Aspects: How Planets Talk to Each Other

## What Are Aspects?

Aspects are the angular relationships between planets in your natal chart. When two planets are separated by specific angles, they interact — their energies blend, conflict, or challenge each other in characteristic ways.

You can think of aspects as the conversations happening in your chart. A trine is an easy, flowing conversation. A square is a heated argument that drives both parties to develop. An opposition is a negotiation between two competing needs.

## The Five Major Aspects

### Conjunction (0°) — Merger

Two planets within ~8° of each other **fuse their energies**. The planets become inseparable in how they operate.

**Examples:**
- Sun conjunct Jupiter: Identity expands with philosophical optimism — naturally lucky, sometimes overconfident
- Mars conjunct Saturn: Drive meets discipline — can achieve extraordinary things, but may feel blocked or frustrated
- Moon conjunct Pluto: Emotional nature fused with transformative intensity — profound depth, sometimes overwhelming feelings

**Key:** Conjunctions amplify both planets. Whether this is helpful depends entirely on which planets are involved.

### Sextile (60°) — Opportunity

Two planets ~60° apart create **easy cooperation and opportunity**. The energies complement each other and can work together when the person chooses to activate them.

Sextiles represent potential that must be actualized through effort — they offer the opportunity but don't force it. They are gentler than trines, but often more productive because they require engagement.

### Square (90°) — Productive Tension

Two planets ~90° apart create **friction and challenge**. The energies are at cross-purposes and create internal tension that demands resolution.

Squares are one of the most powerful aspects for achievement precisely because they create friction. A person with many squares is never comfortable for long — they are constantly motivated to solve the tensions their squares create. Many high-achievers have prominent squares.

**Example:** Moon square Saturn — emotional needs (Moon) conflict with structures and restrictions (Saturn). Creates a person who may have difficulty receiving nurturing, but who develops extraordinary emotional self-sufficiency and resilience.

### Trine (120°) — Natural Talent

Two planets ~120° apart create **effortless harmony**. The energies flow naturally together, creating areas of innate talent and ease.

Trines represent gifts — but because they come easily, they can also be taken for granted. The challenge with trines is actualizing the talent rather than coasting on it.

**Example:** Venus trine Jupiter — love and expansion align effortlessly. Natural abundance in relationships, art, and financial opportunities. Risk: over-optimism, taking good fortune for granted.

### Opposition (180°) — Dynamic Balance

Two planets directly across the chart from each other create a **polarity that must be balanced**. The planets represent two legitimate but competing needs that must be held in creative tension.

Oppositions often project — you attract people or situations that represent the "other" pole. Integrating both sides is the developmental task.

**Example:** Sun opposite Moon — conscious will (Sun) in tension with emotional needs (Moon). Often feels pulled between professional ambition and personal/family needs. The gift: extraordinary awareness of both sides, and the capacity to hold complexity.

## Reading Your Chart's Aspect Pattern

A chart's overall aspect pattern reveals much about the life's texture:

**Mostly trines and sextiles:** Natural talents, relatively smooth path — but may lack the driven motivation that challenges create

**Many squares:** High achievement potential — friction creates the motivation that develops exceptional capabilities

**Strong oppositions:** Dynamic negotiator, able to hold multiple perspectives — may experience life as a series of competing demands

**Grand Trine (three planets in trine):** Exceptional natural talent in an element (Fire, Earth, Air, or Water) — the challenge is not wasting it

**T-Square (opposition with square to a third planet):** A powerful tension point that drives focused achievement toward the "release planet" (the apex of the T)

**OraDao identifies your key aspects and reads them in context of your Ba Zi chart →**`,
  },
  {
    slug: 'reading-your-complete-chart',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'Reading Your Complete Chart: Step by Step',
    accessTier: 'seeker',
    orderIndex: 4,
    estimatedMinutes: 12,
    summary: 'A systematic approach to reading any natal chart from the most personal layers outward.',
    keyTakeaways: [
      'Start with the Big Three (Sun, Moon, Rising) — they form the core personality structure',
      'Then examine which houses are occupied and by which planets — these show which life areas are most activated',
      'Read the chart ruler (ruler of the Rising sign) as a secondary "self" indicator',
      'Look for stelliums (3+ planets in one sign or house) — they show areas of concentrated focus and intensity',
      'The most aspected planet (most connections to others) is often the most influential in the life',
    ],
    quiz: [
      { q: 'The "Chart Ruler" is determined by:', options: ['The planet with the most aspects', 'The ruler of the Rising sign\'s zodiac sign', 'The planet closest to the Sun', 'The planet in the 1st house'], answer: 1 },
      { q: 'A stellium in the 10th house would indicate:', options: ['Relationship challenges', 'Concentrated focus and intensity in career and public life', 'Hidden spiritual gifts', 'Travel and foreign connections'], answer: 1 },
      { q: 'Which of these is the correct order for reading a natal chart?', options: ['Outer planets first, then personal planets', 'Big Three → houses → aspects → outer planets', 'Aspects first, then signs', 'Sun sign only for beginners'], answer: 1 },
    ],
    content: `# Reading Your Complete Chart: Step by Step

## The Systematic Method

Reading a natal chart is both art and science. There is no single correct order, but there is a logical progression from the most personal and immediate layers to the broader generational and transpersonal ones.

## Step 1: The Big Three

Begin with the three most personally specific points:

1. **Rising Sign (Ascendant)** — Your outermost layer, how you engage the world, the filter through which everything else in your chart operates
2. **Sun Sign** — Your core identity direction
3. **Moon Sign** — Your emotional nature and inner world

Together, these three create the primary personality structure. Read them in combination, not isolation.

**Example combination:** Sagittarius Sun + Scorpio Moon + Virgo Rising
- Projects precise, analytical, service-oriented energy (Virgo Rising)
- Emotionally intense, deep, transformative needs (Scorpio Moon)
- Core philosophical, expansion-oriented identity (Sagittarius Sun)
- This person appears organized and detail-oriented, feels everything deeply, and is ultimately motivated by meaning and philosophy

## Step 2: The Chart Ruler

The **Chart Ruler** is the planet that rules your Rising sign. It acts as a secondary "self" indicator and its placement by sign, house, and aspect colors how your Rising sign expresses.

| Rising Sign | Chart Ruler |
|------------|-------------|
| Aries | Mars |
| Taurus | Venus |
| Gemini | Mercury |
| Cancer | Moon |
| Leo | Sun |
| Virgo | Mercury |
| Libra | Venus |
| Scorpio | Pluto (and Mars) |
| Sagittarius | Jupiter |
| Capricorn | Saturn |
| Aquarius | Uranus (and Saturn) |
| Pisces | Neptune (and Jupiter) |

If you have Sagittarius Rising, your Chart Ruler is Jupiter. If Jupiter is in the 10th house in Capricorn, it adds a career-disciplined flavor to your natural Sagittarian expansion energy.

## Step 3: Occupied Houses and Stelliums

Look at which houses have planets and which are empty. Houses with planets are areas of active focus; empty houses are not less important — they simply operate through the ruler of the sign on that house cusp.

**A stellium** (3 or more planets in one sign or house) shows concentrated life energy. Someone with a 7th house stellium has relationships as a dominant life theme — for better or worse.

## Step 4: Key Planetary Aspects

Identify the most heavily aspected planet — the one making the most connections to other planets. This is often the most influential energy in the life, regardless of sign or house.

Then identify your most challenging aspect (tightest square or opposition). This is usually the area of greatest growth and often greatest achievement.

## Step 5: Outer Planet Placements

Finally, add the context of the outer planets. Pluto, Neptune, and Uranus in your chart describe the transpersonal forces that shape your generation — and their house placements show where those forces enter your personal life.

**The complete picture:** When all five steps are read together, what emerges is not a list of characteristics but a dynamic system — a unique configuration of energies in relationship with each other that constitutes your specific soul-level design.

**OraDao reads your complete natal chart alongside your Ba Zi chart for the full picture →**`,
  },
  {
    slug: 'chart-patterns',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'Chart Patterns: T-Square, Grand Trine, Stellium',
    accessTier: 'seeker',
    orderIndex: 5,
    estimatedMinutes: 10,
    summary: 'The major chart configurations — T-Square, Grand Trine, Grand Cross, Stellium, Yod — and what they mean for the life\'s primary dynamic.',
    keyTakeaways: [
      'Chart patterns are formed when multiple planets form a specific geometric relationship — they describe the chart\'s dominant dynamic',
      'A Grand Trine (equilateral triangle) shows extraordinary natural talent in one element but risks complacency',
      'A T-Square drives intense focused achievement toward the apex planet — the release point of the pattern',
      'A Grand Cross (two oppositions at 90°) creates constant tension and pressure that can produce exceptional endurance',
      'A Yod (two quincunxes + a sextile) is called "the Finger of God" — points to a specific life destiny or mission',
    ],
    quiz: [
      { q: 'A Grand Trine involves:', options: ['Three planets in opposition', 'Three planets each 120° apart in the same element', 'Three planets in the same house', 'Three planets in conjunction'], answer: 1 },
      { q: 'The "release point" or apex planet of a T-Square:', options: ['Is the weakest planet in the pattern', 'Receives the tension of the opposition and channels it toward achievement', 'Should be ignored in chart interpretation', 'Always represents a career indicator'], answer: 1 },
      { q: 'A Yod ("Finger of God") configuration includes:', options: ['Three trines', 'Two sextiles and an opposition', 'Two quincunxes (150°) meeting at an apex planet, with a sextile at the base', 'Four squares in a cross pattern'], answer: 2 },
    ],
    content: `# Chart Patterns: The Geometry of Destiny

Major chart configurations — when multiple planets form specific geometric relationships — describe the dominant dynamic of the entire chart. They reveal the primary tension or gift that organizes the life.

## Grand Trine — The Gift Triangle

Three planets, each ~120° apart, in the **same element** (all Fire, all Earth, all Air, or all Water).

**What it means:** Natural, effortless flow of that element's energy. Extraordinary innate talent in the domain of the element.

- **Grand Fire Trine:** Natural leadership, inspiration, and creative brilliance
- **Grand Earth Trine:** Natural mastery of material reality, practical genius
- **Grand Air Trine:** Natural intellectual and communicative brilliance
- **Grand Water Trine:** Natural emotional intelligence and psychic sensitivity

**The shadow:** Because Grand Trine energy flows effortlessly, there is a real risk of taking the gift for granted. Many people with Grand Trines are extraordinarily talented but never develop that talent because there is no friction demanding development. The gift requires conscious cultivation to be actualized.

## T-Square — The Achievement Driver

An opposition (180°) with a third planet squaring both ends, creating a triangle shape.

**What it means:** The opposition creates a core tension between two competing needs. The third planet — the **apex** — receives that tension and is where the energy must be released. Achievement often comes through the area described by the apex planet's sign and house.

**Example:** Moon opposite Sun, both square Saturn (apex)
- Sun and Moon are at cross-purposes (conscious will vs. emotional needs)
- Saturn receives this tension, demands structure and discipline
- Achievement comes through Saturn's domain — career, long-term building, mastery

**The key insight:** T-Squares are not problems to solve — they are engines. The friction is the fuel. People with T-Squares often achieve far more than people with Grand Trines, because the difficulty demands development.

## Grand Cross — The Crucible

Two oppositions at 90° to each other, creating four squares and a cross pattern.

**What it means:** Constant, multi-directional tension across four life domains. The person is pulled in four directions simultaneously and must develop extraordinary resilience.

**The gift:** Unparalleled endurance, the ability to hold multiple complex demands, and achievements that only constant pressure can create. Many people with Grand Crosses have built the most durable and complex achievements precisely because they had no choice but to develop all four domains.

## Stellium — Concentrated Focus

Three or more planets in the same sign or house.

**What it means:** That sign or house becomes a dominant theme of the life — sometimes overwhelmingly so. The person may excel brilliantly in that domain and simultaneously neglect others.

**Example:** Four planets in the 12th house
The person's life will be deeply shaped by 12th house themes: spirituality, solitude, hidden matters, karma. They may have extraordinary inner life and spiritual gifts, and simultaneously struggle with the outer world's demands.

## Yod — The Finger of God

Two planets sextile (60°) each other, both quincunx (150°) a third planet (the apex).

**What it means:** The quincunx is an aspect of adjustment and unease — 150° falls in a different element and modality from both ends. The Yod creates a persistent feeling of being fated toward something specific, often related to the apex planet's sign and house.

**The experience:** A Yod is often described as feeling "called" to something you can't quite name or that seems to elude direct pursuit. The path emerges sideways rather than directly.

**The apex planet's solution:** The midpoint opposite the apex planet (called the "activation point") often shows what must be integrated to fully express the Yod's potential.

**OraDao identifies your chart patterns and reads them against your Ba Zi structure →**`,
  },
  {
    slug: 'planetary-dignities',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'Planetary Dignities: Domicile, Exaltation, Fall, Detriment',
    accessTier: 'seeker',
    orderIndex: 6,
    estimatedMinutes: 9,
    summary: 'How planetary dignities assess a planet\'s strength — when it operates at its most natural versus most challenged.',
    keyTakeaways: [
      'Domicile: A planet in the sign it rules — strongest, most comfortable expression',
      'Exaltation: A planet in its sign of elevation — exquisitely expressed, sometimes to excess',
      'Detriment: A planet in the sign opposite its domicile — operates awkwardly, must work harder',
      'Fall: A planet in the sign opposite its exaltation — weakest, most challenged expression',
      'A debilitated planet (detriment or fall) is NOT doomed — it describes an area requiring extra conscious development',
    ],
    quiz: [
      { q: 'Venus is said to be in Domicile (most comfortable) in which signs?', options: ['Aries and Scorpio', 'Taurus and Libra', 'Gemini and Virgo', 'Cancer and Capricorn'], answer: 1 },
      { q: 'Mars in Libra is in:', options: ['Domicile', 'Exaltation', 'Detriment', 'Fall'], answer: 2 },
      { q: 'What does it mean for a planet to be in "Fall"?', options: ['The planet is falling toward Earth', 'The planet is in the sign opposite its exaltation — its most challenged placement', 'The planet is in an autumn sign', 'The planet has no effect'], answer: 1 },
    ],
    content: `# Planetary Dignities: Strength and Challenge

## The Four Dignity States

Every planet in your chart has a **dignity status** in its sign — describing how naturally and powerfully it can express its qualities.

### Domicile (Home)

A planet in a sign it **rules** is in domicile — its most natural and comfortable expression. The planet's qualities flow freely because the sign's nature aligns with its own.

| Planet | Domicile Signs |
|--------|---------------|
| ☉ Sun | Leo |
| ☽ Moon | Cancer |
| ☿ Mercury | Gemini, Virgo |
| ♀ Venus | Taurus, Libra |
| ♂ Mars | Aries, Scorpio |
| ♃ Jupiter | Sagittarius, Pisces |
| ♄ Saturn | Capricorn, Aquarius |
| ♅ Uranus | Aquarius |
| ♆ Neptune | Pisces |
| ♇ Pluto | Scorpio |

### Exaltation (Elevation)

A planet in its sign of **exaltation** is elevated and expressed with exceptional quality — sometimes to the point of exaggeration.

| Planet | Exaltation Sign |
|--------|----------------|
| ☉ Sun | Aries |
| ☽ Moon | Taurus |
| ☿ Mercury | Virgo |
| ♀ Venus | Pisces |
| ♂ Mars | Capricorn |
| ♃ Jupiter | Cancer |
| ♄ Saturn | Libra |

### Detriment (Discomfort)

A planet in the sign **opposite its domicile** is in detriment — operating in alien territory. Its qualities don't flow naturally in this sign's environment.

**Examples:**
- Mars in Libra (detriment): Mars's assertive, direct drive meets Libra's need for harmony and balance — creates indecision and difficulty with confrontation
- Moon in Capricorn (detriment): Moon's emotional, nurturing nature meets Capricorn's drive for structure and control — creates emotional suppression, difficulty receiving care

### Fall (Most Challenged)

A planet in the sign **opposite its exaltation** is in fall — its most challenged and constrained expression.

**Examples:**
- Saturn in Aries (fall): Saturn's careful, disciplined nature clashes with Aries's impulsive initiative — creates difficulty with patience and long-term planning
- Moon in Scorpio (fall): Moon's need for security meets Scorpio's intensity and transformation — creates emotional extremes and difficulty feeling truly safe

## How to Work With Debilitated Planets

A planet in detriment or fall is NOT a curse — it is information about an area requiring conscious development.

People with debilitated planets in key positions (especially Sun, Moon, Ascendant ruler) often develop their most remarkable qualities in precisely those domains, *because* it didn't come easily. The friction creates depth.

**Mars in Libra (detriment):** Cannot act impulsively — must develop strategic, diplomatically intelligent action. Often creates exceptional negotiators and relationship architects.

**Saturn in Aries (fall):** Cannot build patiently — must develop disciplined initiation. Often creates entrepreneurs who learn to harness their impatience constructively.

**OraDao reads your planetary dignities in context of your complete chart →**`,
  },
  {
    slug: 'transits-sky-speaks',
    pathSlug: 'natal-chart-soul-blueprint',
    title: 'Transits: When the Sky Speaks to Your Chart',
    accessTier: 'seeker',
    orderIndex: 7,
    estimatedMinutes: 10,
    summary: 'How current planetary positions (transits) activate your natal chart — creating the timing events and turning points of your life.',
    keyTakeaways: [
      'Transits are the current sky positions interacting with your fixed natal planets — they describe when and how the natal potential activates',
      'Outer planet transits (Jupiter, Saturn, Uranus, Neptune, Pluto) last months to years and describe major life chapters',
      'Inner planet transits (Moon, Sun, Mercury, Venus, Mars) last hours to days and describe day-to-day variations',
      'A transit only activates what the natal chart contains — transits reveal potential, they don\'t create it',
      'The most important transits are to your natal Sun, Moon, Ascendant, Ascendant ruler, and the 10th house',
    ],
    quiz: [
      { q: 'How long does a Pluto transit to a natal planet typically last?', options: ['A few days', 'About 1 month', '1–3 years or longer', 'Exactly 1 year'], answer: 2 },
      { q: 'What does a Jupiter transit to your natal Venus typically indicate?', options: ['Relationship difficulties', 'Financial loss', 'Expansion of love, financial opportunity, and aesthetic pleasure', 'Communication challenges'], answer: 2 },
      { q: 'Transits activate natal potential rather than creating new circumstances. This means:', options: ['Transits have no real effect', 'A transit to a natal planet with no aspects may be less impactful than to a heavily aspected planet', 'All transits produce the same results for everyone', 'Only outer planet transits matter'], answer: 1 },
    ],
    content: `# Transits: When the Sky Speaks to Your Chart

## What Are Transits?

Your natal chart is fixed — a snapshot of the sky at your birth. But the planets keep moving. When a planet in the current sky makes an exact aspect to one of your natal planets, a **transit** occurs — and the natal energy is activated.

Transits are the primary timing mechanism in Western astrology. They describe WHEN the potentials encoded in your natal chart will manifest — periods of opportunity, challenge, transformation, and change.

## The Hierarchy of Transits

### Outer Planet Transits — Major Life Chapters (months to years)

**Pluto transits** (conjunct, square, or opposite a natal planet) last 1–3 years due to retrograde motion. They describe irreversible transformation — things that will never be the same afterward. Pluto transiting your natal Sun rewrites your identity. Pluto crossing your Ascendant marks a complete life reinvention.

**Neptune transits** (1–2 years per pass) dissolve, idealize, and spiritualize. Neptune conjunct your natal Saturn dissolves structures you thought permanent. Neptune transiting your 7th house can bring spiritual or confusing partnerships.

**Uranus transits** (~1 year per pass) bring sudden change, liberation, and disruption. Uranus opposite natal Sun is often associated with life reinvention in the mid-30s. Uranus square natal Moon disrupts emotional patterns that need updating.

**Saturn transits** (1–2 years per pass) bring structure, discipline, and karmic testing. Saturn conjunct natal Venus tests relationships — those built on authentic foundations deepen; those built on illusion collapse. Saturn crossing your Midheaven marks a career accountability peak.

**Jupiter transits** (a few months per planet) bring expansion, opportunity, and luck. Jupiter conjunct natal Venus = financial and romantic expansion. Jupiter through your 10th house = career opportunity peak.

### Inner Planet Transits — Day-to-Day Variations

**Mars transits** (days to weeks) activate and energize. Mars conjunct your natal Mercury = intense, combative communication days. Mars transiting your 12th house = background tension and fatigue.

**Sun transits** (1–2 days) give a brief but clear activation. The Sun transiting your natal Jupiter = a day of heightened confidence and opportunity.

**Moon transits** (hours per aspect) describe the emotional texture of each day. The Moon crossing your natal Saturn = emotional heaviness and self-criticism. The Moon crossing your natal Venus = warmth, aesthetic pleasure, relational ease.

## Reading Your Transits

The most productive way to use transits:

1. **Identify the natal planet being transited.** What does that planet mean in your chart? Its natal house, sign, and aspects tell you what is being activated.

2. **Identify the transiting planet.** What energy is doing the activating? Jupiter = expansion; Saturn = testing; Pluto = transformation.

3. **Note the aspect type.** Conjunction (full activation), trine (easy flow), square (friction and challenge), opposition (external confrontation).

4. **Check duration.** How long will the transit be in orb? A 3-year Pluto transit demands different preparation than a 2-day Mars transit.

## The Ba Zi Connection

One of OraDao's core fusion insights: when a major transit (Jupiter or Saturn to a natal planet) coincides with a Da Yun transition in Ba Zi, the two systems are pointing at the same timing event — and the life impact is amplified.

**Your OraDao reading maps both your Western transits and your Ba Zi timing simultaneously →**`,
  },
];
