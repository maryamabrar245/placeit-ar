export type GameScreen =
  | 'splash'
  | 'home'
  | 'chapters'
  | 'intro'
  | 'room'
  | 'puzzle'
  | 'solved'
  | 'rewards'
  | 'settings';

export type LanguageCode = 'en' | 'es' | 'fr' | 'de';

export type PuzzleType =
  | 'gem_match'
  | 'clock_time'
  | 'letter_order'
  | 'book_sequence'
  | 'spot_liar'
  | 'trail_choice'
  | 'phone_pin'
  | 'final_truth';

export interface InventoryItem {
  id: string;
  name: string;
  icon: 'key' | 'diamond' | 'note' | 'magnifier' | 'clock_hand' | 'pearl' | 'battery' | 'locket' | 'umbrella' | 'sketch';
  description: string;
}

export interface RoomHotspot {
  id: string;
  name: string;
  x: number; // 0..100 SVG viewBox X percent (of 800)
  y: number; // 0..100 SVG viewBox Y percent (of 480)
  width: number;
  height: number;
  kind: 'clue' | 'item' | 'inspect' | 'puzzle_door';
  collectItem?: InventoryItem;
  requiresItemId?: string;
  requiresMessage?: string;
  unlocksClueText?: string;
  inspectTitle: string;
  inspectDetail: string;
  clueSummary?: string;
  visualType:
    | 'pillow'
    | 'vanity'
    | 'jewelry_box'
    | 'mirror'
    | 'clock'
    | 'desk_note'
    | 'rug'
    | 'torn_paper'
    | 'envelope'
    | 'bookshelf'
    | 'brass_key'
    | 'secret_door'
    | 'umbrella'
    | 'boots'
    | 'ticket'
    | 'pearl'
    | 'cat_basket'
    | 'jewelry_stand'
    | 'phone'
    | 'calendar'
    | 'collar'
    | 'trunk'
    | 'locket'
    | 'painting';
  subRoom?: 'main' | 'side'; // Used for Level 6 multi-room trail
}

export interface DialogueBeat {
  speaker: string;
  portraitId: string;
  text: string;
}

export interface LevelConfig {
  id: number;
  title: string;
  subtitle: string;
  locationName: string;
  roomTheme: 'bedroom' | 'hallway' | 'study' | 'locked' | 'dining' | 'parlor' | 'office' | 'attic';
  hasSideRoom?: boolean;
  sideRoomName?: string;
  storyBeats: DialogueBeat[];
  goalText: string;
  hotspots: RoomHotspot[];
  puzzleType: PuzzleType;
  puzzleTitle: string;
  puzzleInstruction: string;
  hints: [string, string]; // [gentle nudge, clear solution hint]
  solvedTitle: string;
  solvedSecret: string;
  rewardCoins: number;
}

export interface GameSettings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  language: LanguageCode;
  largeText: boolean;
  highContrastClues: boolean;
  reducedMotion: boolean;
}

export interface LevelRunState {
  levelId: number;
  foundHotspots: string[];
  collectedItems: InventoryItem[];
  cluesCollected: string[];
  unlockedDoors: string[];
  hintsUsedInLevel: number;
  mistakesInLevel: number;
  puzzleSolved: boolean;
  activeSubRoom: 'main' | 'side';
}

export interface GameState {
  unlockedLevel: number; // 1..8
  completedLevels: Record<number, { stars: number; bestScore: number }>;
  currentLevelId: number;
  coins: number;
  hints: number;
  lastDailyClaimDate: string | null;
  dailyStreak: number;
  activeRun: LevelRunState | null;
  lastRewardEarned: {
    levelId: number;
    stars: number;
    coins: number;
  } | null;
  settings: GameSettings;
}
