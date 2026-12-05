import { GameState, LevelRunState } from '../types/game';
import { LEVELS } from '../data/levelsData';

const STORAGE_KEY = 'the_last_alibi_casual_v2';

export function createRunForLevel(levelId: number): LevelRunState {
  return {
    levelId,
    foundHotspots: [],
    collectedItems: [],
    cluesCollected: [],
    unlockedDoors: [],
    hintsUsedInLevel: 0,
    mistakesInLevel: 0,
    puzzleSolved: false,
    activeSubRoom: 'main',
  };
}

export function createInitialGameState(): GameState {
  return {
    unlockedLevel: 1,
    completedLevels: {},
    currentLevelId: 1,
    coins: 150,
    hints: 5,
    lastDailyClaimDate: null,
    dailyStreak: 0,
    activeRun: null,
    lastRewardEarned: null,
    settings: {
      musicEnabled: true,
      sfxEnabled: true,
      language: 'en',
      largeText: false,
      highContrastClues: false,
      reducedMotion: false,
    },
  };
}

export function loadSavedGame(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const base = createInitialGameState();
    return {
      ...base,
      ...parsed,
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return null;
  }
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function clearSavedGame(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

export function getLevelConfig(levelId: number) {
  return LEVELS.find((l) => l.id === levelId) || LEVELS[0];
}
