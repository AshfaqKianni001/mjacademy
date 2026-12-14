export type TestCategory = "verbal" | "non-verbal" | "academic";

export interface TopicMeta {
  slug: string;
  title: string;
  category: TestCategory;
  description: string;
  durationMinutes: number;
  youtubeId?: string;
  notesHref?: string;
}

export interface QuestionItem {
  id: string;
  question: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation?: string;
  image?: string;
}

export const CATEGORY_INFO: Record<
  TestCategory,
  { title: string; subtitle: string; count: number }
> = {
  verbal: {
    title: "Verbal Intelligence Test",
    subtitle:
      "13 core verbal reasoning topics tested in Army, Navy, and PAF initial computer-based exams.",
    count: 13,
  },
  "non-verbal": {
    title: "Non-Verbal Intelligence Test",
    subtitle:
      "8 visual pattern, figure series, and spatial reasoning topics for initial screening.",
    count: 8,
  },
  academic: {
    title: "Academic Test",
    subtitle:
      "6 essential academic subjects covering English, Mathematics, Pak Studies, Islamiat, GK & Current Affairs.",
    count: 6,
  },
};

export const TEST_TOPICS: TopicMeta[] = [
  // Verbal (13)
  {
    slug: "analogy",
    title: "Analogy",
    category: "verbal",
    description: "Identify word relationships and parallel pairs accurately.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "number-series",
    title: "Number Series",
    category: "verbal",
    description: "Spot arithmetic, geometric, and alternating number patterns.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "alphabet-series",
    title: "Alphabet Series",
    category: "verbal",
    description: "Solve letter progression, skip-letter, and reverse alphabet sequences.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "alpha-numeric-series",
    title: "Alpha-Numeric Series",
    category: "verbal",
    description: "Combine letter shifts with number rules in mixed sequences.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "classification-odd-one-out",
    title: "Classification / Odd One Out",
    category: "verbal",
    description: "Pick the item that does not belong to the group.",
    durationMinutes: 7,
    notesHref: "/pdf-notes",
  },
  {
    slug: "coding-decoding",
    title: "Coding & Decoding",
    category: "verbal",
    description: "Decode shifted letters, symbol codes, and word ciphers.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "blood-relations",
    title: "Blood Relations",
    category: "verbal",
    description: "Determine family relationships from multi-step clues.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "direction-sense",
    title: "Direction Sense",
    category: "verbal",
    description: "Track North/South/East/West turns and final distances.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "day-date-calendar",
    title: "Day / Date / Calendar",
    category: "verbal",
    description: "Calculate weekdays, leap years, and calendar shifts.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "ranking-age-ordering",
    title: "Ranking / Age / Ordering",
    category: "verbal",
    description: "Solve position-in-line, height comparison, and age puzzles.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "jumbled-words",
    title: "Jumbled Words",
    category: "verbal",
    description: "Unscramble jumbled letters to form meaningful words.",
    durationMinutes: 7,
    notesHref: "/pdf-notes",
  },
  {
    slug: "logical-reasoning",
    title: "Logical Reasoning",
    category: "verbal",
    description: "Evaluate syllogisms, statements, and deductive conclusions.",
    durationMinutes: 9,
    notesHref: "/pdf-notes",
  },
  {
    slug: "arithmetic-reasoning",
    title: "Arithmetic Reasoning",
    category: "verbal",
    description: "Quick mental math word problems on percentages, speed, and ratios.",
    durationMinutes: 9,
    notesHref: "/pdf-notes",
  },

  // Non-Verbal (8)
  {
    slug: "figure-series",
    title: "Figure Series",
    category: "non-verbal",
    description: "Predict the next shape in a rotating or progressing sequence.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "figure-analogy",
    title: "Figure Analogy",
    category: "non-verbal",
    description: "Match visual transformations between pairs of figures.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "figure-classification",
    title: "Figure Classification",
    category: "non-verbal",
    description: "Find the odd figure based on sides, symmetry, or shading.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "pattern-matrix-completion",
    title: "Pattern / Matrix Completion",
    category: "non-verbal",
    description: "Complete 3x3 or 2x2 visual grids using row/column rules.",
    durationMinutes: 9,
    notesHref: "/pdf-notes",
  },
  {
    slug: "mirror-images",
    title: "Mirror Images",
    category: "non-verbal",
    description: "Determine horizontal (left-right) reflections of letters and shapes.",
    durationMinutes: 7,
    notesHref: "/pdf-notes",
  },
  {
    slug: "water-images",
    title: "Water Images",
    category: "non-verbal",
    description: "Determine vertical (top-bottom) reflections of symbols and words.",
    durationMinutes: 7,
    notesHref: "/pdf-notes",
  },
  {
    slug: "embedded-figures",
    title: "Embedded Figures",
    category: "non-verbal",
    description: "Spot a hidden simple shape inside a complex geometric pattern.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },
  {
    slug: "element-addition-deletion",
    title: "Element Addition / Deletion",
    category: "non-verbal",
    description: "Track elements added or removed step-by-step across frames.",
    durationMinutes: 8,
    notesHref: "/pdf-notes",
  },

  // Academic (6)
  {
    slug: "english",
    title: "English",
    category: "academic",
    description: "Grammar, prepositions, synonyms, antonyms, and sentence correction.",
    durationMinutes: 10,
    notesHref: "/pdf-notes",
  },
  {
    slug: "mathematics",
    title: "Mathematics",
    category: "academic",
    description: "Algebra, trigonometry, geometry, matrices, and basic calculus.",
    durationMinutes: 10,
    notesHref: "/pdf-notes",
  },
  {
    slug: "pakistan-studies",
    title: "Pakistan Studies",
    category: "academic",
    description: "Pakistan Movement, constitutional history, geography, and national landmarks.",
    durationMinutes: 10,
    notesHref: "/pdf-notes",
  },
  {
    slug: "islamic-studies",
    title: "Islamic Studies",
    category: "academic",
    description: "Quranic facts, Seerah, pillars of Islam, and Islamic history.",
    durationMinutes: 10,
    notesHref: "/pdf-notes",
  },
  {
    slug: "general-knowledge",
    title: "General Knowledge",
    category: "academic",
    description: "World capitals, currencies, organizations, rivers, and defense basics.",
    durationMinutes: 10,
    notesHref: "/pdf-notes",
  },
  {
    slug: "current-affairs",
    title: "Current Affairs",
    category: "academic",
    description: "National and international developments relevant to forces interviews.",
    durationMinutes: 10,
    notesHref: "/pdf-notes",
  },
];

export function getTopic(category: string, slug: string): TopicMeta | undefined {
  return TEST_TOPICS.find((t) => t.category === category && t.slug === slug);
}

export function getTopicsByCategory(category: TestCategory): TopicMeta[] {
  return TEST_TOPICS.filter((t) => t.category === category);
}

