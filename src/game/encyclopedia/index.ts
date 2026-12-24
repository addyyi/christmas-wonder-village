import { ENCYCLOPEDIA_CORE_ENTRIES } from './entriesCore';
import { ENCYCLOPEDIA_WORLD_ENTRIES } from './entriesWorld';
import { CHRISTMAS_TIMELINE } from './timeline';
import { QUIZ_QUESTIONS, QUIZ_TOPICS } from './quizzes';
import {
  AchievementDef,
  EncyclopediaCategory,
  EncyclopediaCategoryId,
  EncyclopediaEntry,
  MissionDef,
} from './types';

export * from './types';
export { CHRISTMAS_TIMELINE, QUIZ_QUESTIONS, QUIZ_TOPICS };

export const ENCYCLOPEDIA_CATEGORIES: EncyclopediaCategory[] = [
  { id: 'christmas_history', code: 'A', title: 'Christmas: Complete History', shortTitle: 'History', description: 'Origins, December 25 theories, medieval & Victorian eras.' },
  { id: 'nativity', code: 'B', title: 'The Nativity & Christian Traditions', shortTitle: 'Nativity', description: 'Biblical accounts, Greccio 1223, Advent & Midnight Mass.' },
  { id: 'saint_nicholas', code: 'C', title: 'Saint Nicholas of Myra', shortTitle: 'St. Nicholas', description: '4th-century bishop, legends, and Dutch Sinterklaas.' },
  { id: 'santa_claus', code: 'D', title: 'Santa Claus: Evolution', shortTitle: 'Santa Claus', description: '1823 poem, Thomas Nast, red suit myths & Sundblom.' },
  { id: 'mrs_claus', code: 'E', title: 'Mrs. Claus', shortTitle: 'Mrs. Claus', description: 'Literary origins from 1849 & 1889 poetry to modern film.' },
  { id: 'elves', code: 'F', title: "Santa's Elves", shortTitle: 'Elves', description: 'Nordic tomte/nisse folklore and workshop mythology.' },
  { id: 'reindeer', code: 'G', title: 'Reindeer & Rudolph', shortTitle: 'Reindeer', description: 'Arctic biology vs. the 1823 poem & 1939 Rudolph story.' },
  { id: 'north_pole', code: 'H', title: 'The North Pole', shortTitle: 'North Pole', description: 'Real Arctic geography vs. fictional village lore.' },
  { id: 'christmas_trees', code: 'I', title: 'Christmas Trees', shortTitle: 'Trees', description: 'German paradise trees, Queen Charlotte & Victoria.' },
  { id: 'decorations', code: 'J', title: 'Decorations & Symbols', shortTitle: 'Decorations', description: 'Candy canes, 1843 cards, wreaths, tinsel & crackers.' },
  { id: 'around_world', code: 'K', title: 'Christmas Around the World', shortTitle: 'World (18)', description: 'India’s diversity and 17 more global traditions.' },
  { id: 'food', code: 'L', title: 'Christmas Food & Baking', shortTitle: 'Food', description: 'Pudding, stollen, bebinca, plum cake, tamales & more.' },
  { id: 'music', code: 'M', title: 'Christmas Music & Carols', shortTitle: 'Music', description: 'Medieval carols and Silent Night (1818).' },
  { id: 'timeline', code: 'N', title: 'Interactive Timeline', shortTitle: 'Timeline', description: 'Chronological milestones with certainty markers.' },
];

export const ALL_ENCYCLOPEDIA_ENTRIES: EncyclopediaEntry[] = [
  ...ENCYCLOPEDIA_CORE_ENTRIES,
  ...ENCYCLOPEDIA_WORLD_ENTRIES,
];

export function getEntryById(id: string): EncyclopediaEntry | undefined {
  return ALL_ENCYCLOPEDIA_ENTRIES.find((e) => e.id === id);
}

export function getEntriesByCategory(category: EncyclopediaCategoryId): EncyclopediaEntry[] {
  return ALL_ENCYCLOPEDIA_ENTRIES.filter((e) => e.category === category);
}

export function searchEncyclopedia(query: string): EncyclopediaEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_ENCYCLOPEDIA_ENTRIES;
  return ALL_ENCYCLOPEDIA_ENTRIES.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.summary.toLowerCase().includes(q) ||
      e.quickFact.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.explore.some((p) => p.toLowerCase().includes(q)) ||
      e.interestingFacts.some((p) => p.toLowerCase().includes(q))
  );
}

/** In-game missions giving clear goals & progression */
export const VILLAGE_MISSIONS: MissionDef[] = [
  {
    id: 'mission_presents',
    title: 'Gather the 5 Hidden Gifts',
    shortDesc: 'Search Town Square, Candy Cane Street, Frozen Lake, Workshop, and Santa’s Landing.',
    locationLabel: 'All Village Locations',
    targetCount: 5,
    rewardText: 'Unlocks the Town Square Tree Lighting Ceremony.',
  },
  {
    id: 'mission_ceremony',
    title: 'Light the Great Christmas Tree',
    shortDesc: 'Return to Town Square after finding all 5 gifts and press E near the centerpiece tree.',
    locationLabel: 'Town Square',
    targetCount: 1,
    rewardText: 'Illuminates the valley & completes the festival finale.',
  },
  {
    id: 'mission_meet_crew',
    title: 'Meet Santa, Mrs. Claus & Elves',
    shortDesc: 'Speak with Santa Claus, Mrs. Claus, and the Workshop Elves around the village.',
    locationLabel: 'Square, House & Workshop',
    targetCount: 3,
    rewardText: 'Unlocks folklore & historical evolution entries.',
  },
  {
    id: 'mission_museum',
    title: 'Explore the History Museum',
    shortDesc: 'Visit the Christmas History Museum hall and inspect historical exhibits.',
    locationLabel: 'History Museum (North-West)',
    targetCount: 3,
    rewardText: 'Unlocks early Christmas & St. Nicholas timeline records.',
  },
  {
    id: 'mission_scholar',
    title: 'Christmas Scholar Quiz',
    shortDesc: 'Answer 5 encyclopedia quiz questions correctly inside the in-game Journal.',
    locationLabel: 'Journal (J key)',
    targetCount: 5,
    rewardText: 'Earns the Winter Historian achievement.',
  },
  {
    id: 'mission_workshop',
    title: 'Help at Santa’s Workbench',
    shortDesc: 'Step inside Santa’s Workshop and assemble 3 festive toys at the crafting bench.',
    locationLabel: "Santa's Workshop",
    targetCount: 3,
    rewardText: 'Earns the Workshop Helper achievement.',
  },
  {
    id: 'mission_reindeer',
    title: 'Feed the Reindeer Herd',
    shortDesc: 'Visit the fenced paddock at Santa’s Landing and share winter hay with the reindeer.',
    locationLabel: "Santa's Landing",
    targetCount: 1,
    rewardText: 'Earns the Reindeer Friend achievement.',
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_gift',
    title: 'Gift Seeker',
    description: 'Discover your first hidden Christmas present.',
    icon: 'gift',
  },
  {
    id: 'all_gifts',
    title: 'Keeper of the Five Gifts',
    description: 'Collect all 5 hidden Christmas presents across the village.',
    icon: 'award',
  },
  {
    id: 'tree_lighter',
    title: 'Beacon of Winter',
    description: 'Activate the Town Square Christmas Tree Lighting Ceremony.',
    icon: 'sparkles',
  },
  {
    id: 'met_santa',
    title: 'Audience with Santa',
    description: 'Greet Santa Claus and learn his historical evolution.',
    icon: 'star',
  },
  {
    id: 'world_explorer',
    title: 'Village Wayfarer',
    description: 'Visit every location in Christmas Wonder Village.',
    icon: 'compass',
  },
  {
    id: 'encyclopedia_reader',
    title: 'Curious Archivist',
    description: 'Unlock 6 or more entries in the Christmas Encyclopedia.',
    icon: 'book',
  },
  {
    id: 'quiz_master',
    title: 'Winter Historian',
    description: 'Answer at least 5 quiz questions correctly.',
    icon: 'clock',
  },
  {
    id: 'time_traveler',
    title: 'Twilight to Dawn',
    description: 'Experience a different time of day in the alpine valley.',
    icon: 'music',
  },
  {
    id: 'workshop_helper',
    title: 'Workshop Helper',
    description: 'Assembled and wrapped 3 festive toys at Santa’s Workshop.',
    icon: 'gift',
  },
  {
    id: 'reindeer_friend',
    title: 'Reindeer Friend',
    description: 'Fed the reindeer herd at Santa’s Landing paddock.',
    icon: 'star',
  },
];
