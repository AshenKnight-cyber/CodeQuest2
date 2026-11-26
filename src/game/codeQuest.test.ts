import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { buildSimulationTrace } from '../data/simulatorScenarios';
import {
  BOSS_ENCOUNTER,
  FOREST_BOSS_ENCOUNTER,
  WORLD_REGIONS,
  getRegionsByChapter,
} from '../data/worlds';
import {
  calculateLevelInfo,
  calculateRegionProgressPercent,
  calculateStarsFromHearts,
  completeBossBattle,
  completeChallengeArena,
  completeLesson,
  createInitialProgress,
  isChapterUnlocked,
  recordSimulatorRun,
  updateDailyStreak,
} from '../utils/progression';

function hasPython3(): boolean {
  try {
    execFileSync('python3', ['--version'], { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

function runPython(code: string): string {
  return execFileSync('python3', ['-c', code], { encoding: 'utf8' })
    .replace(/\r\n/g, '\n')
    .trim();
}

test('World 1 gate simulator evaluates True and False branches accurately', () => {
  const openTrace = buildSimulationTrace('gate', { has_key: true });
  assert.equal(openTrace.finalOutcome.success, true);
  assert.equal(openTrace.finalOutcome.selectedBranchId, 'act-open');
  assert.equal(openTrace.steps[openTrace.steps.length - 1].lineNumber, 4);

  const lockedTrace = buildSimulationTrace('gate', { has_key: false });
  assert.equal(lockedTrace.finalOutcome.success, false);
  assert.equal(lockedTrace.finalOutcome.selectedBranchId, 'act-find');
  assert.equal(lockedTrace.steps[lockedTrace.steps.length - 1].lineNumber, 6);
});

test('World 2 forest simulator enforces if/elif/else first-match rule', () => {
  // Both has_map=True and lantern_oil=90 -> must pick if (secret trail), NOT elif
  const firstMatch = buildSimulationTrace('forest', { has_map: true, lantern_oil: 90 });
  assert.equal(firstMatch.finalOutcome.selectedBranchId, 'act-shortcut');

  const elifBranch = buildSimulationTrace('forest', { has_map: false, lantern_oil: 50 });
  assert.equal(elifBranch.finalOutcome.selectedBranchId, 'act-lantern');

  const elseBranch = buildSimulationTrace('forest', { has_map: false, lantern_oil: 45 });
  assert.equal(elseBranch.finalOutcome.selectedBranchId, 'act-camp');
});

test('World 3 dungeon simulator enforces and, or, not logic accurately', () => {
  const unlock = buildSimulationTrace('dungeon', {
    has_ruby: true,
    has_sapphire: true,
    trap_active: false,
  });
  assert.equal(unlock.finalOutcome.success, true);
  assert.equal(unlock.finalOutcome.selectedBranchId, 'act-vault');

  const trapBlocks = buildSimulationTrace('dungeon', {
    has_ruby: true,
    has_sapphire: true,
    trap_active: true,
  });
  assert.equal(trapBlocks.finalOutcome.success, false);
  assert.equal(trapBlocks.finalOutcome.selectedBranchId, 'act-hint');

  const sealed = buildSimulationTrace('dungeon', {
    has_ruby: false,
    has_sapphire: false,
    trap_active: false,
  });
  assert.equal(sealed.finalOutcome.selectedBranchId, 'act-sealed');
});

test('World 4 tower simulator traces nested if indentation accurately', () => {
  // Outer False must skip inner even when rune_level is high
  const blocked = buildSimulationTrace('tower', { knows_password: false, rune_level: 6 });
  assert.equal(blocked.finalOutcome.selectedBranchId, 'act-denied');

  const charge = buildSimulationTrace('tower', { knows_password: true, rune_level: 2 });
  assert.equal(charge.finalOutcome.selectedBranchId, 'act-charge');

  const enter = buildSimulationTrace('tower', { knows_password: true, rune_level: 3 });
  assert.equal(enter.finalOutcome.success, true);
  assert.equal(enter.finalOutcome.selectedBranchId, 'act-enter');
});

test('World 5 citadel simulator combines comparisons, not, and nested if', () => {
  const restored = buildSimulationTrace('citadel', {
    shards: 4,
    shield_up: true,
    chaos_mist: false,
  });
  assert.equal(restored.finalOutcome.success, true);
  assert.equal(restored.finalOutcome.selectedBranchId, 'act-restore');

  const shieldNeeded = buildSimulationTrace('citadel', {
    shards: 5,
    shield_up: false,
    chaos_mist: false,
  });
  assert.equal(shieldNeeded.finalOutcome.selectedBranchId, 'act-raise');

  const mistBlocks = buildSimulationTrace('citadel', {
    shards: 5,
    shield_up: true,
    chaos_mist: true,
  });
  assert.equal(mistBlocks.finalOutcome.selectedBranchId, 'act-prepare');
});

test('Chapter 2 loop simulators trace for, range(), while, infinite guard, nested & combined loops', () => {
  const listTrace = buildSimulationTrace('loop_path', { sequence_kind: 'list' });
  assert.equal(listTrace.finalOutcome.success, true);
  assert.deepEqual(listTrace.steps[listTrace.steps.length - 1].output, [
    'Lit: Oak',
    'Lit: Moss',
    'Lit: Fern',
    'Path illuminated!',
  ]);

  const strTrace = buildSimulationTrace('loop_path', { sequence_kind: 'string' });
  assert.equal(strTrace.steps[strTrace.steps.length - 1].loopInfo?.iteration, 4);

  const rangeTrace = buildSimulationTrace('loop_range', { start: 1, stop: 6, step_size: 2 });
  assert.equal(rangeTrace.finalOutcome.success, true);
  assert.deepEqual(rangeTrace.steps[rangeTrace.steps.length - 1].output, [
    'Stone 1',
    'Stone 3',
    'Stone 5',
    'Crossed bank!',
  ]);

  const emptyRange = buildSimulationTrace('loop_range', { start: 5, stop: 3, step_size: 1 });
  assert.equal(emptyRange.finalOutcome.success, false);
  assert.equal(emptyRange.steps[emptyRange.steps.length - 1].loopInfo?.iteration, 0);

  const whileClean = buildSimulationTrace('loop_while', { energy: 5, drain: 2 });
  assert.equal(whileClean.finalOutcome.success, true);
  assert.equal(whileClean.steps[whileClean.steps.length - 1].loopInfo?.iteration, 3);
  assert.equal(whileClean.steps[whileClean.steps.length - 1].loopInfo?.willContinue, false);

  const whileInfinite = buildSimulationTrace('loop_while', { energy: 3, drain: 0 });
  assert.equal(whileInfinite.finalOutcome.success, false);
  assert.equal(whileInfinite.finalOutcome.sceneState, 'while-infinite');
  assert.equal(whileInfinite.steps[whileInfinite.steps.length - 1].loopInfo?.willContinue, true);

  const nestedTrace = buildSimulationTrace('loop_nested', { outer_rings: 2, inner_runes: 3 });
  assert.equal(nestedTrace.finalOutcome.success, true);
  assert.equal(nestedTrace.steps[nestedTrace.steps.length - 1].loopInfo?.iteration, 6);
  assert.deepEqual(nestedTrace.steps[nestedTrace.steps.length - 1].output, [
    'R1-S1',
    'R1-S2',
    'R1-S3',
    'R2-S1',
    'R2-S2',
    'R2-S3',
    'Twin circles aligned!',
  ]);

  const guardTrace = buildSimulationTrace('loop_guardian', { waves: 4, min_power: 3 });
  assert.equal(guardTrace.finalOutcome.success, true);
  assert.equal(guardTrace.steps[guardTrace.steps.length - 1].variables.shield, 7); // 3 + 4
});

test('Lesson Python snippets and Boss Python snippets (Ch. 1 & Ch. 2) match real Python 3 execution', () => {
  if (!hasPython3()) return;

  // Verify every Lesson snippet in both chapters runs cleanly
  for (const region of WORLD_REGIONS) {
    for (const lesson of region.lessons) {
      const out = runPython(lesson.code);
      assert.ok(out.length > 0, `Lesson ${lesson.id} should print non-empty output`);
    }
  }

  // Chapter 1 Boss phases 1-5
  for (let i = 0; i < 4; i++) {
    const q = BOSS_ENCOUNTER[i];
    const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
    assert.ok(correctOpt);
    assert.equal(runPython(q.codeSnippet), correctOpt.label, `Boss phase ${q.id} output mismatch`);
  }

  const boss5 = BOSS_ENCOUNTER[4];
  const winLine = boss5.options.find((o) => o.id === boss5.correctOptionId)!.label;
  const fullBoss5 = `shards = 5\nchaos_active = False\n${winLine}\n    print("CRYSTAL RESTORED!")`;
  assert.equal(runPython(fullBoss5), 'CRYSTAL RESTORED!');

  // Chapter 2 Forest Boss phases 1-5
  for (let i = 0; i < 4; i++) {
    const q = FOREST_BOSS_ENCOUNTER[i];
    const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
    assert.ok(correctOpt);
    assert.equal(runPython(q.codeSnippet), correctOpt.label, `Forest Boss phase ${q.id} output mismatch`);
  }

  const forestBoss5 = FOREST_BOSS_ENCOUNTER[4];
  const forestWinCode = forestBoss5.options.find((o) => o.id === forestBoss5.correctOptionId)!.label;
  const fullForestBoss5 = `score = 0\n${forestWinCode}\nprint(score)`;
  assert.equal(runPython(fullForestBoss5), '6');
});

test('Progression unlocks worlds across Chapter 1 & Chapter 2, preserves saves, and awards achievements', () => {
  let state = createInitialProgress(new Date('2026-11-25T10:00:00'));
  assert.deepEqual(state.unlockedWorlds, ['world-1']);
  assert.equal(isChapterUnlocked('chapter-1', state), true);
  assert.equal(isChapterUnlocked('chapter-2', state), false);
  assert.equal(getRegionsByChapter('chapter-1').length, 5);
  assert.equal(getRegionsByChapter('chapter-2').length, 5);
  assert.equal(calculateLevelInfo(0).level, 1);
  assert.equal(calculateStarsFromHearts(3), 3);
  assert.equal(calculateStarsFromHearts(2), 2);
  assert.equal(calculateStarsFromHearts(1), 1);

  // Complete lesson 1 -> awards XP + 'first-lesson' achievement
  const l1 = completeLesson(state, 'world-1', 'w1-l1');
  state = l1.nextProgress;
  assert.ok(state.achievements.includes('first-lesson'));
  assert.ok(state.xp >= 55); // 30 lesson + 25 achievement

  // Run simulator twice -> unlocks 'sim-explorer'
  state = recordSimulatorRun(state, 'world-1').nextProgress;
  state = recordSimulatorRun(state, 'world-1').nextProgress;
  assert.ok(state.achievements.includes('sim-explorer'));

  // Complete World 1 Challenge Arena with 3 hearts -> unlocks World 2, gate-opener, perfect-stars
  const c1 = completeChallengeArena(state, 'world-1', ['w1-c1', 'w1-c2', 'w1-c3'], 3, 150);
  state = c1.nextProgress;
  assert.equal(c1.stars, 3);
  assert.equal(c1.unlockedNext, 'world-2');
  assert.ok(state.unlockedWorlds.includes('world-2'));
  assert.ok(state.achievements.includes('gate-opener'));
  assert.ok(state.achievements.includes('perfect-stars'));
  assert.ok(calculateRegionProgressPercent('world-1', state) >= 80);

  // Streak increments next day
  const nextDay = updateDailyStreak(state, new Date('2026-11-26T10:00:00'));
  assert.equal(nextDay.streakDays, 2);

  // Boss defeat restores crystal, unlocks crown achievement AND unlocks Chapter 2 ('forest-1')
  const bossRes = completeBossBattle(state, 0, 'world-5');
  state = bossRes.nextProgress;
  assert.equal(bossRes.stars, 3);
  assert.equal(state.bossDefeated, true);
  assert.equal(bossRes.unlockedChapterTwo, true);
  assert.ok(state.unlockedWorlds.includes('forest-1'));
  assert.equal(isChapterUnlocked('chapter-2', state), true);
  assert.ok(state.achievements.includes('crystal-restorer'));

  // Advance Chapter 2 Worlds 1 -> 4 -> 5
  const fc1 = completeChallengeArena(state, 'forest-1', ['f1-c1', 'f1-c2', 'f1-c3'], 3, 165);
  state = fc1.nextProgress;
  assert.equal(fc1.unlockedNext, 'forest-2');
  assert.ok(state.achievements.includes('endless-entry'));

  state = completeChallengeArena(state, 'forest-2', ['f2-c1', 'f2-c2', 'f2-c3'], 2, 180).nextProgress;
  assert.ok(state.achievements.includes('range-master'));
  state = completeChallengeArena(state, 'forest-3', ['f3-c1', 'f3-c2', 'f3-c3'], 3, 195).nextProgress;
  assert.ok(state.achievements.includes('cycle-breaker'));
  state = completeChallengeArena(state, 'forest-4', ['f4-c1', 'f4-c2', 'f4-c3'], 3, 215).nextProgress;
  assert.ok(state.achievements.includes('twin-circles'));
  assert.ok(state.unlockedWorlds.includes('forest-5'));

  // Warm-up challenges in forest-5 do not mark forest-5 completed before boss victory
  const f5Warmup = completeChallengeArena(state, 'forest-5', ['f5-c1', 'f5-c2'], 3, 150);
  state = f5Warmup.nextProgress;
  assert.equal(f5Warmup.unlockedNext, null);
  assert.equal(state.worlds['forest-5'].completed, false);
  assert.equal(state.forestBossDefeated, false);

  // Defeat Forest Guardian
  const forestBossRes = completeBossBattle(state, 0, 'forest-5');
  state = forestBossRes.nextProgress;
  assert.equal(state.forestBossDefeated, true);
  assert.equal(state.worlds['forest-5'].completed, true);
  assert.ok(state.achievements.includes('forest-savior'));
  assert.equal(calculateRegionProgressPercent('forest-5', state), 60); // 2 warm-up + boss out of 5 parts (lesson + sim + 2 warm-ups + boss)
});
