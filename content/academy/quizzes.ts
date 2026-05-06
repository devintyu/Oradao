export interface StandaloneQuiz {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  resultType: string; // what the result reveals
  questions: {
    id: string;
    text: string;
    options: { value: string; label: string }[];
  }[];
  results: Record<string, { title: string; subtitle: string; description: string; cta: string }>;
}

export const STANDALONE_QUIZZES: StandaloneQuiz[] = [
  {
    slug: 'day-master',
    title: 'What Is Your Day Master Element?',
    subtitle: 'Discover your core elemental identity in Ba Zi',
    description: 'Eight questions about your natural tendencies will reveal your likely Day Master element — the foundation of your entire Ba Zi destiny chart.',
    estimatedMinutes: 3,
    resultType: 'element',
    questions: [
      {
        id: 'q1',
        text: 'When you face a difficult decision, your first instinct is to:',
        options: [
          { value: 'wood', label: 'Stand firm on your principles, even if it costs you' },
          { value: 'fire', label: 'Trust your gut feeling and act quickly' },
          { value: 'earth', label: 'Take time to gather all the information before deciding' },
          { value: 'metal', label: 'Cut through the noise and make the hard call decisively' },
          { value: 'water', label: 'Adapt your approach based on what the situation actually needs' },
        ],
      },
      {
        id: 'q2',
        text: 'People who know you well would most likely describe you as:',
        options: [
          { value: 'wood', label: 'Principled and visionary, sometimes too stubborn' },
          { value: 'fire', label: 'Warm and inspiring, sometimes scattered' },
          { value: 'earth', label: 'Reliable and nurturing, sometimes a worrier' },
          { value: 'metal', label: 'Precise and direct, sometimes too blunt' },
          { value: 'water', label: 'Intelligent and adaptable, sometimes hard to pin down' },
        ],
      },
      {
        id: 'q3',
        text: 'Your greatest professional strength is:',
        options: [
          { value: 'wood', label: 'Long-term vision and the ability to build something that lasts' },
          { value: 'fire', label: 'Inspiring and energizing the people around you' },
          { value: 'earth', label: 'Creating stable, nurturing environments where others thrive' },
          { value: 'metal', label: 'Making precise decisions that cut through ambiguity' },
          { value: 'water', label: 'Seeing patterns and finding paths others miss' },
        ],
      },
      {
        id: 'q4',
        text: 'When you are most depleted, you tend to:',
        options: [
          { value: 'wood', label: 'Become rigidly stuck in your position, unable to adapt' },
          { value: 'fire', label: 'Burn out trying to do everything for everyone' },
          { value: 'earth', label: 'Spiral into overthinking and worry' },
          { value: 'metal', label: 'Become harsh and critical, including toward yourself' },
          { value: 'water', label: 'Withdraw and isolate, unable to surface' },
        ],
      },
      {
        id: 'q5',
        text: 'Your relationship with money is best described as:',
        options: [
          { value: 'wood', label: 'Slow and steady — I build wealth through long-term thinking' },
          { value: 'fire', label: 'Generous — I earn well but it flows back out freely' },
          { value: 'earth', label: 'Careful — I prioritize stability and practical accumulation' },
          { value: 'metal', label: 'Disciplined — I manage finances with precision' },
          { value: 'water', label: 'Strategic — I see multiple paths and use all of them' },
        ],
      },
      {
        id: 'q6',
        text: 'In a new social situation, you typically:',
        options: [
          { value: 'wood', label: 'Present yourself with quiet confidence and clear values' },
          { value: 'fire', label: 'Light up the room — people gravitate to your warmth' },
          { value: 'earth', label: 'Make everyone feel welcome and cared for' },
          { value: 'metal', label: 'Observe carefully before engaging, then engage precisely' },
          { value: 'water', label: 'Read the room deeply and adapt your approach accordingly' },
        ],
      },
      {
        id: 'q7',
        text: 'The feedback you receive most often is:',
        options: [
          { value: 'wood', label: '"You need to be more flexible / open to other views"' },
          { value: 'fire', label: '"You need to slow down and follow through"' },
          { value: 'earth', label: '"You need to stop worrying so much / trust yourself"' },
          { value: 'metal', label: '"You need to be kinder / consider others\' feelings more"' },
          { value: 'water', label: '"You need to commit / stop changing direction"' },
        ],
      },
      {
        id: 'q8',
        text: 'Your deepest motivation in life is:',
        options: [
          { value: 'wood', label: 'To grow into my full potential and leave a lasting legacy' },
          { value: 'fire', label: 'To inspire and connect — to make others feel alive' },
          { value: 'earth', label: 'To create a stable, nurturing world for the people I love' },
          { value: 'metal', label: 'To achieve excellence and live by an uncompromising standard' },
          { value: 'water', label: 'To understand the deep patterns of life and act with wisdom' },
        ],
      },
    ],
    results: {
      wood: {
        title: 'Wood Element — 木',
        subtitle: 'The Principled Visionary',
        description: 'Your Day Master is likely Wood (甲木 Yang Wood or 乙木 Yin Wood). You carry the energy of upward growth — principled, persistent, and naturally visionary. Your greatest strength is your ability to build lasting things through integrity and long-term thinking. Your challenge is learning to bend without breaking when circumstances demand flexibility. Wood people are natural leaders who inspire through substance rather than spectacle.',
        cta: 'Discover your exact Day Master (Yang or Yin Wood) with your free OraDao chart →',
      },
      fire: {
        title: 'Fire Element — 火',
        subtitle: 'The Radiant Inspirer',
        description: 'Your Day Master is likely Fire (丙火 Yang Fire or 丁火 Yin Fire). You carry the warmth and illumination of the flame — naturally charismatic, generous, and inspiring. Your greatest gift is your ability to bring people together and make others feel seen and alive. Your challenge is learning to sustain your fire without burning out. Fire people are natural communicators and leaders who light up whatever space they enter.',
        cta: 'Find out if you are Sun Fire (丙) or Candle Fire (丁) with your free OraDao reading →',
      },
      earth: {
        title: 'Earth Element — 土',
        subtitle: 'The Reliable Nurturer',
        description: 'Your Day Master is likely Earth (戊土 Yang Earth or 己土 Yin Earth). You carry the energy of stability, nourishment, and reliable foundation. Your greatest gift is your ability to create environments where others feel safe and supported. Your challenge is learning to trust without overthinking and to nurture yourself as well as others. Earth people are the foundation that others build upon.',
        cta: 'Discover whether you are Mountain Earth (戊) or Fertile Field (己) with your free OraDao chart →',
      },
      metal: {
        title: 'Metal Element — 金',
        subtitle: 'The Precise Achiever',
        description: 'Your Day Master is likely Metal (庚金 Yang Metal or 辛金 Yin Metal). You carry the energy of refinement, precision, and principled decisiveness. Your greatest gift is your ability to cut through confusion and make the hard decisions others avoid. Your challenge is developing the warmth and compassion that prevents your precision from becoming harshness. Metal people achieve through discipline and uncompromising standards.',
        cta: 'Find out if you are Sword Metal (庚) or Jewel Metal (辛) with your free OraDao reading →',
      },
      water: {
        title: 'Water Element — 水',
        subtitle: 'The Deep Intelligence',
        description: 'Your Day Master is likely Water (壬水 Yang Water or 癸水 Yin Water). You carry the deep intelligence of flowing water — adaptive, strategic, and perceptive in ways others find remarkable. Your greatest gift is your ability to see patterns and find paths that others miss entirely. Your challenge is developing the commitment and groundedness to direct your intelligence toward sustained achievement. Water people are the most intellectually versatile of all Day Masters.',
        cta: 'Find out if you are Ocean Water (壬) or Rain Water (癸) with your free OraDao chart →',
      },
    },
  },

  {
    slug: 'saturn-sign',
    title: 'What Is Your Saturn Lesson?',
    subtitle: 'Discover your karmic challenge and life maturation theme',
    description: 'Five questions about your deepest challenges reveal the domain where Saturn is teaching you the most. Your Saturn sign is the area of life where mastery is hardest earned — and most deeply rewarding.',
    estimatedMinutes: 3,
    resultType: 'saturn',
    questions: [
      {
        id: 'q1',
        text: 'The challenge that has followed you most consistently through life is:',
        options: [
          { value: 'cardinal', label: 'Initiating things confidently without excessive self-doubt or recklessness' },
          { value: 'fixed', label: 'Building secure foundations without fear of losing everything' },
          { value: 'mutable', label: 'Committing to a direction without being scattered by too many options' },
          { value: 'angular', label: 'Balancing your needs with others\' needs in relationships and work' },
        ],
      },
      {
        id: 'q2',
        text: 'If you are honest with yourself, which area of life has required the MOST effort to develop?',
        options: [
          { value: 'fire', label: 'Courage, identity, and authentic self-expression' },
          { value: 'earth', label: 'Material security, self-worth, and practical stability' },
          { value: 'air', label: 'Communication, relationships, and intellectual contribution' },
          { value: 'water', label: 'Emotional depth, intimacy, and surrender to what you can\'t control' },
        ],
      },
      {
        id: 'q3',
        text: 'The recurring theme in your most difficult life periods has been:',
        options: [
          { value: 'authority', label: 'Conflicts with authority figures, or feeling you lack legitimate authority' },
          { value: 'relationship', label: 'Challenges in committed partnerships and finding balance with others' },
          { value: 'security', label: 'Financial instability or chronic feelings of not having enough' },
          { value: 'identity', label: 'Uncertainty about who you really are and what you really want' },
        ],
      },
      {
        id: 'q4',
        text: 'The most profound personal transformation in your life came through:',
        options: [
          { value: 'structure', label: 'Taking real responsibility and building disciplined structures' },
          { value: 'release', label: 'Letting go of something that felt essential to your security' },
          { value: 'service', label: 'Dedicating yourself to work that truly served others' },
          { value: 'depth', label: 'Confronting something deep and hidden within yourself' },
        ],
      },
      {
        id: 'q5',
        text: 'The compliment that has felt most meaningful to you is:',
        options: [
          { value: 'capricorn', label: '"You\'ve built something real and lasting"' },
          { value: 'libra', label: '"You bring fairness and genuine wisdom to relationships"' },
          { value: 'scorpio', label: '"You have a depth and authenticity that most people never reach"' },
          { value: 'aries', label: '"You act with real courage and genuine conviction"' },
        ],
      },
    ],
    results: {
      structure: {
        title: 'Saturn in Capricorn / Saturn in the 10th House Theme',
        subtitle: 'The Mastery of Authentic Authority',
        description: 'Your Saturn lesson is about building real authority — not borrowed status or inherited position, but earned mastery and genuine leadership. The recurring challenge: achieving success that feels hollow unless it\'s built on authentic foundations. The gift of mastering this lesson: a depth of authority that others immediately sense and respect. Many with this Saturn lesson build their greatest achievements after age 35, when the discipline finally aligns with genuine purpose.',
        cta: 'See how your Saturn placement aligns with your Ba Zi Da Yun timing →',
      },
      release: {
        title: 'Saturn in Scorpio / Saturn in the 8th House Theme',
        subtitle: 'The Mastery of Transformation',
        description: 'Your Saturn lesson is about learning to release control — over outcomes, over others, over the need to be the one who holds everything together. The recurring challenge: clinging to what should be released, or transforming yourself reluctantly rather than willingly. The gift of mastering this lesson: extraordinary depth and the ability to guide others through transformation because you have navigated it yourself with full consciousness.',
        cta: 'See how your Saturn placement aligns with your Ba Zitiming →',
      },
      service: {
        title: 'Saturn in Virgo / Saturn in the 6th House Theme',
        subtitle: 'The Mastery of Meaningful Service',
        description: 'Your Saturn lesson is about finding the form of service that is neither martyrdom nor mere efficiency, but genuine skilled contribution. The recurring challenge: perfectionism that blocks action, or service that depletes rather than fulfills. The gift: a standard of precision and care that becomes the basis of genuine mastery — expertise earned through diligent practice.',
        cta: 'See how your Saturn placement aligns with your Ba Zi timing →',
      },
      depth: {
        title: 'Saturn in Pisces / Saturn in the 12th House Theme',
        subtitle: 'The Mastery of Disciplined Spirituality',
        description: 'Your Saturn lesson is about developing a real relationship with the invisible, the spiritual, and the transcendent — without losing yourself in illusion or escapism. The recurring challenge: the boundary between spiritual surrender and avoidance of real life. The gift of mastering this lesson: a grounded spiritual authority that can hold both the mystical and the practical without collapsing either.',
        cta: 'See how your Saturn placement aligns with your Ba Zi timing →',
      },
    },
  },

  {
    slug: 'north-node',
    title: 'North Node Compass: What Is Your Soul\'s Mission?',
    subtitle: 'Six questions reveal the direction your soul is growing',
    description: 'Your North Node points toward the qualities you are developing in this lifetime — unfamiliar, challenging, and deeply fulfilling when embraced. These questions help identify your growth direction.',
    estimatedMinutes: 3,
    resultType: 'nodal',
    questions: [
      {
        id: 'q1',
        text: 'Which of these feels most UNCOMFORTABLE but also most meaningful when you do manage it?',
        options: [
          { value: 'aries', label: 'Acting decisively on my own instincts without seeking consensus first' },
          { value: 'leo', label: 'Being truly seen — sharing my creative work or receiving genuine appreciation' },
          { value: 'sagittarius', label: 'Committing to a philosophy or belief and standing behind it publicly' },
          { value: 'aquarius', label: 'Contributing to something larger than my personal life' },
        ],
      },
      {
        id: 'q2',
        text: 'Which pattern do you find yourself falling into too easily (your comfort zone)?',
        options: [
          { value: 'libra_south', label: 'Seeking harmony at all costs — deferring to others to avoid conflict' },
          { value: 'aquarius_south', label: 'Hiding behind groups, causes, or ideas rather than personal expression' },
          { value: 'gemini_south', label: 'Gathering more information rather than committing to what I know' },
          { value: 'leo_south', label: 'Performing and seeking attention rather than genuinely serving' },
        ],
      },
      {
        id: 'q3',
        text: 'The type of achievement that would feel most deeply fulfilling (even if terrifying to pursue):',
        options: [
          { value: 'capricorn', label: 'Building something that outlasts me — a lasting structure or legacy' },
          { value: 'scorpio', label: 'Going deep enough into transformation that I come out genuinely changed' },
          { value: 'pisces', label: 'Truly helping someone else — without agenda, without recognition' },
          { value: 'taurus', label: 'Creating a genuinely stable, beautiful, and nourishing life for myself' },
        ],
      },
      {
        id: 'q4',
        text: 'What do you feel you are most "supposed to" do in this life — even though it scares you?',
        options: [
          { value: 'aries', label: 'Lead and initiate — stop waiting for permission or consensus' },
          { value: 'cancer', label: 'Create a real home — emotional depth, family, genuine belonging' },
          { value: 'virgo', label: 'Master something — develop real skill and serve through precision' },
          { value: 'libra', label: 'Learn true partnership — give as much as you receive' },
        ],
      },
      {
        id: 'q5',
        text: 'The theme that keeps appearing in your most meaningful experiences:',
        options: [
          { value: 'fire', label: 'Courage, inspiration, and taking the bold path' },
          { value: 'earth', label: 'Grounding, building, and creating lasting practical value' },
          { value: 'air', label: 'Connection, communication, and the exchange of ideas' },
          { value: 'water', label: 'Depth, healing, and the transformation of what is painful into wisdom' },
        ],
      },
      {
        id: 'q6',
        text: 'You feel most alive when you are:',
        options: [
          { value: 'north_fire', label: 'Leading, creating, or inspiring — in the spotlight doing something bold' },
          { value: 'north_earth', label: 'Building something real, tangible, and lasting' },
          { value: 'north_air', label: 'Connecting ideas and people, communicating what matters' },
          { value: 'north_water', label: 'Going deep — into a relationship, a practice, or a mystery' },
        ],
      },
    ],
    results: {
      north_fire: {
        title: 'North Node in a Fire Sign (Aries, Leo, or Sagittarius)',
        subtitle: 'Soul Directive: Courage, Expression, and Bold Initiative',
        description: 'Your soul is growing toward fire qualities: individual courage (Aries North Node), creative self-expression and authentic leadership (Leo North Node), or philosophical commitment and expanded horizons (Sagittarius North Node). The South Node comfort zone you\'re moving away from is the opposite air sign quality — over-reliance on others\' opinions (Aries NN), hiding behind the group (Leo NN), or scattering attention across many ideas without committing to one (Sagittarius NN). The work: act before you feel ready. Lead before you feel qualified. Express before you feel polished.',
        cta: 'See exactly how your North Node appears in your OraDao chart →',
      },
      north_earth: {
        title: 'North Node in an Earth Sign (Taurus, Virgo, or Capricorn)',
        subtitle: 'Soul Directive: Grounding, Mastery, and Tangible Creation',
        description: 'Your soul is growing toward earth qualities: simple, sensory security (Taurus North Node), precise skilled service (Virgo North Node), or earned authority through disciplined achievement (Capricorn North Node). Your South Node comfort zone is the opposite water sign — intensity and drama at the expense of simplicity (Taurus NN), spiritual bypass over practical engagement (Virgo NN), or emotional dependency over mature self-sufficiency (Capricorn NN). The work: build something real. Develop a skill. Create tangible value.',
        cta: 'See exactly how your North Node appears in your OraDao chart →',
      },
      north_air: {
        title: 'North Node in an Air Sign (Gemini, Libra, or Aquarius)',
        subtitle: 'Soul Directive: Connection, Communication, and Collective Contribution',
        description: 'Your soul is growing toward air qualities: curious local connection and communication (Gemini North Node), balanced genuine partnership (Libra North Node), or collective innovation and humanitarian contribution (Aquarius North Node). Your South Node comfort zone is the opposite fire sign — dogmatic certainty at the expense of curiosity (Gemini NN), individual will over cooperative partnership (Libra NN), or personal ego at the expense of collective good (Aquarius NN). The work: listen more. Partner genuinely. Contribute to something beyond yourself.',
        cta: 'See exactly how your North Node appears in your OraDao chart →',
      },
      north_water: {
        title: 'North Node in a Water Sign (Cancer, Scorpio, or Pisces)',
        subtitle: 'Soul Directive: Depth, Healing, and Emotional Authenticity',
        description: 'Your soul is growing toward water qualities: emotional belonging and family depth (Cancer North Node), transformative surrender and shared intimacy (Scorpio North Node), or compassionate spiritual dissolution (Pisces North Node). Your South Node comfort zone is the opposite earth sign — achievement at the expense of emotional connection (Cancer NN), security at the expense of transformation (Scorpio NN), or perfectionism at the expense of compassion (Pisces NN). The work: go deeper. Feel more. Let yourself be vulnerable.',
        cta: 'See exactly how your North Node appears in your OraDao chart →',
      },
    },
  },

  {
    slug: 'compatibility',
    title: 'Are You and Your Partner Destiny Compatible?',
    subtitle: 'A preliminary East-West compatibility reading',
    description: 'Ten questions about your relationship dynamics reveal the elemental patterns at play between you and your partner. This is a preliminary reading — the full Ba Zi compatibility report analyzes your complete charts.',
    estimatedMinutes: 4,
    resultType: 'compatibility',
    questions: [
      {
        id: 'q1',
        text: 'When you and your partner disagree, the dynamic is most often:',
        options: [
          { value: 'generating', label: 'One of us calms the other down — there\'s a natural nurturing flow' },
          { value: 'controlling', label: 'We challenge each other — sometimes productively, sometimes destructively' },
          { value: 'same', label: 'We see the world so similarly it\'s almost eerie — same strengths, same blind spots' },
          { value: 'complex', label: 'It shifts — sometimes harmonious, sometimes intense' },
        ],
      },
      {
        id: 'q2',
        text: 'The energy exchange in your relationship is:',
        options: [
          { value: 'balanced', label: 'Roughly equal — we both give and receive in similar amounts' },
          { value: 'asymmetric_give', label: 'I tend to give more energy/support in the relationship' },
          { value: 'asymmetric_receive', label: 'My partner tends to give more energy/support' },
          { value: 'volatile', label: 'It shifts dramatically — sometimes one, sometimes the other' },
        ],
      },
      {
        id: 'q3',
        text: 'What first attracted you to your partner was:',
        options: [
          { value: 'warmth', label: 'Their warmth and the way they made me feel seen and valued' },
          { value: 'depth', label: 'Something mysterious and deep — I felt I\'d never reach the bottom' },
          { value: 'challenge', label: 'Their confidence and the way they challenged my thinking' },
          { value: 'stability', label: 'Their groundedness — they made me feel like everything would be okay' },
          { value: 'recognition', label: 'A sense of being known — they understood me immediately' },
        ],
      },
      {
        id: 'q4',
        text: 'The primary tension in your relationship comes from:',
        options: [
          { value: 'pace', label: 'Different speeds — one of us moves faster, the other needs more time' },
          { value: 'expression', label: 'Different emotional styles — one is more expressive, one more contained' },
          { value: 'direction', label: 'Different life visions — we want different things long-term' },
          { value: 'resources', label: 'Different relationships with money, space, or energy' },
        ],
      },
      {
        id: 'q5',
        text: 'When your partner is going through a difficult time, you:',
        options: [
          { value: 'fire_water', label: 'Feel their pain deeply — sometimes more intensely than they do' },
          { value: 'wood_earth', label: 'Shift naturally into support mode — giving practical and emotional help' },
          { value: 'metal_water', label: 'Analyze the situation and offer strategic perspective' },
          { value: 'earth_fire', label: 'Bring warmth and lightness to lift them out of it' },
        ],
      },
      {
        id: 'q6',
        text: 'Your relationship is most alive when:',
        options: [
          { value: 'creative', label: 'You\'re creating something together — projects, adventures, shared visions' },
          { value: 'deep', label: 'You\'re having deeply honest conversations no one else gets to hear' },
          { value: 'playful', label: 'You\'re completely relaxed together — no performance, just being' },
          { value: 'growing', label: 'You\'re both challenging each other to be better versions of yourselves' },
        ],
      },
      {
        id: 'q7',
        text: 'Looking back at your relationship, the pattern that appears most clearly is:',
        options: [
          { value: 'harmony', label: 'Consistent ease — we handle challenges without significant damage' },
          { value: 'growth', label: 'We\'ve both changed significantly because of each other' },
          { value: 'tension', label: 'High highs and difficult lows — rarely neutral' },
          { value: 'stability', label: 'Deep reliability — not always exciting, but always trustworthy' },
        ],
      },
      {
        id: 'q8',
        text: 'The quality your partner has that you most admire and also sometimes find challenging:',
        options: [
          { value: 'fire_quality', label: 'Their passionate intensity — inspiring and sometimes overwhelming' },
          { value: 'earth_quality', label: 'Their steady reliability — grounding and sometimes too cautious' },
          { value: 'metal_quality', label: 'Their principled precision — clarifying and sometimes harsh' },
          { value: 'water_quality', label: 'Their fluid intelligence — fascinating and sometimes elusive' },
          { value: 'wood_quality', label: 'Their principled vision — inspiring and sometimes inflexible' },
        ],
      },
      {
        id: 'q9',
        text: 'If you had to describe the elemental dynamic of your relationship in one phrase:',
        options: [
          { value: 'fire_water_dynamic', label: '"Fire and water" — magnetic opposites, always transforming each other' },
          { value: 'wood_fire_dynamic', label: '"Growing together" — one feeds the other\'s light' },
          { value: 'same_element', label: '"Two of a kind" — deeply understood, completely mirrored' },
          { value: 'earth_dynamic', label: '"Solid ground" — stable, sustaining, built for the long term' },
        ],
      },
      {
        id: 'q10',
        text: 'What would most improve your relationship right now:',
        options: [
          { value: 'understanding', label: 'Deeper understanding of why we react the way we do to each other' },
          { value: 'timing', label: 'Knowing when our best and most challenging periods will be' },
          { value: 'purpose', label: 'Clarity on whether we\'re meant to go the distance together' },
          { value: 'practical', label: 'Practical guidance on how to navigate our specific dynamic' },
        ],
      },
    ],
    results: {
      generating: {
        title: 'A Generating Pair — Natural Nurturance',
        subtitle: 'One of you naturally feeds the other\'s growth',
        description: 'Your relationship shows the hallmarks of a generating elemental pair — one person\'s nature naturally nourishes and supports the other\'s expression. This creates a deep sense of comfort and ease, and often a feeling that you were "meant" to find each other. The gift: genuine support flows naturally. The challenge: the nurturing can become asymmetrical over time if both partners don\'t actively maintain reciprocity. The Ba Zi compatibility report would reveal exactly which elements are in this generating relationship and what it means for your long-term arc together.',
        cta: 'Get the full Ba Zi compatibility report for you and your partner →',
      },
      controlling: {
        title: 'A Controlling Pair — Magnetic Tension',
        subtitle: 'You challenge and transform each other',
        description: 'Your relationship shows the signs of a controlling elemental pair — your energies are in productive (or sometimes unproductive) tension. This creates the most magnetically attractive relationships: opposites that challenge each other\'s fundamental nature and catalyze profound growth. The gift: you bring out each other\'s depths in ways no comfortable relationship could. The challenge: the friction must be consciously directed — toward growth rather than erosion. The full Ba Zi compatibility report reveals exactly which elements are in tension and how to direct the friction productively.',
        cta: 'Get the full Ba Zi compatibility report for you and your partner →',
      },
      same: {
        title: 'A Mirror Relationship — Deep Recognition',
        subtitle: 'You see yourselves clearly in each other',
        description: 'Your relationship shows the hallmarks of same-element resonance — you understand each other with unusual depth because you are, at the elemental level, the same. The gift: being genuinely known without explanation. The challenge: you share the same blind spots, face similar fears, and compete for similar resources. The full Ba Zi report would reveal the exact element of this mirror resonance and how to support each other\'s growth rather than reinforcing each other\'s limitations.',
        cta: 'Get the full Ba Zi compatibility report for you and your partner →',
      },
      complex: {
        title: 'A Complex Pattern — Multiple Dynamics',
        subtitle: 'Your charts interact in layered and nuanced ways',
        description: 'Your relationship doesn\'t fit a simple elemental category — it shows multiple dynamics operating simultaneously. This is actually the most common pattern in genuine long-term relationships: different aspects of the two charts interact differently, creating a rich tapestry of mutual support, challenge, and transformation. The full Ba Zi compatibility report is particularly valuable for relationships like yours — it traces each of these dynamics individually and shows how they interact over time.',
        cta: 'Get the full Ba Zi compatibility report for you and your partner →',
      },
    },
  },

  {
    slug: 'da-yun-phase',
    title: 'Which Da Yun Phase Are You In?',
    subtitle: 'Six questions reveal your current ten-year destiny cycle theme',
    description: 'The Da Yun (大運) determines the elemental environment of your current decade. These questions reveal which of the eight Da Yun themes most characterizes your current life phase.',
    estimatedMinutes: 3,
    resultType: 'da-yun',
    questions: [
      {
        id: 'q1',
        text: 'How would you describe your current relationship with money and resources?',
        options: [
          { value: 'wealth', label: 'Opportunities are appearing — financial growth feels more accessible than before' },
          { value: 'resource', label: 'I\'m being supported — help, mentorship, and backing are arriving' },
          { value: 'officer', label: 'I\'m under pressure to perform — accountability and responsibility are heavy' },
          { value: 'friend', label: 'My social world is expanding — new peers and collaborators are arriving' },
          { value: 'output', label: 'I\'m in creative output mode — producing, expressing, contributing' },
          { value: 'challenge', label: 'Obstacles are appearing — I\'m having to fight for what I want' },
        ],
      },
      {
        id: 'q2',
        text: 'The theme of this period of your life is best described as:',
        options: [
          { value: 'building', label: 'Construction — I\'m building something that didn\'t exist before' },
          { value: 'consolidating', label: 'Consolidation — I\'m integrating gains from previous periods' },
          { value: 'testing', label: 'Testing — I\'m being tested to see if I\'m ready for the next level' },
          { value: 'expanding', label: 'Expansion — things are growing, sometimes faster than I can manage' },
          { value: 'releasing', label: 'Release — I\'m letting go of what no longer serves' },
          { value: 'resting', label: 'Restoration — I\'m recovering and refueling for what comes next' },
        ],
      },
      {
        id: 'q3',
        text: 'Your relationship with authority (bosses, institutions, rules) right now is:',
        options: [
          { value: 'officer_strong', label: 'I\'m being given real authority and responsibility — or feeling its full weight' },
          { value: 'rebel', label: 'I\'m in conflict with authority — feeling the need to do things my own way' },
          { value: 'neutral', label: 'Authority figures are largely neutral or absent in my life right now' },
          { value: 'supported', label: 'Authority figures are actively supporting and mentoring me' },
        ],
      },
      {
        id: 'q4',
        text: 'Looking at the past 2-3 years, the most accurate description is:',
        options: [
          { value: 'wealth_da_yun', label: 'Financial activation — money, opportunities, and resources have moved significantly' },
          { value: 'resource_da_yun', label: 'Support and wisdom — I\'ve received unusual backing and guidance' },
          { value: 'career_da_yun', label: 'Career pressure and achievement — professional demands have intensified' },
          { value: 'relationship_da_yun', label: 'Relationship changes — key partnerships have formed or transformed' },
          { value: 'identity_da_yun', label: 'Identity shift — I\'m in a fundamental redefinition of who I am' },
        ],
      },
      {
        id: 'q5',
        text: 'The kind of support that is most available to you right now is:',
        options: [
          { value: 'peer', label: 'Peer support — people at my level who understand my challenges' },
          { value: 'mentor', label: 'Mentor support — people more experienced who are guiding me' },
          { value: 'financial', label: 'Financial or material support — resources are flowing toward me' },
          { value: 'recognition', label: 'Recognition support — my work is being seen and validated' },
          { value: 'minimal', label: 'Minimal external support — I\'m largely operating independently' },
        ],
      },
      {
        id: 'q6',
        text: 'When you imagine the next 3-5 years, you feel most called to:',
        options: [
          { value: 'achieve', label: 'Achieve something significant — a major milestone or goal' },
          { value: 'build', label: 'Build something lasting — a business, relationship, or body of work' },
          { value: 'deepen', label: 'Deepen — go into something more fully rather than expanding outward' },
          { value: 'recover', label: 'Recover and restore — get strong before the next push' },
          { value: 'contribute', label: 'Contribute — find meaningful ways to serve something larger than myself' },
        ],
      },
    ],
    results: {
      wealth: {
        title: 'Wealth Da Yun Phase (財運大運)',
        subtitle: 'Financial activation and resource expansion',
        description: 'Your current period shows the characteristics of a Wealth Da Yun — when the element your Day Master controls arrives strongly. This is a period of financial opportunity, resource expansion, and the activation of your earning potential. The key: your Day Master must be strong enough to grasp and hold the wealth that\'s available. If you feel like money is appearing but not staying, it may indicate that Day Master strengthening (through its Resource element) is needed before wealth can consolidate. The Oracle\'s full chart reading confirms whether this is a peak wealth period for your specific Day Master.',
        cta: 'Confirm your exact Da Yun phase with your Ba Zi chart →',
      },
      resource: {
        title: 'Resource Da Yun Phase (印運大運)',
        subtitle: 'Support, wisdom, and preparation period',
        description: 'Your current period shows the characteristics of a Resource Da Yun — when the element that produces and supports your Day Master arrives. This is a period of being supported: mentors appearing, wisdom accumulating, energy being restored. It often feels less externally dramatic than Wealth or Career Da Yuns, but it is foundational — the Resource Da Yun prepares the Day Master for the wealth and achievement cycles that follow. If you\'ve been feeling like this is a time of preparation rather than peak achievement, you may be right: the Resource Da Yun is the rest and restoration that makes everything else possible.',
        cta: 'Confirm your exact Da Yun phase with your Ba Zi chart →',
      },
      career: {
        title: 'Officer Da Yun Phase (官運大運)',
        subtitle: 'Achievement pressure and career activation',
        description: 'Your current period shows the characteristics of an Officer Da Yun — when the element that controls your Day Master arrives. For a strong Day Master, this is a period of professional achievement, recognition, and authority. For a weaker Day Master, it can feel like excessive pressure and accountability without adequate support. The key question: is your Day Master strong enough to receive the Officer Star\'s discipline productively? The Oracle\'s full chart shows exactly how this Da Yun is interacting with your specific chart strength.',
        cta: 'Confirm your exact Da Yun phase with your Ba Zi chart →',
      },
      identity: {
        title: 'Friend/Rob Wealth Da Yun Phase (比劫大運)',
        subtitle: 'Social expansion and identity renegotiation',
        description: 'Your current period shows the characteristics of a Friend or Rob Wealth Da Yun — when elements of the same type as your Day Master arrive. This is a period of social expansion, peer connection, and identity renegotiation. New collaborators and peers arrive. Social networks expand. But there is also a risk: the same-element energy creates competition for resources, and "Rob Wealth" specifically indicates that wealth may be shared or temporarily reduced as the social network expands. The long-term benefit: the connections made during this period often create the foundation for the wealth activation that follows.',
        cta: 'Confirm your exact Da Yun phase with your Ba Zi chart →',
      },
    },
  },
];
