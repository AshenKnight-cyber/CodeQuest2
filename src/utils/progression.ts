import { ACHIEVEMENTS } from '../data/achievements';
import { WORLD_REGIONS } from '../data/worlds';
import type { ChapterId, PlayerProgress, WorldId, WorldProgress } from '../types/game';

export const WORLD_ORDER: WorldId[] = [
  'world-1',
  'world-2',
  'world-3',
  'world-4',
  'world-5',
  'forest-1',
  'forest-2',
  'forest-3',
  'forest-4',
  'forest-5',
];

export const CHAPTER_WORLD_ORDER: Record<ChapterId, WorldId[]> = {
  'chapter-1': ['world-1', 'world-2', 'world-3', 'world-4', 'world-5'],
  'chapter-2': ['forest-1', 'forest-2', 'forest-3', 'forest-4', 'forest-5'],
};

export function createEmptyWorldProgress(): WorldProgress {
  return {
    lessonsCompleted: [],
    simulatorTried: false,
    simulatorVariantsTested: 0,
    challengesCompleted: [],
    bestStars: 0,
    completed: false,
  };
}

export function getTodayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialProgress(now: Date = new Date()): PlayerProgress {
  return {
    version: 1,
    playerName: 'Aria',
    xp: 0,
    streakDays: 1,
    lastActiveDate: getTodayKey(now),
    soundEnabled: true,
    currentWorldId: 'world-1',
    unlockedWorlds: ['world-1'],
    worlds: {
      'world-1': createEmptyWorldProgress(),
      'world-2': createEmptyWorldProgress(),
      'world-3': createEmptyWorldProgress(),
      'world-4': createEmptyWorldProgress(),
      'world-5': createEmptyWorldProgress(),
      'forest-1': createEmptyWorldProgress(),
      'forest-2': createEmptyWorldProgress(),
      'forest-3': createEmptyWorldProgress(),
      'forest-4': createEmptyWorldProgress(),
      'forest-5': createEmptyWorldProgress(),
    },
    bossDefeated: false,
    forestBossDefeated: false,
    achievements: [],
  };
}

export function isChapterUnlocked(
  chapterId: ChapterId,
  progress: PlayerProgress
): boolean {
  if (chapterId === 'chapter-1') return true;
  return progress.bossDefeated || progress.unlockedWorlds.includes('forest-1');
}

export function calculateLevelInfo(xp: number): {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  percent: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  const xpPerLevel = 150;
  const level = Math.floor(safeXp / xpPerLevel) + 1;
  const currentLevelXp = safeXp % xpPerLevel;
  const titles = [
    'Novice Seeker',
    'Gate Apprentice',
    'Pathfinder',
    'Rune Weaver',
    'Tower Scholar',
    'Logic Knight',
    'Crystal Guardian',
    'Loop Apprentice',
    'River Sage',
    'Cycle Warden',
    'Canopy Tactician',
    'Master of Loops',
  ];
  const title = titles[Math.min(level - 1, titles.length - 1)];
  return {
    level,
    title,
    currentLevelXp,
    nextLevelXp: xpPerLevel,
    percent: Math.round((currentLevelXp / xpPerLevel) * 100),
  };
}

export function calculateStarsFromHearts(heartsRemaining: number): number {
  if (heartsRemaining >= 3) return 3;
  if (heartsRemaining === 2) return 2;
  return 1;
}

export function calculateRegionProgressPercent(
  worldId: WorldId,
  progress: PlayerProgress
): number {
  const region = WORLD_REGIONS.find((w) => w.id === worldId);
  if (!region) return 0;
  const wp = progress.worlds[worldId];
  if (!wp) return 0;

  if (region.isBossWorld) {
    const bossWon =
      worldId === 'forest-5' ? progress.forestBossDefeated : progress.bossDefeated;
    const totalParts = region.lessons.length + 1 + region.challenges.length + 1;
    const doneParts =
      wp.lessonsCompleted.length +
      (wp.simulatorTried ? 1 : 0) +
      wp.challengesCompleted.length +
      (bossWon ? 1 : 0);
    return totalParts === 0
      ? 0
      : Math.min(100, Math.round((doneParts / totalParts) * 100));
  }

  const totalParts = region.lessons.length + 1 + region.challenges.length;
  const doneParts =
    wp.lessonsCompleted.length +
    (wp.simulatorTried ? 1 : 0) +
    wp.challengesCompleted.length;
  return totalParts === 0 ? 0 : Math.min(100, Math.round((doneParts / totalParts) * 100));
}

export function updateDailyStreak(
  progress: PlayerProgress,
  now: Date = new Date()
): PlayerProgress {
  const today = getTodayKey(now);
  if (progress.lastActiveDate === today) {
    return progress;
  }

  const prev = new Date(`${progress.lastActiveDate}T00:00:00`);
  const curr = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));

  return {
    ...progress,
    lastActiveDate: today,
    streakDays: diffDays === 1 ? progress.streakDays + 1 : 1,
  };
}

export function getNextWorldId(worldId: WorldId): WorldId | null {
  const region = WORLD_REGIONS.find((w) => w.id === worldId);
  if (!region) return null;
  const chapterList = CHAPTER_WORLD_ORDER[region.chapterId];
  const idx = chapterList.indexOf(worldId);
  if (idx === -1 || idx >= chapterList.length - 1) return null;
  return chapterList[idx + 1];
}

export function evaluateAchievements(progress: PlayerProgress): {
  nextProgress: PlayerProgress;
  newlyUnlocked: string[];
} {
  const earned = new Set(progress.achievements);
  const newlyUnlocked: string[] = [];

  const totalLessonsDone = Object.values(progress.worlds).reduce(
    (acc, w) => acc + w.lessonsCompleted.length,
    0
  );
  const totalSimVariants = Object.values(progress.worlds).reduce(
    (acc, w) => acc + w.simulatorVariantsTested,
    0
  );
  const anyThreeStar = Object.values(progress.worlds).some((w) => w.bestStars >= 3);

  const checks: Array<[string, boolean]> = [
    ['first-lesson', totalLessonsDone >= 1],
    ['sim-explorer', totalSimVariants >= 2],
    ['gate-opener', progress.worlds['world-1'].completed],
    ['forest-navigator', progress.worlds['world-2'].completed],
    ['dungeon-solver', progress.worlds['world-3'].completed],
    ['tower-ascendant', progress.worlds['world-4'].completed],
    ['perfect-stars', anyThreeStar],
    ['crystal-restorer', progress.bossDefeated],
    ['endless-entry', progress.worlds['forest-1'].completed],
    ['range-master', progress.worlds['forest-2'].completed],
    ['cycle-breaker', progress.worlds['forest-3'].completed],
    ['twin-circles', progress.worlds['forest-4'].completed],
    ['forest-savior', progress.forestBossDefeated],
  ];

  let bonusXp = 0;
  for (const [id, ok] of checks) {
    if (ok && !earned.has(id)) {
      earned.add(id);
      newlyUnlocked.push(id);
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      if (def) bonusXp += def.xpBonus;
    }
  }

  if (newlyUnlocked.length === 0) {
    return { nextProgress: progress, newlyUnlocked: [] };
  }

  return {
    nextProgress: {
      ...progress,
      xp: progress.xp + bonusXp,
      achievements: Array.from(earned),
    },
    newlyUnlocked,
  };
}

export function completeLesson(
  progress: PlayerProgress,
  worldId: WorldId,
  lessonId: string
): { nextProgress: PlayerProgress; newlyUnlocked: string[]; xpGained: number } {
  const wp = progress.worlds[worldId];
  if (wp.lessonsCompleted.includes(lessonId)) {
    return { nextProgress: progress, newlyUnlocked: [], xpGained: 0 };
  }

  const updated: PlayerProgress = {
    ...progress,
    xp: progress.xp + 30,
    worlds: {
      ...progress.worlds,
      [worldId]: {
        ...wp,
        lessonsCompleted: [...wp.lessonsCompleted, lessonId],
      },
    },
  };

  const { nextProgress, newlyUnlocked } = evaluateAchievements(updated);
  return { nextProgress, newlyUnlocked, xpGained: 30 };
}

export function recordSimulatorRun(
  progress: PlayerProgress,
  worldId: WorldId
): { nextProgress: PlayerProgress; newlyUnlocked: string[]; xpGained: number } {
  const wp = progress.worlds[worldId];
  const xpGained = wp.simulatorTried ? 0 : 25;

  const updated: PlayerProgress = {
    ...progress,
    xp: progress.xp + xpGained,
    worlds: {
      ...progress.worlds,
      [worldId]: {
        ...wp,
        simulatorTried: true,
        simulatorVariantsTested: wp.simulatorVariantsTested + 1,
      },
    },
  };

  const { nextProgress, newlyUnlocked } = evaluateAchievements(updated);
  return { nextProgress, newlyUnlocked, xpGained };
}

export function completeChallengeArena(
  progress: PlayerProgress,
  worldId: WorldId,
  challengeIds: string[],
  heartsRemaining: number,
  earnedChallengeXp: number
): { nextProgress: PlayerProgress; newlyUnlocked: string[]; stars: number; unlockedNext: WorldId | null } {
  const region = WORLD_REGIONS.find((w) => w.id === worldId);
  const wp = progress.worlds[worldId];
  const stars = calculateStarsFromHearts(heartsRemaining);
  const mergedCompleted = Array.from(new Set([...wp.challengesCompleted, ...challengeIds]));

  if (region?.isBossWorld) {
    const alreadyClearedWarmup =
      wp.challengesCompleted.length >= challengeIds.length && challengeIds.length > 0;
    const xpToAdd = alreadyClearedWarmup
      ? Math.round(earnedChallengeXp * 0.25)
      : earnedChallengeXp;

    const updated: PlayerProgress = {
      ...progress,
      xp: progress.xp + xpToAdd,
      worlds: {
        ...progress.worlds,
        [worldId]: {
          ...wp,
          challengesCompleted: mergedCompleted,
          bestStars: Math.max(wp.bestStars, stars),
        },
      },
    };

    const { nextProgress, newlyUnlocked } = evaluateAchievements(updated);
    return {
      nextProgress,
      newlyUnlocked,
      stars,
      unlockedNext: null,
    };
  }

  const nextWorld = getNextWorldId(worldId);
  const unlockedWorlds =
    nextWorld && !progress.unlockedWorlds.includes(nextWorld)
      ? [...progress.unlockedWorlds, nextWorld]
      : progress.unlockedWorlds;
  const newlyUnlockedWorld =
    nextWorld && !progress.unlockedWorlds.includes(nextWorld) ? nextWorld : null;

  const xpToAdd = wp.completed ? Math.round(earnedChallengeXp * 0.25) : earnedChallengeXp;

  const updated: PlayerProgress = {
    ...progress,
    xp: progress.xp + xpToAdd,
    currentWorldId: newlyUnlockedWorld ?? progress.currentWorldId,
    unlockedWorlds,
    worlds: {
      ...progress.worlds,
      [worldId]: {
        ...wp,
        challengesCompleted: mergedCompleted,
        bestStars: Math.max(wp.bestStars, stars),
        completed: true,
      },
    },
  };

  const { nextProgress, newlyUnlocked } = evaluateAchievements(updated);
  return {
    nextProgress,
    newlyUnlocked,
    stars,
    unlockedNext: newlyUnlockedWorld,
  };
}

export function completeBossBattle(
  progress: PlayerProgress,
  mistakes: number,
  bossWorldId: 'world-5' | 'forest-5' = 'world-5'
): { nextProgress: PlayerProgress; newlyUnlocked: string[]; stars: number; unlockedChapterTwo: boolean } {
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;

  if (bossWorldId === 'forest-5') {
    const xpGain = progress.forestBossDefeated ? 60 : 250;
    const wp = progress.worlds['forest-5'];

    const updated: PlayerProgress = {
      ...progress,
      xp: progress.xp + xpGain,
      forestBossDefeated: true,
      worlds: {
        ...progress.worlds,
        'forest-5': {
          ...wp,
          completed: true,
          bestStars: Math.max(wp.bestStars, stars),
        },
      },
    };

    const { nextProgress, newlyUnlocked } = evaluateAchievements(updated);
    return { nextProgress, newlyUnlocked, stars, unlockedChapterTwo: false };
  }

  const xpGain = progress.bossDefeated ? 50 : 200;
  const wp = progress.worlds['world-5'];
  const unlockedChapterTwo = !progress.unlockedWorlds.includes('forest-1');
  const unlockedWorlds = unlockedChapterTwo
    ? [...progress.unlockedWorlds, 'forest-1' as WorldId]
    : progress.unlockedWorlds;

  const updated: PlayerProgress = {
    ...progress,
    xp: progress.xp + xpGain,
    bossDefeated: true,
    unlockedWorlds,
    worlds: {
      ...progress.worlds,
      'world-5': {
        ...wp,
        completed: true,
        bestStars: Math.max(wp.bestStars, stars),
      },
    },
  };

  const { nextProgress, newlyUnlocked } = evaluateAchievements(updated);
  return { nextProgress, newlyUnlocked, stars, unlockedChapterTwo };
}
