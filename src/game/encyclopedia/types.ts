export type EvidenceClass =
  | 'DOCUMENTED_HISTORY'
  | 'RELIGIOUS_TRADITION'
  | 'FOLKLORE_LEGEND'
  | 'MODERN_CULTURAL_TRADITION'
  | 'FICTIONAL_MYTHOLOGY';

export const EVIDENCE_META: Record<
  EvidenceClass,
  { label: string; shortLabel: string; description: string; color: string }
> = {
  DOCUMENTED_HISTORY: {
    label: 'Documented History',
    shortLabel: 'History',
    description: 'Supported by reliable historical records, primary texts, or peer-reviewed scholarship.',
    color: '#6fb3d2',
  },
  RELIGIOUS_TRADITION: {
    label: 'Religious Tradition',
    shortLabel: 'Tradition',
    description: 'Rooted in sacred scriptures, liturgy, or established Christian theological tradition.',
    color: '#d9b56c',
  },
  FOLKLORE_LEGEND: {
    label: 'Folklore & Legend',
    shortLabel: 'Folklore',
    description: 'Traditional stories passed down culturally without conclusive historical verification.',
    color: '#b091d1',
  },
  MODERN_CULTURAL_TRADITION: {
    label: 'Modern Cultural Tradition',
    shortLabel: 'Culture',
    description: 'Widely practiced contemporary customs shaped by literature, art, and community life.',
    color: '#6fc298',
  },
  FICTIONAL_MYTHOLOGY: {
    label: 'Fictional Christmas Mythology',
    shortLabel: 'Mythology',
    description: 'Imaginative stories and modern holiday fiction (such as flying reindeer and elves).',
    color: '#e08d79',
  },
};

export type EncyclopediaCategoryId =
  | 'christmas_history'
  | 'nativity'
  | 'saint_nicholas'
  | 'santa_claus'
  | 'mrs_claus'
  | 'elves'
  | 'reindeer'
  | 'north_pole'
  | 'christmas_trees'
  | 'decorations'
  | 'around_world'
  | 'food'
  | 'music'
  | 'timeline';

export interface EncyclopediaCategory {
  id: EncyclopediaCategoryId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface EncyclopediaSource {
  name: string;
  url: string;
  publicationDate?: string;
}

export interface EncyclopediaEntry {
  id: string;
  title: string;
  category: EncyclopediaCategoryId;
  historicalPeriod: string;
  evidenceClass: EvidenceClass;
  secondaryClass?: EvidenceClass;
  summary: string;
  quickFact: string;       // Level 1
  explore: string[];       // Level 2
  deepHistory: string[];   // Level 3
  keyDates?: { date: string; event: string; certainty: 'certain' | 'approximate' | 'traditional' }[];
  interestingFacts: string[];
  relatedIds: string[];
  sources: EncyclopediaSource[];
  verifiedDate: string;
  unlockHint?: string;
  countryCode?: string;
}

export interface TimelineMilestone {
  id: string;
  yearLabel: string;
  sortYear: number;
  certainty: 'certain' | 'approximate' | 'traditional';
  title: string;
  category: EncyclopediaCategoryId;
  evidenceClass: EvidenceClass;
  description: string;
  significance: string;
  source: EncyclopediaSource;
  relatedEntryId?: string;
}

export type QuizTopicId =
  | 'history'
  | 'santa'
  | 'saint_nicholas'
  | 'reindeer'
  | 'world'
  | 'decorations'
  | 'food';

export interface QuizQuestion {
  id: string;
  topic: QuizTopicId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  evidenceClass: EvidenceClass;
  sourceName: string;
}

export interface MissionDef {
  id: string;
  title: string;
  shortDesc: string;
  locationLabel: string;
  targetCount: number;
  rewardText: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: 'gift' | 'sparkles' | 'book' | 'compass' | 'award' | 'star' | 'clock' | 'music';
}
