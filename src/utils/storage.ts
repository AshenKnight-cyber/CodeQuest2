import type { PlayerProgress, WorldId } from '../types/game';
import {
  WORLD_ORDER,
  createEmptyWorldProgress,
  createInitialProgress,
  updateDailyStreak,
} from './progression';

const STORAGE_KEY = 'code_quest_save_v1';

export function loadProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialProgress();
    }
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const base = createInitialProgress();
    const worlds = { ...base.worlds };
    for (const wid of WORLD_ORDER) {
      const savedW = parsed.worlds?.[wid];
      if (savedW) {
        worlds[wid] = {
          ...createEmptyWorldProgress(),
          ...savedW,
          lessonsCompleted: Array.isArray(savedW.lessonsCompleted)
            ? savedW.lessonsCompleted
            : [],
          challengesCompleted: Array.isArray(savedW.challengesCompleted)
            ? savedW.challengesCompleted
            : [],
        };
      }
    }
    const unlockedWorlds = Array.isArray(parsed.unlockedWorlds)
      ? (parsed.unlockedWorlds.filter((w): w is WorldId =>
          WORLD_ORDER.includes(w as WorldId)
        ) as WorldId[])
      : ['world-1' as WorldId];
    if (!unlockedWorlds.includes('world-1')) {
      unlockedWorlds.unshift('world-1');
    }

    const bossDefeated = Boolean(parsed.bossDefeated);
    if (bossDefeated && !unlockedWorlds.includes('forest-1')) {
      unlockedWorlds.push('forest-1');
    }

    const hydrated: PlayerProgress = {
      ...base,
      playerName:
        typeof parsed.playerName === 'string' && parsed.playerName.trim().length > 0
          ? parsed.playerName.trim().slice(0, 24)
          : base.playerName,
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      streakDays:
        typeof parsed.streakDays === 'number' && parsed.streakDays >= 1
          ? parsed.streakDays
          : 1,
      lastActiveDate:
        typeof parsed.lastActiveDate === 'string'
          ? parsed.lastActiveDate
          : base.lastActiveDate,
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      currentWorldId: WORLD_ORDER.includes(parsed.currentWorldId as WorldId)
        ? (parsed.currentWorldId as WorldId)
        : 'world-1',
      unlockedWorlds,
      worlds,
      bossDefeated,
      forestBossDefeated: Boolean(parsed.forestBossDefeated),
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
    };
    return updateDailyStreak(hydrated);
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearProgress(): PlayerProgress {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return createInitialProgress();
}
