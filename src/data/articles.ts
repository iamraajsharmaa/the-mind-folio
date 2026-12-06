import {Article, ArticleCategory, ReaderReflection} from '../types/blog';

export const INSTAGRAM_URL = 'https://www.instagram.com/iam_raajsharmaa/';
export const INSTAGRAM_HANDLE = '@iam_raajsharmaa';
export const CONTACT_EMAIL = 'rajsharma76116@gmail.com';
export const WHATSAPP_NUMBER = '8595326853';
export const WHATSAPP_DISPLAY = '+91 8595326853';
export const WHATSAPP_BASE_URL = 'https://wa.me/918595326853';

export function buildWhatsAppUrl(message?: string): string {
  const trimmed = message?.trim();
  if (!trimmed) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(trimmed)}`;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_psychology_desk_1796559270817.jpg';
export const STUDIO_IMAGE_PATH = '/src/assets/images/author_studio_portrait_1796559273241.jpg';
export const AUTHOR_PORTRAIT_PATH = '/assets/aistudio/raaj_icon_cbae7500.jpeg';

export const CATEGORIES: ('All' | ArticleCategory)[] = [
  'All',
  'Cognitive Health',
  'Relationships',
  'Mindfulness',
  'Stress & Burnout',
];

export const ARTICLES: Article[] = [
  {
    id: 'quiet-attention',
    slug: 'architecture-of-quiet-attention',
    issueNumber: 'Essay 01',
    title: 'The Architecture of Quiet Attention',
    subtitle: 'Reclaiming cognitive depth in an era engineered for fragmented focus',
    category: 'Cognitive Health',
    publishedDate: 'November 2026',
    readingTimeMinutes: 7,
    featured: true,
    image: '/src/assets/images/article_cognitive_labyrinth_1796559272107.jpg',
    imageAlt: 'Matte black architectural stone arches and glass prisms illuminated by a sharp beam of crimson light',
    imageCaption: 'Fig. 1 — Selective attention isolates a single coherent signal from surrounding perceptual noise.',
    motifVariant: 'prism',
    excerpt:
      'When every waking pause is filled with micro-stimuli, the brain quietly loses its capacity for sustained inner synthesis. Restoring mental clarity begins by protecting unhurried cognitive space.',
    pullQuote:
      'Attention is not merely a spotlight we aim at tasks; it is the quiet material out of which our lived experience is constructed.',
    sections: [
      {
        heading: 'The hidden cost of continuous partial switching',
        paragraphs: [
          'Modern mental fatigue rarely stems from thinking too deeply about one difficult problem. More often, it grows out of rapid, micro-scale task switching—glancing between messages, headlines, and unfinished tabs dozens of times an hour. In cognitive psychology, each brief interruption leaves behind what Sophie Leroy termed attention residue: a lingering fragment of the previous context that silently taxes working memory long after you have moved on.',
          'Over weeks, this residue reshapes how stillness feels. Quiet moments begin to register not as restorative, but as faintly uncomfortable—an itch to check, refresh, or resolve something minor. Yet the prefrontal networks responsible for integrative reasoning, long-horizon planning, and emotional regulation depend directly on uninterrupted stretches of low-stimulation time.',
        ],
      },
      {
        heading: 'Designing cognitive friction for clarity',
        paragraphs: [
          'Rebuilding deep attention does not require abandoning modern tools or retreating to isolation. Instead, it asks for intentional friction—small environmental cues that signal to the nervous system when you are shifting from reactive scanning into deliberate thought. Putting a physical notebook beside your keyboard, silencing non-human notifications, or dedicating the first thirty minutes of the morning to reading rather than reacting creates immediate psychological relief.',
          'Notice how differently memory consolidates when you read a single long-form essay without opening another tab. Ideas connect across paragraphs rather than evaporating at the end of a scroll. That felt sense of mental spaciousness is not nostalgia; it is your executive network operating within its natural bandwidth.',
        ],
      },
    ],
    keyReflections: [
      'Attention residue persists for several minutes after even a brief check of a message or feed.',
      'Working memory recovers fastest when transitions between tasks include sixty seconds of visual rest.',
      'Protecting one unhurried block of single-threaded focus daily restores perceived mental agency.',
    ],
    citations: [
      'Leroy, S. (2009). Why is it so hard to do my work? The challenge of attention residue when switching between work tasks.',
      'Posner, M. I., & Petersen, S. E. (1990). The attention system of the human brain.',
    ],
  },
  {
    id: 'boundaries-and-tenderness',
    slug: 'why-boundaries-are-an-act-of-tenderness',
    issueNumber: 'Essay 02',
    title: 'Why Boundaries Are an Act of Tenderness',
    subtitle: 'Understanding emotional differentiation, attachment safety, and honest connection',
    category: 'Relationships',
    publishedDate: 'November 2026',
    readingTimeMinutes: 6,
    image: '/src/assets/images/article_relationships_mirror_1796559273952.jpg',
    imageAlt: 'Two dark handcrafted ceramic vessels resting side by side on rough black stone with subtle crimson window light',
    imageCaption: 'Fig. 2 — Differentiation allows two individuals to stand close without losing their distinct shape.',
    motifVariant: 'vessels',
    excerpt:
      'Many people avoid stating clear limits out of fear that firmness will feel cold. In reality, unspoken resentment erodes intimacy far faster than honest, grounded boundaries.',
    pullQuote:
      'Where there is no clear outline of where I end and you begin, warmth slowly turns into quiet exhaustion.',
    sections: [
      {
        heading: 'The confusion between closeness and fusion',
        paragraphs: [
          'Early relational conditioning often teaches us that love means absorbing another person’s emotional weather without hesitation. When someone we care about feels anxious or disappointed, our instinct may be to smooth the discomfort immediately—even at the cost of abandoning our own capacity or truth. Family systems theorist Murray Bowen described this pattern as low differentiation: the blurring of emotional boundaries between two people.',
          'At first, fusion can feel like devotion. Over time, however, the person who chronically over-accommodates begins to accumulate invisible debt. Warmth becomes performative, and small requests feel heavy because every "yes" carries unspoken strain.',
        ],
      },
      {
        heading: 'Speaking limits without hostility',
        paragraphs: [
          'A healthy boundary is not an accusation or a punishment; it is simple information about how you can stay present sustainably. Saying "I want to hear all of this, and I will have the energy to listen well after dinner" preserves both honesty and care. Notice the tone: calm, specific, and free of over-explaining.',
          'When relationships allow two adults to say no without guilt or retaliation, trust deepens rapidly. You no longer have to guess whether someone’s affection is genuine or reluctant—you know that when they show up, they are genuinely choosing to be there.',
        ],
      },
    ],
    keyReflections: [
      'Resentment is frequently a signal of an unvoiced boundary rather than a lack of care.',
      'Clear limits reduce ambiguity and lower attachment anxiety on both sides of a relationship.',
      'State what you can offer clearly instead of over-apologizing for what you cannot.',
    ],
    citations: [
      'Bowen, M. (1978). Family Therapy in Clinical Practice — Differentiation of Self.',
      'Bowlby, J. (1988). A Secure Base: Parent-Child Attachment and Healthy Human Development.',
    ],
  },
  {
    id: 'nervous-system-before-it-shouts',
    slug: 'listening-to-the-nervous-system',
    issueNumber: 'Essay 03',
    title: 'Listening to the Nervous System Before It Shouts',
    subtitle: 'Recognizing early somatic whispers of high-functioning burnout',
    category: 'Stress & Burnout',
    publishedDate: 'October 2026',
    readingTimeMinutes: 8,
    image: '/src/assets/images/article_burnout_candle_1796559272329.jpg',
    imageAlt: 'Brass candle holder, hourglass, and dark folded linen beside a quiet window in deep red and charcoal tones',
    imageCaption: 'Fig. 3 — Burnout rarely arrives overnight; it accumulates through neglected recovery intervals.',
    motifVariant: 'hourglass',
    excerpt:
      'High-functioning burnout wears the mask of competence. By learning to read subtle physical and emotional early-warning cues, we can intervene long before total depletion sets in.',
    pullQuote:
      'Exhaustion often speaks first in flatness—the subtle disappearance of curiosity long before the body collapses.',
    sections: [
      {
        heading: 'Why competent people miss the early stages',
        paragraphs: [
          'Burnout is commonly imagined as dramatic breakdown, yet in conscientious, capable adults it usually begins quietly. You still meet deadlines, reply thoughtfully, and keep commitments—yet ordinary pleasures feel oddly muted. Psychologists refer to the underlying physiological cost as allostatic load: the cumulative wear on stress-response systems that never fully power down.',
          'Because willpower can override fatigue for months, the mind rationalizes away early cues: jaw tension during emails, waking up at three in the morning rehearsing minor conversations, or feeling sudden irritability over small interruptions. These are not character flaws; they are autonomic status reports.',
        ],
      },
      {
        heading: 'Closing the stress cycle in daily increments',
        paragraphs: [
          'Rest is not the same as passive distraction. Scrolling on a sofa while mentally replaying work worries leaves the sympathetic nervous system still engaged. True recovery requires signaling completion to the body: unhurried walking without audio input, slow diaphragmatic exhales longer than your inhales, or an honest evening transition ritual that separates output from rest.',
          'When you treat subtle flatness as worthy of care—rather than waiting for crisis to earn permission to pause—resilience stops feeling like endurance and starts feeling like rhythm.',
        ],
      },
    ],
    keyReflections: [
      'Emotional numbness and loss of curiosity often precede physical exhaustion.',
      'Allostatic load drops when days contain deliberate physiological downshifts, not just screen breaks.',
      'Longer exhalations gently activate vagal calming pathways within two minutes.',
    ],
    citations: [
      'McEwen, B. S. (1998). Stress, adaptation, and disease: Allostasis and allostatic load.',
      'Maslach, C., & Leiter, M. P. (2016). Understanding the burnout experience.',
    ],
  },
  {
    id: 'stillness-beneath-rumination',
    slug: 'the-stillness-beneath-rumination',
    issueNumber: 'Essay 04',
    title: 'The Stillness Beneath Rumination',
    subtitle: 'Shifting from repetitive mental loops into grounded sensory presence',
    category: 'Mindfulness',
    publishedDate: 'October 2026',
    readingTimeMinutes: 5,
    image: '/src/assets/images/article_mindfulness_breath_1796559272728.jpg',
    imageAlt: 'Still dark water with calm concentric ripples reflecting a deep crimson twilight horizon',
    imageCaption: 'Fig. 4 — Observing a thought as an event in awareness reduces its urgency without forcing it away.',
    motifVariant: 'ripples',
    excerpt:
      'Rumination disguises itself as problem-solving, trapping us in circular rehearsal. Mindful awareness breaks the spell not by fighting thoughts, but by changing our relationship to them.',
    pullQuote:
      'You cannot argue a racing mind into quietness; you step back into the body and let the noise lose its audience.',
    sections: [
      {
        heading: 'Problem-solving versus repetitive brooding',
        paragraphs: [
          'Healthy reflection moves toward an insight or a next step and then rests. Rumination, by contrast, circles the same emotional pain point without generating new information. Research by Susan Nolen-Hoeksema demonstrated that repetitive brooding intensifies low mood precisely because it keeps threat circuits rehearsing past regrets or hypothetical futures.',
          'The trap is subtle: rumination feels productive because it looks like thinking. Yet after twenty minutes of replaying an awkward conversation, you rarely feel wiser—only more depleted.',
        ],
      },
      {
        heading: 'Cognitive defusion in everyday moments',
        paragraphs: [
          'Mindfulness in daily life is less about emptying the head and more about noticing the frame around a thought. Rather than merging with "Everything is falling apart," gently noting "I notice my mind is telling an urgent worst-case story right now" creates tiny breathing room between observer and narrative.',
          'Pairing that gentle label with three concrete physical sensations—warmth in your hands, weight of your feet on the floor, air moving across your collar—anchors attention back into direct reality where calm choices remain available.',
        ],
      },
    ],
    keyReflections: [
      'True reflection ends in clarity or action; rumination repeats the same loop with rising tension.',
      'Labeling thoughts as mental events ("I am having the thought that...") weakens emotional fusion.',
      'Sensory grounding pulls bandwidth away from the default mode network into present awareness.',
    ],
    citations: [
      'Nolen-Hoeksema, S. (2000). The role of rumination in depressive disorders and mixed anxiety.',
      'Hayes, S. C. (2004). Acceptance and Commitment Therapy and cognitive defusion.',
    ],
  },
  {
    id: 'script-of-people-pleasing',
    slug: 'hidden-script-of-people-pleasing',
    issueNumber: 'Essay 05',
    title: 'The Hidden Script of Everyday People-Pleasing',
    subtitle: 'Untangling hyper-attunement, conflict avoidance, and authentic presence',
    category: 'Relationships',
    publishedDate: 'September 2026',
    readingTimeMinutes: 6,
    imageAlt: 'Editorial geometric line art representing balanced personal identity and relational space',
    imageCaption: 'Fig. 5 — Genuine harmony grows out of self-respect rather than continuous self-erasure.',
    motifVariant: 'dialogue',
    excerpt:
      'What looks on the surface like easygoing generosity is often an old nervous-system strategy for keeping peace. Learning to tolerate mild discomfort unlocks deeper honesty.',
    pullQuote:
      'Peace purchased at the price of your own voice is never calm; it is merely quiet tension.',
    sections: [
      {
        heading: 'Hyper-attunement as an early safety reflex',
        paragraphs: [
          'Chronic people-pleasing rarely comes from vanity or weakness. For many adults, it began as remarkable social intelligence—learning early how to read subtle shifts in a room’s mood and smooth tension before conflict erupted. What protected connection in childhood can later become exhausting in adulthood when every minor preference is filtered through "Will this upset anyone?"',
          'Over years, this habit dims self-knowledge. When asked what you genuinely want for dinner, for a weekend, or for a career path, your mind checks everyone else’s expectations before consulting your own instincts.',
        ],
      },
      {
        heading: 'Practicing small, safe honesty',
        paragraphs: [
          'Unlearning the fawn reflex happens through micro-experiments rather than dramatic confrontations. Start in low-stakes moments: express a real preference on a small plan, pause five seconds before automatically volunteering for an extra task, or allow brief awkwardness to exist without rushing to rescue it.',
          'Each time you survive mild relational discomfort while remaining kind and honest, your nervous system updates an old belief: connection does not collapse when you take up honest space.',
        ],
      },
    ],
    keyReflections: [
      'People-pleasing is often a learned threat-mitigation habit rather than a personality trait.',
      'Pausing before saying yes interrupts automatic accommodation.',
      'Small honest preferences rebuild internal trust over time.',
    ],
    citations: [
      'Walker, P. (2013). Complex PTSD: The four trauma responses and fawning behavior.',
      'Neff, K. (2011). Self-Compassion: The Proven Power of Being Kind to Yourself.',
    ],
  },
  {
    id: 'mental-friction-and-clarity',
    slug: 'mental-friction-and-effortless-clarity',
    issueNumber: 'Essay 06',
    title: 'Mental Friction and the Myth of Effortless Clarity',
    subtitle: 'Why productive uncertainty is a natural stage of psychological growth',
    category: 'Cognitive Health',
    publishedDate: 'September 2026',
    readingTimeMinutes: 5,
    imageAlt: 'Minimalist crimson and obsidian editorial compass geometry symbolizing intellectual orientation',
    imageCaption: 'Fig. 6 — Cognitive clarity emerges through patient synthesis, not instant certainty.',
    motifVariant: 'compass',
    excerpt:
      'We are conditioned to treat hesitation or mental effort as a sign that something is wrong. Yet psychological maturity often requires staying thoughtfully present inside unresolved questions.',
    pullQuote:
      'Confusion is not the opposite of intelligence; often it is simply the mind reorganizing itself at a higher resolution.',
    sections: [
      {
        heading: 'Why our brains crave premature closure',
        paragraphs: [
          'Under stress, human cognition leans toward what psychologists call the need for cognitive closure—the urge to settle on any clear answer quickly rather than tolerate ambiguity. While decisive shortcuts help in emergencies, applying that same urgency to personal values, grief, or major life transitions produces brittle conclusions.',
          'When we rush to label a complex season as strictly good or bad, we miss the subtle emotional nuances that actually guide wise decisions.',
        ],
      },
      {
        heading: 'Holding questions without rushing the answer',
        paragraphs: [
          'Productive mental friction feels slow because older mental models are being updated with lived experience. Giving yourself permission to say "I do not have a tidy conclusion yet, and I am observing carefully" lowers internal pressure immediately.',
          'Write down the two competing truths you are holding on paper side by side. Looking at tension calmly outside your head transforms vague overwhelm into clear discernment.',
        ],
      },
    ],
    keyReflections: [
      'Premature certainty trades genuine insight for temporary relief from ambiguity.',
      'Externalizing complex dilemmas onto paper reduces working-memory overload.',
      'Patience with uncertainty strengthens long-term emotional judgment.',
    ],
    citations: [
      'Kruglanski, A. W., & Webster, D. M. (1996). Motivated closing of the mind: Seizing and freezing.',
      'Kahneman, D. (2011). Thinking, Fast and Slow.',
    ],
  },
];

export const INITIAL_REFLECTIONS: ReaderReflection[] = [
  {
    id: 'ref-1',
    name: 'Ananya Verma',
    articleTitle: 'The Architecture of Quiet Attention',
    rating: 5,
    message:
      'The explanation of attention residue immediately clicked for me. Turning off midday badge notifications gave me back a calm afternoon.',
    createdAt: '2 days ago',
  },
  {
    id: 'ref-2',
    name: 'Siddharth Nair',
    articleTitle: 'Why Boundaries Are an Act of Tenderness',
    rating: 5,
    message:
      'I used to equate saying no with hurting people I care about. Seeing boundaries framed as clarity and sustainability was deeply reassuring.',
    createdAt: '5 days ago',
  },
  {
    id: 'ref-3',
    name: 'Meera Kulkarni',
    articleTitle: 'Listening to the Nervous System Before It Shouts',
    rating: 4,
    message:
      'That observation about burnout starting as quiet emotional flatness felt startlingly accurate. Thank you for writing without clinical jargon.',
    createdAt: '1 week ago',
  },
  {
    id: 'ref-4',
    name: 'Kabir Malhotra',
    articleTitle: 'The Stillness Beneath Rumination',
    rating: 5,
    message:
      'Grounding through physical sensation instead of arguing with anxious thoughts has been the most practical takeaway I have read all month.',
    createdAt: '2 weeks ago',
  },
];
