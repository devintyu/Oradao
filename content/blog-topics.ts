export interface BlogTopic {
  slug: string;
  title: string;
  category: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

export const BLOG_TOPICS: BlogTopic[] = [
  // Ba Zi Fundamentals
  { slug: 'what-is-bazi', title: 'What Is Ba Zi? The Complete Guide to Four Pillars of Destiny', category: 'ba-zi-basics', primaryKeyword: 'ba zi', secondaryKeywords: ['four pillars of destiny', 'chinese astrology', 'bazi reading'] },
  { slug: 'bazi-day-master-guide', title: 'Ba Zi Day Master: What Your Day Pillar Reveals About Your Core Self', category: 'ba-zi-basics', primaryKeyword: 'bazi day master', secondaryKeywords: ['day pillar', 'heavenly stem', '日主'] },
  { slug: 'wu-xing-five-elements', title: 'Wu Xing Explained: How the Five Elements Shape Your Destiny', category: 'ba-zi-basics', primaryKeyword: 'wu xing five elements', secondaryKeywords: ['wood fire earth metal water', '五行', 'elemental balance'] },
  { slug: 'heavenly-stems-earthly-branches', title: 'Heavenly Stems and Earthly Branches: The 60-Year Ganzhi Cycle', category: 'ba-zi-basics', primaryKeyword: 'heavenly stems earthly branches', secondaryKeywords: ['ganzhi', '干支', 'chinese calendar cycle'] },
  { slug: 'da-yun-ten-year-cycles', title: 'Da Yun: Understanding Your 10-Year Fate Cycles in Ba Zi', category: 'ba-zi-basics', primaryKeyword: 'da yun', secondaryKeywords: ['ten year luck cycle', 'fate cycles', '大運'] },
  { slug: 'liu-nian-annual-luck', title: 'Liu Nian: How Annual Pillars Affect Your Ba Zi Chart', category: 'ba-zi-basics', primaryKeyword: 'liu nian annual luck', secondaryKeywords: ['annual pillar', 'yearly fortune', '流年'] },
  { slug: 'bazi-wealth-stars', title: 'Wealth Stars in Ba Zi: How to Identify Your Wealth Element', category: 'ba-zi-advanced', primaryKeyword: 'bazi wealth stars', secondaryKeywords: ['wealth element', 'money in bazi', 'financial destiny'] },
  { slug: 'strong-vs-weak-daymaster', title: 'Strong vs Weak Day Master in Ba Zi: Why It Changes Everything', category: 'ba-zi-advanced', primaryKeyword: 'strong weak day master bazi', secondaryKeywords: ['daymaster strength', 'bazi chart analysis', 'favorable elements'] },
  { slug: 'bazi-relationship-compatibility', title: 'Ba Zi Relationship Compatibility: What Your Charts Reveal Together', category: 'ba-zi-advanced', primaryKeyword: 'bazi compatibility', secondaryKeywords: ['chinese astrology compatibility', 'four pillars compatibility', 'relationship destiny'] },
  { slug: 'ten-gods-bazi', title: 'The Ten Gods in Ba Zi: A Complete Guide to Stem Relationships', category: 'ba-zi-advanced', primaryKeyword: 'ten gods bazi', secondaryKeywords: ['ten deities', 'stem relationships', 'bazi ten gods'] },

  // Western Astrology
  { slug: 'saturn-return-explained', title: 'Saturn Return: Why Ages 28-30 and 58-60 Change Everything', category: 'western-astrology', primaryKeyword: 'saturn return', secondaryKeywords: ['saturn return age 29', 'saturn return meaning', 'second saturn return'] },
  { slug: 'north-node-signs', title: 'North Node by Sign: Your Soul\'s Mission in This Lifetime', category: 'western-astrology', primaryKeyword: 'north node astrology', secondaryKeywords: ['north node meaning', 'karmic mission astrology', 'rahu astrology'] },
  { slug: 'jupiter-return-cycle', title: 'Jupiter Return: The 12-Year Expansion Cycle in Your Chart', category: 'western-astrology', primaryKeyword: 'jupiter return astrology', secondaryKeywords: ['jupiter cycle', 'jupiter transit', '12 year cycle astrology'] },
  { slug: 'sun-moon-rising-explained', title: 'Sun, Moon, and Rising Signs: The Three Pillars of Your Natal Chart', category: 'western-astrology', primaryKeyword: 'sun moon rising signs', secondaryKeywords: ['natal chart explained', 'big three astrology', 'rising sign meaning'] },
  { slug: 'natal-chart-reading-guide', title: 'How to Read a Natal Chart: A Beginner\'s Complete Guide', category: 'western-astrology', primaryKeyword: 'how to read natal chart', secondaryKeywords: ['birth chart reading', 'natal chart interpretation', 'astrology chart'] },
  { slug: 'pluto-generational-influence', title: 'Pluto Transits: Understanding Generational and Personal Transformation', category: 'western-astrology', primaryKeyword: 'pluto transit astrology', secondaryKeywords: ['pluto meaning astrology', 'pluto transformation', 'generational astrology'] },

  // East-West Fusion
  { slug: 'bazi-vs-western-astrology', title: 'Ba Zi vs Western Astrology: What Each System Reveals (And Misses)', category: 'east-west-fusion', primaryKeyword: 'bazi vs western astrology', secondaryKeywords: ['chinese astrology western astrology comparison', 'east west astrology'] },
  { slug: 'water-signs-water-element', title: 'Water Signs in Western Astrology vs Water Element in Ba Zi', category: 'east-west-fusion', primaryKeyword: 'water element astrology bazi', secondaryKeywords: ['pisces cancer scorpio water', 'water day master', 'water element personality'] },
  { slug: 'fire-element-east-west', title: 'Fire in Both Traditions: Aries/Leo/Sagittarius Meet Bing and Ding', category: 'east-west-fusion', primaryKeyword: 'fire element astrology bazi comparison', secondaryKeywords: ['yang fire yin fire', 'fire signs personality', 'fire element destiny'] },
  { slug: 'timing-in-east-west', title: 'Timing Your Life: How Da Yun and Saturn Returns Align', category: 'east-west-fusion', primaryKeyword: 'astrology timing methods', secondaryKeywords: ['da yun saturn return', 'life timing astrology bazi', 'when to make big decisions'] },
  { slug: 'soul-mission-north-node-bazi', title: 'Soul Mission in Ba Zi and Western Astrology: North Node Meets Hour Pillar', category: 'east-west-fusion', primaryKeyword: 'soul mission astrology', secondaryKeywords: ['north node bazi', 'karmic astrology', 'life purpose destiny'] },

  // Day Master Types
  { slug: 'jia-wood-day-master', title: 'Jiǎ Wood (甲木) Day Master: The Oak Tree Personality', category: 'day-masters', primaryKeyword: 'jia wood day master', secondaryKeywords: ['甲木 personality', 'yang wood bazi', 'wood day master traits'] },
  { slug: 'yi-wood-day-master', title: 'Yǐ Wood (乙木) Day Master: The Vine and Flexible Power', category: 'day-masters', primaryKeyword: 'yi wood day master', secondaryKeywords: ['乙木 personality', 'yin wood bazi', 'yi wood traits'] },
  { slug: 'bing-fire-day-master', title: 'Bǐng Fire (丙火) Day Master: The Sun\'s Radiant Leadership', category: 'day-masters', primaryKeyword: 'bing fire day master', secondaryKeywords: ['丙火 personality', 'yang fire bazi', 'bing fire traits'] },
  { slug: 'ding-fire-day-master', title: 'Dīng Fire (丁火) Day Master: The Candle\'s Deep Illumination', category: 'day-masters', primaryKeyword: 'ding fire day master', secondaryKeywords: ['丁火 personality', 'yin fire bazi', 'ding fire traits'] },
  { slug: 'wu-earth-day-master', title: 'Wù Earth (戊土) Day Master: The Mountain\'s Immovable Foundation', category: 'day-masters', primaryKeyword: 'wu earth day master', secondaryKeywords: ['戊土 personality', 'yang earth bazi', 'wu earth traits'] },
  { slug: 'ji-earth-day-master', title: 'Jǐ Earth (己土) Day Master: The Fertile Field and Hidden Nurture', category: 'day-masters', primaryKeyword: 'ji earth day master', secondaryKeywords: ['己土 personality', 'yin earth bazi', 'ji earth traits'] },
  { slug: 'geng-metal-day-master', title: 'Gēng Metal (庚金) Day Master: The Sword\'s Decisive Precision', category: 'day-masters', primaryKeyword: 'geng metal day master', secondaryKeywords: ['庚金 personality', 'yang metal bazi', 'geng metal traits'] },
  { slug: 'xin-metal-day-master', title: 'Xīn Metal (辛金) Day Master: The Jewel\'s Refined Brilliance', category: 'day-masters', primaryKeyword: 'xin metal day master', secondaryKeywords: ['辛金 personality', 'yin metal bazi', 'xin metal traits'] },
  { slug: 'ren-water-day-master', title: 'Rén Water (壬水) Day Master: The Ocean\'s Deep Wisdom', category: 'day-masters', primaryKeyword: 'ren water day master', secondaryKeywords: ['壬水 personality', 'yang water bazi', 'ren water traits'] },
  { slug: 'gui-water-day-master', title: 'Guǐ Water (癸水) Day Master: The Still Pool\'s Intuitive Depth', category: 'day-masters', primaryKeyword: 'gui water day master', secondaryKeywords: ['癸水 personality', 'yin water bazi', 'gui water traits'] },

  // Life Areas
  { slug: 'bazi-career-analysis', title: 'Career in Ba Zi: How Your Four Pillars Reveal Your Professional Path', category: 'life-areas', primaryKeyword: 'bazi career', secondaryKeywords: ['four pillars career', 'career destiny bazi', 'best career for bazi chart'] },
  { slug: 'bazi-wealth-analysis', title: 'Wealth Analysis in Ba Zi: When Will Money Flow (And When It Won\'t)', category: 'life-areas', primaryKeyword: 'bazi wealth analysis', secondaryKeywords: ['bazi money luck', 'wealth timing bazi', 'financial destiny'] },
  { slug: 'bazi-marriage-timing', title: 'Marriage Timing in Ba Zi: The Specific Years Your Chart Points To', category: 'life-areas', primaryKeyword: 'bazi marriage timing', secondaryKeywords: ['when will i get married bazi', 'marriage year bazi', 'relationship timing four pillars'] },
  { slug: 'bazi-health-elements', title: 'Health and Ba Zi: What Your Elemental Balance Reveals About Wellbeing', category: 'life-areas', primaryKeyword: 'bazi health', secondaryKeywords: ['chinese medicine five elements health', 'bazi health analysis', 'elemental health'] },
  { slug: 'bazi-travel-timing', title: 'Travel and Ba Zi: The Directions and Times That Activate Your Luck', category: 'life-areas', primaryKeyword: 'bazi travel luck', secondaryKeywords: ['auspicious travel direction bazi', 'travel timing four pillars'] },

  // 2025-2026 Forecasts
  { slug: 'year-yi-si-2025', title: '2025 Yi Si Year (乙巳): What the Wood Snake Year Means for Your Chart', category: 'annual-forecasts', primaryKeyword: '2025 bazi forecast', secondaryKeywords: ['yi si year 2025', 'wood snake year 2025', '乙巳年 meaning'] },
  { slug: 'yi-si-by-day-master', title: '2025 Yi Si Year Forecast by Day Master: All 10 Types', category: 'annual-forecasts', primaryKeyword: '2025 bazi by day master', secondaryKeywords: ['2025 bazi prediction', 'wood snake year day master', '2025 four pillars forecast'] },
  { slug: 'year-bing-wu-2026', title: '2026 Bing Wu Year (丙午): What the Fire Horse Year Means for Your Ba Zi', category: 'annual-forecasts', primaryKeyword: '2026 bazi forecast', secondaryKeywords: ['bing wu year 2026', 'fire horse year 2026', '丙午年'] },

  // Practical Guides
  { slug: 'how-to-calculate-bazi', title: 'How to Calculate Your Ba Zi Chart: Step-by-Step Guide', category: 'practical', primaryKeyword: 'how to calculate bazi', secondaryKeywords: ['bazi calculator', 'four pillars calculator', 'calculate four pillars of destiny'] },
  { slug: 'bazi-without-birth-time', title: 'Reading Ba Zi Without Birth Time: What You Can and Cannot Know', category: 'practical', primaryKeyword: 'bazi without birth time', secondaryKeywords: ['no birth time bazi', 'unknown birth time astrology', 'bazi birth time unknown'] },
  { slug: 'find-your-favorable-element', title: 'How to Find Your Favorable Element in Ba Zi', category: 'practical', primaryKeyword: 'bazi favorable element', secondaryKeywords: ['useful god bazi', 'yong shen', 'favorable element four pillars'] },
  { slug: 'bazi-for-beginners', title: 'Ba Zi for Beginners: Everything You Need to Know to Start', category: 'practical', primaryKeyword: 'bazi for beginners', secondaryKeywords: ['learn bazi', 'bazi introduction', 'start learning four pillars'] },
  { slug: 'using-bazi-for-decisions', title: 'Using Ba Zi to Time Major Life Decisions: A Practical Framework', category: 'practical', primaryKeyword: 'bazi for decision making', secondaryKeywords: ['timing decisions bazi', 'when to make big decisions', 'bazi practical guide'] },

  // Chinese Zodiac Deep Dives
  { slug: 'rat-bazi-traits', title: 'Rat Year (子年) in Ba Zi: Traits, Timing, and Compatible Signs', category: 'chinese-zodiac', primaryKeyword: 'rat year bazi', secondaryKeywords: ['子年 meaning', 'rat zodiac bazi', 'year of the rat destiny'] },
  { slug: 'ox-bazi-traits', title: 'Ox Year (丑年) in Ba Zi: The Earth Pillar\'s Influence', category: 'chinese-zodiac', primaryKeyword: 'ox year bazi', secondaryKeywords: ['丑年 meaning', 'ox zodiac bazi'] },
  { slug: 'tiger-bazi-traits', title: 'Tiger Year (寅年) in Ba Zi: Wood Power and Bold Initiation', category: 'chinese-zodiac', primaryKeyword: 'tiger year bazi', secondaryKeywords: ['寅年 meaning', 'year of tiger bazi destiny'] },
  { slug: 'dragon-bazi-traits', title: 'Dragon Year (辰年) in Ba Zi: The Storehouse of Heaven\'s Power', category: 'chinese-zodiac', primaryKeyword: 'dragon year bazi', secondaryKeywords: ['辰年 meaning', 'year of the dragon bazi'] },

  // Comparison Articles
  { slug: 'bazi-vs-vedic-jyotish', title: 'Ba Zi vs Vedic Jyotish: Two Eastern Destiny Systems Compared', category: 'comparisons', primaryKeyword: 'bazi vs vedic astrology', secondaryKeywords: ['chinese astrology vs indian astrology', 'four pillars vs jyotish'] },
  { slug: 'bazi-vs-zi-wei-dou-shu', title: 'Ba Zi vs Zi Wei Dou Shu (紫微斗數): Which System Is Right for You?', category: 'comparisons', primaryKeyword: 'bazi vs zi wei dou shu', secondaryKeywords: ['four pillars vs purple star astrology', 'chinese destiny systems'] },
  { slug: 'sun-sign-vs-day-master', title: 'Sun Sign vs Day Master: Western vs Eastern Self-Identity', category: 'comparisons', primaryKeyword: 'sun sign vs day master', secondaryKeywords: ['sun sign astrology', 'bazi day master comparison', 'western eastern self'] },

  // Oracle and AI
  { slug: 'ai-destiny-reading', title: 'AI Destiny Reading: How OraDao\'s Oracle Synthesizes 5,000 Years of Wisdom', category: 'oracle-ai', primaryKeyword: 'ai astrology reading', secondaryKeywords: ['ai ba zi reading', 'artificial intelligence astrology', 'ai destiny oracle'] },
  { slug: 'oracle-chat-vs-human-reader', title: 'AI Oracle vs Human Ba Zi Master: Honest Comparison', category: 'oracle-ai', primaryKeyword: 'ai astrology vs human reader', secondaryKeywords: ['ai ba zi vs master', 'oracle chat bazi', 'ai vs human astrologer'] },
];

export const CATEGORIES = [
  { slug: 'ba-zi-basics', name: 'Ba Zi Basics', description: 'Foundational concepts of the Four Pillars system' },
  { slug: 'ba-zi-advanced', name: 'Ba Zi Advanced', description: 'Deep dives into advanced Ba Zi analysis' },
  { slug: 'western-astrology', name: 'Western Astrology', description: 'Natal charts, transits, and Western timing methods' },
  { slug: 'east-west-fusion', name: 'East × West Fusion', description: 'Where Ba Zi and Western astrology meet' },
  { slug: 'day-masters', name: 'Day Master Profiles', description: 'Complete guides for all 10 Day Master types' },
  { slug: 'life-areas', name: 'Life Areas', description: 'Career, wealth, relationships, health, and travel' },
  { slug: 'annual-forecasts', name: 'Annual Forecasts', description: 'Year-by-year destiny intelligence' },
  { slug: 'practical', name: 'Practical Guides', description: 'How-to guides for applying destiny intelligence' },
  { slug: 'chinese-zodiac', name: 'Chinese Zodiac', description: 'The 12 animal signs in Ba Zi context' },
  { slug: 'comparisons', name: 'Comparisons', description: 'How different systems relate to each other' },
  { slug: 'oracle-ai', name: 'Oracle & AI', description: 'The fusion of ancient wisdom and modern technology' },
];
