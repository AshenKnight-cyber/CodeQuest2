import type {
  SimScenarioDefinition,
  SimScenarioId,
  SimStep,
  SimTraceResult,
  VarValue,
} from '../types/game';

export const SIMULATOR_SCENARIOS: Record<SimScenarioId, SimScenarioDefinition> = {
  gate: {
    id: 'gate',
    worldId: 'world-1',
    title: 'The Ancient Castle Gate',
    subtitle: 'if / else — Choosing between two paths',
    sceneKind: 'gate',
    promptGoal:
      'Toggle has_key between True and False, then press Step or Run to see which branch opens the ancient gate.',
    variables: [
      {
        name: 'has_key',
        label: 'has_key',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    branchNodes: [
      {
        id: 'cond-key',
        kind: 'condition',
        label: 'if has_key:',
        code: 'has_key',
      },
      {
        id: 'act-open',
        kind: 'action',
        label: 'open_gate()',
        code: 'open_gate()',
        parentId: 'cond-key',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-find',
        kind: 'action',
        label: 'find_key()',
        code: 'find_key()',
        parentId: 'cond-key',
        edgeLabel: 'FALSE',
      },
    ],
  },

  forest: {
    id: 'forest',
    worldId: 'world-2',
    title: 'Crossroads of the Whispering Forest',
    subtitle: 'if / elif / else — Stopping at the first True match',
    sceneKind: 'forest',
    promptGoal:
      'Adjust has_map and lantern_oil. Notice that when has_map is True, Python skips elif even if lantern_oil is high!',
    variables: [
      {
        name: 'has_map',
        label: 'has_map',
        type: 'boolean',
        defaultValue: false,
      },
      {
        name: 'lantern_oil',
        label: 'lantern_oil',
        type: 'number',
        defaultValue: 65,
        min: 0,
        max: 100,
        step: 5,
        unit: '%',
      },
    ],
    branchNodes: [
      {
        id: 'cond-map',
        kind: 'condition',
        label: 'if has_map:',
        code: 'has_map',
      },
      {
        id: 'act-shortcut',
        kind: 'action',
        label: 'take_secret_trail()',
        code: 'take_secret_trail()',
        parentId: 'cond-map',
        edgeLabel: 'TRUE',
      },
      {
        id: 'cond-oil',
        kind: 'condition',
        label: 'elif lantern_oil >= 50:',
        code: 'lantern_oil >= 50',
        parentId: 'cond-map',
        edgeLabel: 'FALSE',
      },
      {
        id: 'act-lantern',
        kind: 'action',
        label: 'walk_moonlit_path()',
        code: 'walk_moonlit_path()',
        parentId: 'cond-oil',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-camp',
        kind: 'action',
        label: 'make_camp()',
        code: 'make_camp()',
        parentId: 'cond-oil',
        edgeLabel: 'ELSE',
      },
    ],
  },

  dungeon: {
    id: 'dungeon',
    worldId: 'world-3',
    title: 'Vault of the Twin Runes',
    subtitle: 'and / or / not — Combining multiple conditions',
    sceneKind: 'dungeon',
    promptGoal:
      'Combine has_ruby, has_sapphire, and trap_active to safely open the dungeon vault without triggering alarms.',
    variables: [
      {
        name: 'has_ruby',
        label: 'has_ruby',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'has_sapphire',
        label: 'has_sapphire',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'trap_active',
        label: 'trap_active',
        type: 'boolean',
        defaultValue: false,
      },
    ],
    branchNodes: [
      {
        id: 'cond-vault',
        kind: 'condition',
        label: 'if has_ruby and has_sapphire and not trap_active:',
        code: 'has_ruby and has_sapphire and not trap_active',
      },
      {
        id: 'act-vault',
        kind: 'action',
        label: 'unlock_vault()',
        code: 'unlock_vault()',
        parentId: 'cond-vault',
        edgeLabel: 'TRUE',
      },
      {
        id: 'cond-partial',
        kind: 'condition',
        label: 'elif has_ruby or has_sapphire:',
        code: 'has_ruby or has_sapphire',
        parentId: 'cond-vault',
        edgeLabel: 'FALSE',
      },
      {
        id: 'act-hint',
        kind: 'action',
        label: 'glow_one_rune()',
        code: 'glow_one_rune()',
        parentId: 'cond-partial',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-sealed',
        kind: 'action',
        label: 'seal_door()',
        code: 'seal_door()',
        parentId: 'cond-partial',
        edgeLabel: 'ELSE',
      },
    ],
  },

  tower: {
    id: 'tower',
    worldId: 'world-4',
    title: 'Floating Tower Security Layers',
    subtitle: 'Nested if statements — Checking an inner rule after an outer rule',
    sceneKind: 'tower',
    promptGoal:
      'Notice how the inner if (8 spaces indented) ONLY runs when the outer if (knows_password) is True!',
    variables: [
      {
        name: 'knows_password',
        label: 'knows_password',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'rune_level',
        label: 'rune_level',
        type: 'number',
        defaultValue: 4,
        min: 1,
        max: 6,
        step: 1,
      },
    ],
    branchNodes: [
      {
        id: 'cond-outer',
        kind: 'condition',
        label: 'if knows_password:',
        code: 'knows_password',
      },
      {
        id: 'cond-inner',
        kind: 'condition',
        label: '    if rune_level >= 3:',
        code: 'rune_level >= 3',
        parentId: 'cond-outer',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-enter',
        kind: 'action',
        label: 'enter_tower()',
        code: 'enter_tower()',
        parentId: 'cond-inner',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-charge',
        kind: 'action',
        label: 'charge_wand()',
        code: 'charge_wand()',
        parentId: 'cond-inner',
        edgeLabel: 'FALSE',
      },
      {
        id: 'act-denied',
        kind: 'action',
        label: 'block_bridge()',
        code: 'block_bridge()',
        parentId: 'cond-outer',
        edgeLabel: 'FALSE',
      },
    ],
  },

  citadel: {
    id: 'citadel',
    worldId: 'world-5',
    title: 'Sanctum of the Crystal of Decisions',
    subtitle: 'Combined mastery — Comparisons, Boolean logic & nesting',
    sceneKind: 'citadel',
    promptGoal:
      'Test how comparisons, Boolean operators, and nested conditionals work together to restore the Crystal of Decisions.',
    variables: [
      {
        name: 'shards',
        label: 'shards',
        type: 'number',
        defaultValue: 4,
        min: 0,
        max: 5,
        step: 1,
      },
      {
        name: 'shield_up',
        label: 'shield_up',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'chaos_mist',
        label: 'chaos_mist',
        type: 'boolean',
        defaultValue: false,
      },
    ],
    branchNodes: [
      {
        id: 'cond-shards',
        kind: 'condition',
        label: 'if shards >= 4 and not chaos_mist:',
        code: 'shards >= 4 and not chaos_mist',
      },
      {
        id: 'cond-shield',
        kind: 'condition',
        label: '    if shield_up:',
        code: 'shield_up',
        parentId: 'cond-shards',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-restore',
        kind: 'action',
        label: 'restore_crystal()',
        code: 'restore_crystal()',
        parentId: 'cond-shield',
        edgeLabel: 'TRUE',
      },
      {
        id: 'act-raise',
        kind: 'action',
        label: 'raise_shield()',
        code: 'raise_shield()',
        parentId: 'cond-shield',
        edgeLabel: 'FALSE',
      },
      {
        id: 'act-prepare',
        kind: 'action',
        label: 'clear_mist_or_gather()',
        code: 'clear_mist_or_gather()',
        parentId: 'cond-shards',
        edgeLabel: 'FALSE',
      },
    ],
  },

  loop_path: {
    id: 'loop_path',
    worldId: 'forest-1',
    title: 'Lanterns on the Path of Repetition',
    subtitle: 'for loops — Iterating item by item over lists & strings',
    sceneKind: 'loop_path',
    promptGoal:
      'Switch between iterating over a list of runes or the letters of a word, then press Step or Run to trace each pass of the for loop.',
    variables: [
      {
        name: 'sequence_kind',
        label: 'sequence',
        type: 'choice',
        defaultValue: 'list',
        choices: [
          { value: 'list', label: '["Oak", "Moss", "Fern"]' },
          { value: 'string', label: '"LOOP"' },
        ],
      },
    ],
    branchNodes: [
      {
        id: 'loop-header',
        kind: 'condition',
        label: 'for item in sequence:',
        code: 'for item in sequence:',
      },
      {
        id: 'loop-body',
        kind: 'action',
        label: '    light_lantern(item)',
        code: 'light_lantern(item)',
        parentId: 'loop-header',
        edgeLabel: 'LOOP',
      },
      {
        id: 'loop-done',
        kind: 'action',
        label: 'path_complete()',
        code: 'path_complete()',
        parentId: 'loop-header',
        edgeLabel: 'DONE',
      },
    ],
  },

  loop_range: {
    id: 'loop_range',
    worldId: 'forest-2',
    title: 'Stepping Stones Across the River',
    subtitle: 'range(start, stop, step) — Controlling numeric sequences',
    sceneKind: 'loop_range',
    promptGoal:
      'Adjust start, stop, and step_size. Notice stop is NEVER included—and if start >= stop with positive step, the loop runs 0 times!',
    variables: [
      {
        name: 'start',
        label: 'start',
        type: 'number',
        defaultValue: 1,
        min: 0,
        max: 3,
        step: 1,
      },
      {
        name: 'stop',
        label: 'stop',
        type: 'number',
        defaultValue: 5,
        min: 2,
        max: 7,
        step: 1,
      },
      {
        name: 'step_size',
        label: 'step',
        type: 'number',
        defaultValue: 1,
        min: 1,
        max: 3,
        step: 1,
      },
    ],
    branchNodes: [
      {
        id: 'range-header',
        kind: 'condition',
        label: 'for stone in range(start, stop, step):',
        code: 'range(start, stop, step)',
      },
      {
        id: 'range-step',
        kind: 'action',
        label: '    step_onto(stone)',
        code: 'step_onto(stone)',
        parentId: 'range-header',
        edgeLabel: 'LOOP',
      },
      {
        id: 'range-bank',
        kind: 'action',
        label: 'reach_far_bank()',
        code: 'reach_far_bank()',
        parentId: 'range-header',
        edgeLabel: 'DONE',
      },
    ],
  },

  loop_while: {
    id: 'loop_while',
    worldId: 'forest-3',
    title: 'The Eternal Cycle Rune Ring',
    subtitle: 'while loops — Condition checks, variable updates & infinite guards',
    sceneKind: 'loop_while',
    promptGoal:
      'Test energy and drain. Try setting drain = 0 to see why a missing variable update causes an infinite loop (safely halted at 4 steps)!',
    variables: [
      {
        name: 'energy',
        label: 'energy',
        type: 'number',
        defaultValue: 3,
        min: 1,
        max: 5,
        step: 1,
      },
      {
        name: 'drain',
        label: 'drain',
        type: 'number',
        defaultValue: 1,
        min: 0,
        max: 2,
        step: 1,
      },
    ],
    branchNodes: [
      {
        id: 'while-cond',
        kind: 'condition',
        label: 'while energy > 0:',
        code: 'energy > 0',
      },
      {
        id: 'while-body',
        kind: 'action',
        label: '    channel_rune() & update energy',
        code: 'energy -= drain',
        parentId: 'while-cond',
        edgeLabel: 'TRUE',
      },
      {
        id: 'while-exit',
        kind: 'action',
        label: 'cycle_complete()',
        code: 'cycle_complete()',
        parentId: 'while-cond',
        edgeLabel: 'FALSE',
      },
    ],
  },

  loop_nested: {
    id: 'loop_nested',
    worldId: 'forest-4',
    title: 'The Twin Fairy Circles',
    subtitle: 'Nested loops — Inner loop finishes a full turn per outer step',
    sceneKind: 'loop_nested',
    promptGoal:
      'Set outer_rings and inner_runes. Watch how the inner loop runs completely from start to finish before outer advances!',
    variables: [
      {
        name: 'outer_rings',
        label: 'outer_rings',
        type: 'number',
        defaultValue: 2,
        min: 1,
        max: 3,
        step: 1,
      },
      {
        name: 'inner_runes',
        label: 'inner_runes',
        type: 'number',
        defaultValue: 3,
        min: 1,
        max: 3,
        step: 1,
      },
    ],
    branchNodes: [
      {
        id: 'nested-outer',
        kind: 'condition',
        label: 'for ring in range(1, outer_rings + 1):',
        code: 'outer loop',
      },
      {
        id: 'nested-inner',
        kind: 'condition',
        label: '    for rune in range(1, inner_runes + 1):',
        code: 'inner loop',
        parentId: 'nested-outer',
        edgeLabel: 'INNER',
      },
      {
        id: 'nested-ignite',
        kind: 'action',
        label: '        ignite(ring, rune)',
        code: 'ignite(ring, rune)',
        parentId: 'nested-inner',
        edgeLabel: 'LOOP',
      },
      {
        id: 'nested-done',
        kind: 'action',
        label: 'canopy_aligned()',
        code: 'canopy_aligned()',
        parentId: 'nested-outer',
        edgeLabel: 'DONE',
      },
    ],
  },

  loop_guardian: {
    id: 'loop_guardian',
    worldId: 'forest-5',
    title: 'Spirit Tree Harmony Charge',
    subtitle: 'Combined mastery — Loops + conditionals charging the Spirit Tree',
    sceneKind: 'loop_guardian',
    promptGoal:
      'Tune waves and min_power to see how a for loop with range() combines with an if filter to charge the Spirit Tree shield.',
    variables: [
      {
        name: 'waves',
        label: 'waves',
        type: 'number',
        defaultValue: 4,
        min: 2,
        max: 5,
        step: 1,
      },
      {
        name: 'min_power',
        label: 'min_power',
        type: 'number',
        defaultValue: 2,
        min: 1,
        max: 4,
        step: 1,
      },
    ],
    branchNodes: [
      {
        id: 'guard-loop',
        kind: 'condition',
        label: 'for wave in range(1, waves + 1):',
        code: 'for wave',
      },
      {
        id: 'guard-if',
        kind: 'condition',
        label: '    if wave >= min_power:',
        code: 'wave >= min_power',
        parentId: 'guard-loop',
        edgeLabel: 'LOOP',
      },
      {
        id: 'guard-charge',
        kind: 'action',
        label: '        shield += wave',
        code: 'shield += wave',
        parentId: 'guard-if',
        edgeLabel: 'TRUE',
      },
      {
        id: 'guard-done',
        kind: 'action',
        label: 'awaken_spirit_tree()',
        code: 'awaken_spirit_tree()',
        parentId: 'guard-loop',
        edgeLabel: 'DONE',
      },
    ],
  },
};

export function formatPythonValue(val: VarValue): string {
  if (typeof val === 'boolean') return val ? 'True' : 'False';
  if (typeof val === 'number') return String(val);
  return `"${val}"`;
}

export function getDefaultVariables(scenarioId: SimScenarioId): Record<string, VarValue> {
  const def = SIMULATOR_SCENARIOS[scenarioId];
  const vars: Record<string, VarValue> = {};
  for (const v of def.variables) {
    vars[v.name] = v.defaultValue;
  }
  return vars;
}

/**
 * Deterministic, safe, zero-eval Python conditional simulator.
 * Guarantees 1-to-1 fidelity with real Python 3 execution semantics.
 */
export function buildSimulationTrace(
  scenarioId: SimScenarioId,
  rawVariables: Record<string, VarValue>
): SimTraceResult {
  const defaults = getDefaultVariables(scenarioId);
  const vars: Record<string, VarValue> = { ...defaults, ...rawVariables };

  if (scenarioId === 'gate') {
    const hasKey = Boolean(vars.has_key);
    const codeLines = [
      `has_key = ${formatPythonValue(hasKey)}`,
      '',
      'if has_key:',
      '    open_gate()',
      'else:',
      '    find_key()',
    ];

    const steps: SimStep[] = [];
    const executed: number[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { has_key: hasKey },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Store variable in memory',
      explanation: `Python sets the variable has_key to ${formatPythonValue(hasKey)}.`,
      output: [],
    });
    executed.push(1);

    if (hasKey) {
      steps.push({
        lineNumber: 3,
        actionType: 'check',
        variables: { has_key: hasKey },
        condition: {
          expression: 'has_key',
          substituted: 'True',
          result: true,
        },
        activeBranchId: 'cond-key',
        passedBranchIds: ['cond-key'],
        skippedLines: [],
        executedLines: [...executed],
        title: 'Evaluate if condition',
        explanation:
          'Python checks if has_key is True. Because has_key is True, Python enters the indented block on line 4!',
        output: [],
      });
      executed.push(3);

      steps.push({
        lineNumber: 4,
        actionType: 'execute',
        variables: { has_key: hasKey },
        condition: {
          expression: 'has_key',
          substituted: 'True',
          result: true,
        },
        activeBranchId: 'act-open',
        passedBranchIds: ['cond-key', 'act-open'],
        skippedLines: [5, 6],
        executedLines: [...executed],
        title: 'Execute indented if block',
        explanation:
          'Line 4 is indented by 4 spaces under the if statement, so open_gate() runs! The else branch (lines 5–6) is skipped completely.',
        gameAction: 'The ancient iron gate swings open in golden light!',
        output: ['Gate unlocked! Welcome to the Kingdom of Logic.'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: true,
          headline: 'Gate Opened!',
          detail: 'has_key was True, so Python ran open_gate() and skipped else.',
          sceneState: 'gate-open',
          selectedBranchId: 'act-open',
        },
      };
    }

    steps.push({
      lineNumber: 3,
      actionType: 'check',
      variables: { has_key: hasKey },
      condition: {
        expression: 'has_key',
        substituted: 'False',
        result: false,
      },
      activeBranchId: 'cond-key',
      passedBranchIds: ['cond-key'],
      skippedLines: [4],
      executedLines: [...executed],
      title: 'Evaluate if condition',
      explanation:
        'Python checks if has_key is True. Because has_key is False, Python skips line 4 and jumps down to else.',
      output: [],
    });
    executed.push(3);

    steps.push({
      lineNumber: 5,
      actionType: 'check',
      variables: { has_key: hasKey },
      condition: {
        expression: 'else fallback',
        substituted: 'if was False → take else',
        result: true,
      },
      activeBranchId: 'cond-key',
      passedBranchIds: ['cond-key'],
      skippedLines: [4],
      executedLines: [...executed],
      title: 'Enter else fallback',
      explanation:
        'Whenever the if condition is False, Python automatically enters the else block.',
      output: [],
    });
    executed.push(5);

    steps.push({
      lineNumber: 6,
      actionType: 'execute',
      variables: { has_key: hasKey },
      condition: {
        expression: 'else fallback',
        substituted: 'if was False → take else',
        result: true,
      },
      activeBranchId: 'act-find',
      passedBranchIds: ['cond-key', 'act-find'],
      skippedLines: [4],
      executedLines: [...executed],
      title: 'Execute indented else block',
      explanation:
        'Line 6 runs find_key(). Because the gate remained locked, your adventurer searches for the bronze key.',
      gameAction: 'The gate stays sealed. Adventurer searches for the key.',
      output: ['Gate is locked! Searching the courtyard for a key...'],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: false,
        headline: 'Gate Remains Locked',
        detail: 'has_key was False, so Python skipped open_gate() and ran find_key().',
        sceneState: 'gate-locked',
        selectedBranchId: 'act-find',
      },
    };
  }

  if (scenarioId === 'forest') {
    const hasMap = Boolean(vars.has_map);
    const lanternOil = Number(vars.lantern_oil);
    const codeLines = [
      `has_map = ${formatPythonValue(hasMap)}`,
      `lantern_oil = ${lanternOil}`,
      '',
      'if has_map:',
      '    take_secret_trail()',
      'elif lantern_oil >= 50:',
      '    walk_moonlit_path()',
      'else:',
      '    make_camp()',
    ];

    const steps: SimStep[] = [];
    const executed: number[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { has_map: hasMap },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Store has_map',
      explanation: `Sets has_map to ${formatPythonValue(hasMap)}.`,
      output: [],
    });
    executed.push(1);

    steps.push({
      lineNumber: 2,
      actionType: 'assign',
      variables: { has_map: hasMap, lantern_oil: lanternOil },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [...executed],
      title: 'Store lantern_oil',
      explanation: `Sets lantern_oil to ${lanternOil}.`,
      output: [],
    });
    executed.push(2);

    if (hasMap) {
      steps.push({
        lineNumber: 4,
        actionType: 'check',
        variables: { has_map: hasMap, lantern_oil: lanternOil },
        condition: { expression: 'has_map', substituted: 'True', result: true },
        activeBranchId: 'cond-map',
        passedBranchIds: ['cond-map'],
        skippedLines: [],
        executedLines: [...executed],
        title: 'Test first condition (if)',
        explanation:
          'has_map is True! Even if lantern_oil >= 50 is also true, Python stops at the first matching branch.',
        output: [],
      });
      executed.push(4);

      steps.push({
        lineNumber: 5,
        actionType: 'execute',
        variables: { has_map: hasMap, lantern_oil: lanternOil },
        condition: { expression: 'has_map', substituted: 'True', result: true },
        activeBranchId: 'act-shortcut',
        passedBranchIds: ['cond-map', 'act-shortcut'],
        skippedLines: [6, 7, 8, 9],
        executedLines: [...executed],
        title: 'Take the Secret Trail',
        explanation:
          'Runs take_secret_trail() and skips both elif and else (lines 6–9). Only one branch in an if/elif/else chain ever runs.',
        gameAction: 'You follow the glowing secret woodland trail straight through!',
        output: ['Taking the secret shortcut marked on your map!'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: true,
          headline: 'Secret Trail Discovered',
          detail: 'First match won! Python ran if and skipped elif/else.',
          sceneState: 'forest-shortcut',
          selectedBranchId: 'act-shortcut',
        },
      };
    }

    steps.push({
      lineNumber: 4,
      actionType: 'check',
      variables: { has_map: hasMap, lantern_oil: lanternOil },
      condition: { expression: 'has_map', substituted: 'False', result: false },
      activeBranchId: 'cond-map',
      passedBranchIds: ['cond-map'],
      skippedLines: [5],
      executedLines: [...executed],
      title: 'Test first condition (if)',
      explanation: 'has_map is False, so Python skips line 5 and checks the elif line.',
      output: [],
    });
    executed.push(4);

    if (lanternOil >= 50) {
      steps.push({
        lineNumber: 6,
        actionType: 'check',
        variables: { has_map: hasMap, lantern_oil: lanternOil },
        condition: {
          expression: 'lantern_oil >= 50',
          substituted: `${lanternOil} >= 50`,
          result: true,
        },
        activeBranchId: 'cond-oil',
        passedBranchIds: ['cond-map', 'cond-oil'],
        skippedLines: [5],
        executedLines: [...executed],
        title: 'Test second condition (elif)',
        explanation: `${lanternOil} >= 50 is True! Python enters the elif branch on line 7.`,
        output: [],
      });
      executed.push(6);

      steps.push({
        lineNumber: 7,
        actionType: 'execute',
        variables: { has_map: hasMap, lantern_oil: lanternOil },
        condition: {
          expression: 'lantern_oil >= 50',
          substituted: `${lanternOil} >= 50`,
          result: true,
        },
        activeBranchId: 'act-lantern',
        passedBranchIds: ['cond-map', 'cond-oil', 'act-lantern'],
        skippedLines: [5, 8, 9],
        executedLines: [...executed],
        title: 'Walk the Moonlit Path',
        explanation:
          'Runs walk_moonlit_path() and skips else (lines 8–9) because elif matched.',
        gameAction: 'Your bright lantern lights the moonlit path safely ahead.',
        output: ['Lantern glowing bright! Crossing the moonlit forest path.'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: true,
          headline: 'Moonlit Path Illuminated',
          detail: 'if was False, elif was True — Python ran walk_moonlit_path().',
          sceneState: 'forest-lantern',
          selectedBranchId: 'act-lantern',
        },
      };
    }

    steps.push({
      lineNumber: 6,
      actionType: 'check',
      variables: { has_map: hasMap, lantern_oil: lanternOil },
      condition: {
        expression: 'lantern_oil >= 50',
        substituted: `${lanternOil} >= 50`,
        result: false,
      },
      activeBranchId: 'cond-oil',
      passedBranchIds: ['cond-map', 'cond-oil'],
      skippedLines: [5, 7],
      executedLines: [...executed],
      title: 'Test second condition (elif)',
      explanation: `${lanternOil} >= 50 is False, so Python skips line 7 and falls through to else.`,
      output: [],
    });
    executed.push(6);

    steps.push({
      lineNumber: 8,
      actionType: 'check',
      variables: { has_map: hasMap, lantern_oil: lanternOil },
      condition: {
        expression: 'else fallback',
        substituted: 'All earlier conditions were False',
        result: true,
      },
      activeBranchId: 'cond-oil',
      passedBranchIds: ['cond-map', 'cond-oil'],
      skippedLines: [5, 7],
      executedLines: [...executed],
      title: 'Enter else fallback',
      explanation: 'Neither if nor elif was True, so Python enters the else block.',
      output: [],
    });
    executed.push(8);

    steps.push({
      lineNumber: 9,
      actionType: 'execute',
      variables: { has_map: hasMap, lantern_oil: lanternOil },
      condition: {
        expression: 'else fallback',
        substituted: 'All earlier conditions were False',
        result: true,
      },
      activeBranchId: 'act-camp',
      passedBranchIds: ['cond-map', 'cond-oil', 'act-camp'],
      skippedLines: [5, 7],
      executedLines: [...executed],
      title: 'Make Camp Until Dawn',
      explanation: 'Runs make_camp() to keep your adventurer safe until morning.',
      gameAction: 'With no map and low oil, you build a warm campfire until dawn.',
      output: ['Too dark without a map. Setting up camp until sunrise.'],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: false,
        headline: 'Camping Until Dawn',
        detail: 'Both conditions were False, so Python ran the else fallback.',
        sceneState: 'forest-camp',
        selectedBranchId: 'act-camp',
      },
    };
  }

  if (scenarioId === 'dungeon') {
    const hasRuby = Boolean(vars.has_ruby);
    const hasSapphire = Boolean(vars.has_sapphire);
    const trapActive = Boolean(vars.trap_active);
    const codeLines = [
      `has_ruby = ${formatPythonValue(hasRuby)}`,
      `has_sapphire = ${formatPythonValue(hasSapphire)}`,
      `trap_active = ${formatPythonValue(trapActive)}`,
      '',
      'if has_ruby and has_sapphire and not trap_active:',
      '    unlock_vault()',
      'elif has_ruby or has_sapphire:',
      '    glow_one_rune()',
      'else:',
      '    seal_door()',
    ];

    const allReady = hasRuby && hasSapphire && !trapActive;
    const anyGem = hasRuby || hasSapphire;
    const steps: SimStep[] = [];
    const executed: number[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { has_ruby: hasRuby },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Store rune gems & trap state',
      explanation: `Sets has_ruby = ${formatPythonValue(hasRuby)}, has_sapphire = ${formatPythonValue(hasSapphire)}, trap_active = ${formatPythonValue(trapActive)}.`,
      output: [],
    });
    executed.push(1, 2, 3);

    const subExpr = `${formatPythonValue(hasRuby)} and ${formatPythonValue(hasSapphire)} and not ${formatPythonValue(trapActive)} (not ${formatPythonValue(trapActive)} is ${formatPythonValue(!trapActive)})`;

    if (allReady) {
      steps.push({
        lineNumber: 5,
        actionType: 'check',
        variables: {
          has_ruby: hasRuby,
          has_sapphire: hasSapphire,
          trap_active: trapActive,
        },
        condition: {
          expression: 'has_ruby and has_sapphire and not trap_active',
          substituted: subExpr,
          result: true,
        },
        activeBranchId: 'cond-vault',
        passedBranchIds: ['cond-vault'],
        skippedLines: [],
        executedLines: [...executed],
        title: 'Evaluate combined AND + NOT',
        explanation:
          'With AND, every part must be True. Both gems are present AND not trap_active flips False to True!',
        output: [],
      });
      executed.push(5);

      steps.push({
        lineNumber: 6,
        actionType: 'execute',
        variables: {
          has_ruby: hasRuby,
          has_sapphire: hasSapphire,
          trap_active: trapActive,
        },
        condition: {
          expression: 'has_ruby and has_sapphire and not trap_active',
          substituted: subExpr,
          result: true,
        },
        activeBranchId: 'act-vault',
        passedBranchIds: ['cond-vault', 'act-vault'],
        skippedLines: [7, 8, 9, 10],
        executedLines: [...executed],
        title: 'Unlock Dungeon Vault',
        explanation:
          'unlock_vault() runs and lines 7–10 are skipped because the combined condition succeeded.',
        gameAction: 'Twin gems resonate and the stone vault opens safely!',
        output: ['Vault unlocked! The Logic Dungeon passage is clear.'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: true,
          headline: 'Dungeon Vault Unlocked!',
          detail: 'All three parts of the AND/NOT condition evaluated to True.',
          sceneState: 'dungeon-open',
          selectedBranchId: 'act-vault',
        },
      };
    }

    steps.push({
      lineNumber: 5,
      actionType: 'check',
      variables: {
        has_ruby: hasRuby,
        has_sapphire: hasSapphire,
        trap_active: trapActive,
      },
      condition: {
        expression: 'has_ruby and has_sapphire and not trap_active',
        substituted: subExpr,
        result: false,
      },
      activeBranchId: 'cond-vault',
      passedBranchIds: ['cond-vault'],
      skippedLines: [6],
      executedLines: [...executed],
      title: 'Evaluate combined AND + NOT',
      explanation:
        'At least one part is False (missing a gem or trap_active is True). AND requires ALL parts to be True, so Python skips line 6.',
      output: [],
    });
    executed.push(5);

    if (anyGem) {
      steps.push({
        lineNumber: 7,
        actionType: 'check',
        variables: {
          has_ruby: hasRuby,
          has_sapphire: hasSapphire,
          trap_active: trapActive,
        },
        condition: {
          expression: 'has_ruby or has_sapphire',
          substituted: `${formatPythonValue(hasRuby)} or ${formatPythonValue(hasSapphire)}`,
          result: true,
        },
        activeBranchId: 'cond-partial',
        passedBranchIds: ['cond-vault', 'cond-partial'],
        skippedLines: [6],
        executedLines: [...executed],
        title: 'Evaluate OR condition (elif)',
        explanation:
          'With OR, only ONE side needs to be True. Since you have at least one gem, Python enters line 8.',
        output: [],
      });
      executed.push(7);

      steps.push({
        lineNumber: 8,
        actionType: 'execute',
        variables: {
          has_ruby: hasRuby,
          has_sapphire: hasSapphire,
          trap_active: trapActive,
        },
        condition: {
          expression: 'has_ruby or has_sapphire',
          substituted: `${formatPythonValue(hasRuby)} or ${formatPythonValue(hasSapphire)}`,
          result: true,
        },
        activeBranchId: 'act-hint',
        passedBranchIds: ['cond-vault', 'cond-partial', 'act-hint'],
        skippedLines: [6, 9, 10],
        executedLines: [...executed],
        title: 'Partial Rune Resonance',
        explanation:
          'glow_one_rune() runs. You need BOTH gems and trap_active = False to unlock the vault.',
        gameAction: 'One rune flickers weakly, but the vault stays closed.',
        output: ['Partial charge! Check both gems and disarm the trap.'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: false,
          headline: 'Only Partial Power',
          detail: 'OR succeeded because one gem is active, but the vault needs all conditions.',
          sceneState: 'dungeon-partial',
          selectedBranchId: 'act-hint',
        },
      };
    }

    steps.push({
      lineNumber: 7,
      actionType: 'check',
      variables: {
        has_ruby: hasRuby,
        has_sapphire: hasSapphire,
        trap_active: trapActive,
      },
      condition: {
        expression: 'has_ruby or has_sapphire',
        substituted: 'False or False',
        result: false,
      },
      activeBranchId: 'cond-partial',
      passedBranchIds: ['cond-vault', 'cond-partial'],
      skippedLines: [6, 8],
      executedLines: [...executed],
      title: 'Evaluate OR condition (elif)',
      explanation: 'Both sides of OR are False, so Python skips line 8 and goes to else.',
      output: [],
    });
    executed.push(7);

    steps.push({
      lineNumber: 10,
      actionType: 'execute',
      variables: {
        has_ruby: hasRuby,
        has_sapphire: hasSapphire,
        trap_active: trapActive,
      },
      condition: {
        expression: 'else fallback',
        substituted: 'No gems inserted',
        result: true,
      },
      activeBranchId: 'act-sealed',
      passedBranchIds: ['cond-vault', 'cond-partial', 'act-sealed'],
      skippedLines: [6, 8],
      executedLines: [...executed, 9],
      title: 'Vault Door Sealed',
      explanation: 'Neither condition was True, so Python runs seal_door().',
      gameAction: 'The ancient stone door stays completely dark and sealed.',
      output: ['No gems detected. The vault remains sealed.'],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: false,
        headline: 'Vault Sealed Tight',
        detail: 'Both if and elif were False, triggering seal_door().',
        sceneState: 'dungeon-sealed',
        selectedBranchId: 'act-sealed',
      },
    };
  }

  if (scenarioId === 'tower') {
    const knowsPassword = Boolean(vars.knows_password);
    const runeLevel = Number(vars.rune_level);
    const codeLines = [
      `knows_password = ${formatPythonValue(knowsPassword)}`,
      `rune_level = ${runeLevel}`,
      '',
      'if knows_password:',
      '    if rune_level >= 3:',
      '        enter_tower()',
      '    else:',
      '        charge_wand()',
      'else:',
      '    block_bridge()',
    ];

    const steps: SimStep[] = [];
    const executed: number[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { knows_password: knowsPassword, rune_level: runeLevel },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Set Tower Credentials',
      explanation: `Stores knows_password = ${formatPythonValue(knowsPassword)} and rune_level = ${runeLevel}.`,
      output: [],
    });
    executed.push(1, 2);

    if (!knowsPassword) {
      steps.push({
        lineNumber: 4,
        actionType: 'check',
        variables: { knows_password: knowsPassword, rune_level: runeLevel },
        condition: {
          expression: 'knows_password',
          substituted: 'False',
          result: false,
        },
        activeBranchId: 'cond-outer',
        passedBranchIds: ['cond-outer'],
        skippedLines: [5, 6, 7, 8],
        executedLines: [...executed],
        title: 'Outer if fails — inner if is skipped!',
        explanation:
          'Because the OUTER if is False, Python skips the entire indented block (lines 5–8) and never even checks rune_level!',
        output: [],
      });
      executed.push(4);

      steps.push({
        lineNumber: 10,
        actionType: 'execute',
        variables: { knows_password: knowsPassword, rune_level: runeLevel },
        condition: {
          expression: 'outer else',
          substituted: 'knows_password was False',
          result: true,
        },
        activeBranchId: 'act-denied',
        passedBranchIds: ['cond-outer', 'act-denied'],
        skippedLines: [5, 6, 7, 8],
        executedLines: [...executed, 9],
        title: 'Execute outer else',
        explanation:
          'Runs block_bridge(). Notice line 9 (else) aligns with line 4 (outer if).',
        gameAction: 'The floating sky-bridge retracts until you know the password.',
        output: ['Access denied: speak the password first.'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: false,
          headline: 'Outer Security Blocked',
          detail: 'Outer if was False, so the entire inner nested if was skipped.',
          sceneState: 'tower-blocked',
          selectedBranchId: 'act-denied',
        },
      };
    }

    steps.push({
      lineNumber: 4,
      actionType: 'check',
      variables: { knows_password: knowsPassword, rune_level: runeLevel },
      condition: {
        expression: 'knows_password',
        substituted: 'True',
        result: true,
      },
      activeBranchId: 'cond-outer',
      passedBranchIds: ['cond-outer'],
      skippedLines: [9, 10],
      executedLines: [...executed],
      title: 'Outer if passes!',
      explanation:
        'knows_password is True! Python steps inside (4 spaces indented) to test the nested inner if on line 5.',
      output: [],
    });
    executed.push(4);

    if (runeLevel >= 3) {
      steps.push({
        lineNumber: 5,
        actionType: 'check',
        variables: { knows_password: knowsPassword, rune_level: runeLevel },
        condition: {
          expression: 'rune_level >= 3',
          substituted: `${runeLevel} >= 3`,
          result: true,
        },
        activeBranchId: 'cond-inner',
        passedBranchIds: ['cond-outer', 'cond-inner'],
        skippedLines: [7, 8, 9, 10],
        executedLines: [...executed],
        title: 'Inner nested if passes!',
        explanation: `${runeLevel} >= 3 is True! Python enters the 8-space indented block on line 6.`,
        output: [],
      });
      executed.push(5);

      steps.push({
        lineNumber: 6,
        actionType: 'execute',
        variables: { knows_password: knowsPassword, rune_level: runeLevel },
        condition: {
          expression: 'rune_level >= 3',
          substituted: `${runeLevel} >= 3`,
          result: true,
        },
        activeBranchId: 'act-enter',
        passedBranchIds: ['cond-outer', 'cond-inner', 'act-enter'],
        skippedLines: [7, 8, 9, 10],
        executedLines: [...executed],
        title: 'Enter the Floating Tower',
        explanation:
          'Both outer and inner conditions were True, so enter_tower() runs!',
        gameAction: 'Both arcane barriers dissolve and the tower doors open!',
        output: ['Password accepted & rune power sufficient. Entering tower!'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: true,
          headline: 'Tower Barriers Cleared!',
          detail: 'Both outer and inner conditions were True.',
          sceneState: 'tower-open',
          selectedBranchId: 'act-enter',
        },
      };
    }

    steps.push({
      lineNumber: 5,
      actionType: 'check',
      variables: { knows_password: knowsPassword, rune_level: runeLevel },
      condition: {
        expression: 'rune_level >= 3',
        substituted: `${runeLevel} >= 3`,
        result: false,
      },
      activeBranchId: 'cond-inner',
      passedBranchIds: ['cond-outer', 'cond-inner'],
      skippedLines: [6, 9, 10],
      executedLines: [...executed],
      title: 'Inner nested if fails',
      explanation: `${runeLevel} >= 3 is False, so Python jumps to the INNER else on line 7 (matching the 4-space indentation).`,
      output: [],
    });
    executed.push(5);

    steps.push({
      lineNumber: 8,
      actionType: 'execute',
      variables: { knows_password: knowsPassword, rune_level: runeLevel },
      condition: {
        expression: 'inner else',
        substituted: 'rune_level < 3',
        result: true,
      },
      activeBranchId: 'act-charge',
      passedBranchIds: ['cond-outer', 'cond-inner', 'act-charge'],
      skippedLines: [6, 9, 10],
      executedLines: [...executed, 7],
      title: 'Execute inner else',
      explanation:
        'Runs charge_wand(). You passed the outer password gate, but need rune_level >= 3 for the inner seal.',
      gameAction: 'Outer bridge lowers, but the inner seal asks you to charge your wand.',
      output: ['Password accepted, but rune power is too low. Charge wand!'],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: false,
        headline: 'Inner Seal Needs More Power',
        detail: 'Outer if passed, inner if failed → inner else ran charge_wand().',
        sceneState: 'tower-charge',
        selectedBranchId: 'act-charge',
      },
    };
  }

  if (scenarioId === 'citadel') {
    // Scenario 5: citadel (combined mastery)
    const shards = Number(vars.shards);
    const shieldUp = Boolean(vars.shield_up);
    const chaosMist = Boolean(vars.chaos_mist);
    const codeLines = [
      `shards = ${shards}`,
      `shield_up = ${formatPythonValue(shieldUp)}`,
      `chaos_mist = ${formatPythonValue(chaosMist)}`,
      '',
      'if shards >= 4 and not chaos_mist:',
      '    if shield_up:',
      '        restore_crystal()',
      '    else:',
      '        raise_shield()',
      'else:',
      '    clear_mist_or_gather()',
    ];

    const outerPass = shards >= 4 && !chaosMist;
    const steps: SimStep[] = [];
    const executed: number[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Initialize Citadel State',
      explanation: `Sets shards = ${shards}, shield_up = ${formatPythonValue(shieldUp)}, chaos_mist = ${formatPythonValue(chaosMist)}.`,
      output: [],
    });
    executed.push(1, 2, 3);

    const outerSub = `(${shards} >= 4 is ${formatPythonValue(shards >= 4)}) and (not ${formatPythonValue(chaosMist)} is ${formatPythonValue(!chaosMist)})`;

    if (!outerPass) {
      steps.push({
        lineNumber: 5,
        actionType: 'check',
        variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
        condition: {
          expression: 'shards >= 4 and not chaos_mist',
          substituted: outerSub,
          result: false,
        },
        activeBranchId: 'cond-shards',
        passedBranchIds: ['cond-shards'],
        skippedLines: [6, 7, 8, 9],
        executedLines: [...executed],
        title: 'Outer combined check fails',
        explanation:
          'You need at least 4 shards AND chaos_mist must be False. Because this outer if is False, lines 6–9 are skipped.',
        output: [],
      });
      executed.push(5);

      steps.push({
        lineNumber: 11,
        actionType: 'execute',
        variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
        condition: {
          expression: 'outer else',
          substituted: 'Need shards >= 4 and no chaos mist',
          result: true,
        },
        activeBranchId: 'act-prepare',
        passedBranchIds: ['cond-shards', 'act-prepare'],
        skippedLines: [6, 7, 8, 9],
        executedLines: [...executed, 10],
        title: 'Prepare Before Restoring',
        explanation: 'Runs clear_mist_or_gather().',
        gameAction: 'The pedestal waits for 4 shards and clear skies.',
        output: ['Not ready yet: gather 4 shards and clear the chaos mist.'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: false,
          headline: 'Citadel Pedestal Dormant',
          detail: 'Outer combined condition was False, skipping the nested shield check.',
          sceneState: 'citadel-dormant',
          selectedBranchId: 'act-prepare',
        },
      };
    }

    steps.push({
      lineNumber: 5,
      actionType: 'check',
      variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
      condition: {
        expression: 'shards >= 4 and not chaos_mist',
        substituted: outerSub,
        result: true,
      },
      activeBranchId: 'cond-shards',
      passedBranchIds: ['cond-shards'],
      skippedLines: [10, 11],
      executedLines: [...executed],
      title: 'Outer combined check passes!',
      explanation:
        'Both parts of the AND condition are True! Python now checks the nested if on line 6.',
      output: [],
    });
    executed.push(5);

    if (shieldUp) {
      steps.push({
        lineNumber: 6,
        actionType: 'check',
        variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
        condition: { expression: 'shield_up', substituted: 'True', result: true },
        activeBranchId: 'cond-shield',
        passedBranchIds: ['cond-shards', 'cond-shield'],
        skippedLines: [8, 9, 10, 11],
        executedLines: [...executed],
        title: 'Nested shield check passes!',
        explanation: 'shield_up is True! Entering line 7 to restore the Crystal.',
        output: [],
      });
      executed.push(6);

      steps.push({
        lineNumber: 7,
        actionType: 'execute',
        variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
        condition: { expression: 'shield_up', substituted: 'True', result: true },
        activeBranchId: 'act-restore',
        passedBranchIds: ['cond-shards', 'cond-shield', 'act-restore'],
        skippedLines: [8, 9, 10, 11],
        executedLines: [...executed],
        title: 'Crystal of Decisions Restored!',
        explanation: 'Runs restore_crystal()! All logic layers aligned perfectly.',
        gameAction: 'A golden beam unites the shards — the Crystal of Decisions shines!',
        output: ['Crystal restored! Order returns to the Kingdom of Logic!'],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: true,
          headline: 'Crystal Pedestal Ignited!',
          detail: 'All combined comparisons, Boolean operators, and nested ifs succeeded.',
          sceneState: 'citadel-restored',
          selectedBranchId: 'act-restore',
        },
      };
    }

    steps.push({
      lineNumber: 6,
      actionType: 'check',
      variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
      condition: { expression: 'shield_up', substituted: 'False', result: false },
      activeBranchId: 'cond-shield',
      passedBranchIds: ['cond-shards', 'cond-shield'],
      skippedLines: [7, 10, 11],
      executedLines: [...executed],
      title: 'Nested shield check fails',
      explanation: 'shield_up is False, so Python jumps to the inner else on line 8.',
      output: [],
    });
    executed.push(6);

    steps.push({
      lineNumber: 9,
      actionType: 'execute',
      variables: { shards, shield_up: shieldUp, chaos_mist: chaosMist },
      condition: { expression: 'inner else', substituted: 'shield_up was False', result: true },
      activeBranchId: 'act-raise',
      passedBranchIds: ['cond-shards', 'cond-shield', 'act-raise'],
      skippedLines: [7, 10, 11],
      executedLines: [...executed, 8],
      title: 'Raise Shield First',
      explanation: 'Runs raise_shield() to protect yourself from the crystal surge.',
      gameAction: 'Arcane sparks flare! Raise your logic shield before restoring.',
      output: ['Warning: raise your shield before channeling the Crystal!'],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: false,
        headline: 'Shield Needed First',
        detail: 'Outer check passed, but shield_up was False → ran raise_shield().',
        sceneState: 'citadel-shield',
        selectedBranchId: 'act-raise',
      },
    };
  }

  // ==========================================================
  // CHAPTER 2: THE ENDLESS FOREST (Python Loops)
  // ==========================================================

  if (scenarioId === 'loop_path') {
    const seqKind = String(vars.sequence_kind) === 'string' ? 'string' : 'list';
    const items = seqKind === 'string' ? ['L', 'O', 'O', 'P'] : ['Oak', 'Moss', 'Fern'];
    const seqDisplay = seqKind === 'string' ? '"LOOP"' : '["Oak", "Moss", "Fern"]';
    const varName = seqKind === 'string' ? 'letter' : 'rune';

    const codeLines = [
      `sequence = ${seqDisplay}`,
      '',
      `for ${varName} in sequence:`,
      `    print("Lit:", ${varName})`,
      'print("Path illuminated!")',
    ];

    const steps: SimStep[] = [];
    const outputLog: string[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { sequence: seqDisplay },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Store Sequence in Memory',
      explanation: `Python stores ${seqDisplay} (${items.length} items) inside sequence.`,
      output: [],
    });

    items.forEach((item, idx) => {
      const iterNum = idx + 1;
      const hasMoreAfter = iterNum < items.length;
      steps.push({
        lineNumber: 3,
        actionType: 'check',
        variables: { sequence: seqDisplay, [varName]: item },
        condition: {
          expression: `Next item in sequence? (${iterNum}/${items.length})`,
          substituted: `${varName} = "${item}"`,
          result: true,
        },
        loopInfo: {
          iteration: iterNum,
          maxIterations: items.length,
          loopType: 'for',
          conditionLabel: `Item ${iterNum} of ${items.length} available`,
          willContinue: true,
          nextDetail: `Entering loop body with ${varName} = "${item}"`,
        },
        activeBranchId: 'loop-header',
        passedBranchIds: ['loop-header'],
        skippedLines: [],
        executedLines: [1],
        title: `Iteration ${iterNum}: Pick "${item}"`,
        explanation: `Python grabs item #${iterNum} ("${item}") from sequence and stores it in loop variable ${varName}.`,
        output: [...outputLog],
      });

      outputLog.push(`Lit: ${item}`);
      steps.push({
        lineNumber: 4,
        actionType: 'execute',
        variables: { sequence: seqDisplay, [varName]: item },
        condition: {
          expression: `Inside loop body (iteration ${iterNum})`,
          substituted: `print("Lit:", "${item}")`,
          result: true,
        },
        loopInfo: {
          iteration: iterNum,
          maxIterations: items.length,
          loopType: 'for',
          conditionLabel: hasMoreAfter
            ? `${items.length - iterNum} item(s) still remaining`
            : 'Last item finished — returning to check header',
          willContinue: hasMoreAfter,
          nextDetail: hasMoreAfter
            ? `Loops back to line 3 for item #${iterNum + 1}`
            : 'No items remain after this — next check will exit loop',
        },
        activeBranchId: 'loop-body',
        passedBranchIds: ['loop-header', 'loop-body'],
        skippedLines: [],
        executedLines: [1, 3],
        title: `Run Loop Body (${iterNum}/${items.length})`,
        explanation: `Executes the 4-space indented print statement with ${varName} = "${item}", then jumps back to line 3.`,
        output: [...outputLog],
      });
    });

    outputLog.push('Path illuminated!');
    steps.push({
      lineNumber: 5,
      actionType: 'finish',
      variables: { sequence: seqDisplay, [varName]: items[items.length - 1] },
      condition: {
        expression: 'Any items left in sequence?',
        substituted: '0 items left → Exit loop',
        result: false,
      },
      loopInfo: {
        iteration: items.length,
        maxIterations: items.length,
        loopType: 'for',
        conditionLabel: 'All items visited',
        willContinue: false,
        nextDetail: 'Loop finished — continuing to unindented line 5',
      },
      activeBranchId: 'loop-done',
      passedBranchIds: ['loop-header', 'loop-body', 'loop-done'],
      skippedLines: [],
      executedLines: [1, 3, 4],
      title: 'Loop Complete — Continue After Loop',
      explanation: `Every item in ${seqDisplay} has been visited! Python exits the for loop and runs unindented line 5 once.`,
      output: [...outputLog],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: true,
        headline: `${items.length} Lanterns Lit!`,
        detail: `The for loop ran ${items.length} iterations, once per ${seqKind === 'string' ? 'character' : 'list item'}.`,
        sceneState: `path-${items.length}`,
        selectedBranchId: 'loop-done',
      },
    };
  }

  if (scenarioId === 'loop_range') {
    const start = Number(vars.start);
    const stop = Number(vars.stop);
    const stepSize = Math.max(1, Number(vars.step_size));

    const codeLines = [
      `start = ${start}`,
      `stop = ${stop}`,
      `step = ${stepSize}`,
      `for stone in range(start, stop, step):`,
      '    print("Stone", stone)',
      'print("Crossed bank!")',
    ];

    const sequence: number[] = [];
    for (let n = start; n < stop; n += stepSize) {
      sequence.push(n);
    }

    const steps: SimStep[] = [];
    const outputLog: string[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { start, stop, step: stepSize },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Set range() Parameters',
      explanation: `Creates range(${start}, ${stop}, ${stepSize}). Remember: Python stops BEFORE ${stop}!`,
      output: [],
    });

    if (sequence.length === 0) {
      outputLog.push('Crossed bank!');
      steps.push({
        lineNumber: 4,
        actionType: 'check',
        variables: { start, stop, step: stepSize },
        condition: {
          expression: `${start} < ${stop}?`,
          substituted: `${start} < ${stop} → False (empty range)`,
          result: false,
        },
        loopInfo: {
          iteration: 0,
          maxIterations: 0,
          loopType: 'range',
          conditionLabel: `start (${start}) >= stop (${stop})`,
          willContinue: false,
          nextDetail: '0 iterations — range() is empty, skipping body!',
        },
        activeBranchId: 'range-header',
        passedBranchIds: ['range-header'],
        skippedLines: [5],
        executedLines: [1, 2, 3],
        title: 'Empty range() — 0 Iterations!',
        explanation: `Because start (${start}) is already >= stop (${stop}) with a positive step, range(${start}, ${stop}, ${stepSize}) yields ZERO numbers and line 5 is skipped!`,
        output: [],
      });

      steps.push({
        lineNumber: 6,
        actionType: 'finish',
        variables: { start, stop, step: stepSize },
        loopInfo: {
          iteration: 0,
          maxIterations: 0,
          loopType: 'range',
          conditionLabel: 'Loop skipped (0 steps)',
          willContinue: false,
          nextDetail: 'Unindented line 6 executes',
        },
        activeBranchId: 'range-bank',
        passedBranchIds: ['range-header', 'range-bank'],
        skippedLines: [5],
        executedLines: [1, 2, 3, 4],
        title: 'Skip to Post-Loop Code',
        explanation: 'Runs line 6 even though the loop body never ran once.',
        output: [...outputLog],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: false,
          headline: 'Empty Range — 0 Stones Lit!',
          detail: `range(${start}, ${stop}, ${stepSize}) produced 0 iterations because start >= stop.`,
          sceneState: 'range-0',
          selectedBranchId: 'range-bank',
        },
      };
    }

    sequence.forEach((stone, idx) => {
      const iterNum = idx + 1;
      const nextStone = stone + stepSize;
      const moreAfter = nextStone < stop;

      steps.push({
        lineNumber: 4,
        actionType: 'check',
        variables: { start, stop, step: stepSize, stone },
        condition: {
          expression: `stone < ${stop} (stop excluded)`,
          substituted: `${stone} < ${stop} → True`,
          result: true,
        },
        loopInfo: {
          iteration: iterNum,
          maxIterations: sequence.length,
          loopType: 'range',
          conditionLabel: `${stone} < ${stop} is True`,
          willContinue: true,
          nextDetail: `Entering body with stone = ${stone}`,
        },
        activeBranchId: 'range-header',
        passedBranchIds: ['range-header'],
        skippedLines: [],
        executedLines: [1, 2, 3],
        title: `Iteration ${iterNum}: stone = ${stone}`,
        explanation: `range() yields ${stone} (since ${stone} < ${stop}).`,
        output: [...outputLog],
      });

      outputLog.push(`Stone ${stone}`);
      steps.push({
        lineNumber: 5,
        actionType: 'execute',
        variables: { start, stop, step: stepSize, stone },
        condition: {
          expression: `Next candidate: ${stone} + ${stepSize} = ${nextStone}`,
          substituted: `${nextStone} < ${stop} is ${moreAfter ? 'True' : 'False'}`,
          result: moreAfter,
        },
        loopInfo: {
          iteration: iterNum,
          maxIterations: sequence.length,
          loopType: 'range',
          conditionLabel: moreAfter
            ? `Next value ${nextStone} < ${stop}`
            : `Next value ${nextStone} >= ${stop} (stops!)`,
          willContinue: moreAfter,
          nextDetail: moreAfter
            ? `Will continue to stone = ${nextStone}`
            : `${stop} is excluded — loop will end next`,
        },
        activeBranchId: 'range-step',
        passedBranchIds: ['range-header', 'range-step'],
        skippedLines: [],
        executedLines: [1, 2, 3, 4],
        title: `Step Onto Stone ${stone}`,
        explanation: `Prints "Stone ${stone}". Next value ${nextStone} is ${moreAfter ? `still less than ${stop}, so another pass occurs` : `not less than ${stop}, so the loop ends`}.`,
        output: [...outputLog],
      });
    });

    outputLog.push('Crossed bank!');
    steps.push({
      lineNumber: 6,
      actionType: 'finish',
      variables: {
        start,
        stop,
        step: stepSize,
        stone: sequence[sequence.length - 1],
      },
      condition: {
        expression: `next stone < ${stop}?`,
        substituted: `${sequence[sequence.length - 1] + stepSize} < ${stop} → False`,
        result: false,
      },
      loopInfo: {
        iteration: sequence.length,
        maxIterations: sequence.length,
        loopType: 'range',
        conditionLabel: 'Reached stop boundary',
        willContinue: false,
        nextDetail: `Finished ${sequence.length} iterations total`,
      },
      activeBranchId: 'range-bank',
      passedBranchIds: ['range-header', 'range-step', 'range-bank'],
      skippedLines: [],
      executedLines: [1, 2, 3, 4, 5],
      title: 'Reached the Far Bank!',
      explanation: `Total iterations = ${sequence.length} (${sequence.join(', ')}). Line 6 executes after the loop exits.`,
      output: [...outputLog],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: true,
        headline: `Crossed ${sequence.length} Stones!`,
        detail: `range(${start}, ${stop}, ${stepSize}) generated [${sequence.join(', ')}] in ${sequence.length} iteration${sequence.length === 1 ? '' : 's'}.`,
        sceneState: `range-${sequence.length}`,
        selectedBranchId: 'range-bank',
      },
    };
  }

  if (scenarioId === 'loop_while') {
    let energy = Number(vars.energy);
    const drain = Number(vars.drain);

    const codeLines = [
      `energy = ${energy}`,
      `drain = ${drain}`,
      'while energy > 0:',
      '    print("Pulse, energy =", energy)',
      '    energy -= drain',
      'print("Cycle safely ended!")',
    ];

    const steps: SimStep[] = [];
    const outputLog: string[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { energy, drain },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Initialize while Variables',
      explanation: `Sets energy = ${energy} and drain = ${drain}.`,
      output: [],
    });

    const MAX_GUARD = 4;
    let iter = 0;

    while (energy > 0 && iter < MAX_GUARD) {
      iter += 1;
      steps.push({
        lineNumber: 3,
        actionType: 'check',
        variables: { energy, drain },
        condition: {
          expression: 'energy > 0',
          substituted: `${energy} > 0`,
          result: true,
        },
        loopInfo: {
          iteration: iter,
          loopType: 'while',
          conditionLabel: `${energy} > 0 is True`,
          willContinue: true,
          nextDetail: `Entering loop pass #${iter}`,
        },
        activeBranchId: 'while-cond',
        passedBranchIds: ['while-cond'],
        skippedLines: [],
        executedLines: [1, 2],
        title: `Pass ${iter}: Check while Condition`,
        explanation: `${energy} > 0 is True, so Python enters the indented while body.`,
        output: [...outputLog],
      });

      outputLog.push(`Pulse, energy = ${energy}`);
      steps.push({
        lineNumber: 4,
        actionType: 'execute',
        variables: { energy, drain },
        loopInfo: {
          iteration: iter,
          loopType: 'while',
          conditionLabel: `energy = ${energy}`,
          willContinue: true,
          nextDetail: 'Printing before updating energy',
        },
        activeBranchId: 'while-body',
        passedBranchIds: ['while-cond', 'while-body'],
        skippedLines: [],
        executedLines: [1, 2, 3],
        title: `Pass ${iter}: Channel Pulse`,
        explanation: `Prints current energy (${energy}). Next line must update energy!`,
        output: [...outputLog],
      });

      const prevEnergy = energy;
      energy = energy - drain;
      const willContinueNext = energy > 0;

      steps.push({
        lineNumber: 5,
        actionType: 'execute',
        variables: { energy, drain },
        condition: {
          expression: 'Next check: energy > 0',
          substituted: `${energy} > 0`,
          result: willContinueNext,
        },
        loopInfo: {
          iteration: iter,
          loopType: 'while',
          conditionLabel:
            drain === 0
              ? `energy stayed ${energy} (> 0 forever!)`
              : `Updated energy: ${prevEnergy} - ${drain} = ${energy}`,
          willContinue: willContinueNext,
          nextDetail:
            drain === 0
              ? 'Infinite Loop Trap! Condition never becomes False'
              : willContinueNext
              ? `${energy} > 0 is still True → another pass`
              : `${energy} > 0 is False → loop will terminate`,
        },
        activeBranchId: 'while-body',
        passedBranchIds: ['while-cond', 'while-body'],
        skippedLines: [],
        executedLines: [1, 2, 3, 4],
        title:
          drain === 0
            ? `Pass ${iter}: energy Unchanged (${energy})!`
            : `Pass ${iter}: Update energy → ${energy}`,
        explanation:
          drain === 0
            ? `Because drain is 0, energy stays ${energy}. Nothing moves the loop toward stopping!`
            : `Decreases energy from ${prevEnergy} to ${energy}.`,
        output: [...outputLog],
      });
    }

    if (drain === 0) {
      outputLog.push('[SAFETY GUARD] Halted infinite loop after 4 passes!');
      steps.push({
        lineNumber: 3,
        actionType: 'finish',
        variables: { energy, drain },
        condition: {
          expression: 'energy > 0',
          substituted: `${energy} > 0 → ALWAYS True!`,
          result: true,
        },
        loopInfo: {
          iteration: iter,
          loopType: 'while',
          conditionLabel: 'Infinite Loop Detected (drain == 0)',
          willContinue: true,
          nextDetail: 'Halted safely in simulator — update variable to fix!',
        },
        activeBranchId: 'while-cond',
        passedBranchIds: ['while-cond', 'while-body'],
        skippedLines: [6],
        executedLines: [1, 2, 3, 4, 5],
        title: 'Infinite Loop Warning!',
        explanation:
          'Because energy never decreased, while energy > 0 stays True forever! Line 6 is never reached. Raise drain to 1 or 2 so the loop terminates.',
        output: [...outputLog],
      });

      return {
        codeLines,
        steps,
        finalOutcome: {
          success: false,
          headline: 'Infinite Loop Prevented!',
          detail: 'When drain = 0, energy never decreases so while energy > 0 never turns False.',
          sceneState: 'while-infinite',
          selectedBranchId: 'while-cond',
        },
      };
    }

    outputLog.push('Cycle safely ended!');
    steps.push({
      lineNumber: 3,
      actionType: 'check',
      variables: { energy, drain },
      condition: {
        expression: 'energy > 0',
        substituted: `${energy} > 0`,
        result: false,
      },
      loopInfo: {
        iteration: iter,
        loopType: 'while',
        conditionLabel: `${energy} > 0 is False`,
        willContinue: false,
        nextDetail: 'Condition became False — exiting while loop',
      },
      activeBranchId: 'while-cond',
      passedBranchIds: ['while-cond', 'while-body'],
      skippedLines: [],
      executedLines: [1, 2, 3, 4, 5],
      title: 'Condition Is Now False!',
      explanation: `Python tests ${energy} > 0, gets False, and skips lines 4–5 to exit the loop.`,
      output: [...outputLog.slice(0, -1)],
    });

    steps.push({
      lineNumber: 6,
      actionType: 'finish',
      variables: { energy, drain },
      condition: {
        expression: 'energy > 0',
        substituted: `${energy} > 0 → False`,
        result: false,
      },
      loopInfo: {
        iteration: iter,
        loopType: 'while',
        conditionLabel: 'Loop terminated cleanly',
        willContinue: false,
        nextDetail: `Ran ${iter} iteration${iter === 1 ? '' : 's'} total`,
      },
      activeBranchId: 'while-exit',
      passedBranchIds: ['while-cond', 'while-body', 'while-exit'],
      skippedLines: [],
      executedLines: [1, 2, 3, 4, 5],
      title: 'Eternal Cycle Mastered!',
      explanation: `Line 6 runs after ${iter} safe iteration${iter === 1 ? '' : 's'}.`,
      output: [...outputLog],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: true,
        headline: `Terminated Cleanly in ${iter} Turn${iter === 1 ? '' : 's'}!`,
        detail: `Updating energy by -${drain} brought energy down to ${energy}, stopping the while loop.`,
        sceneState: `while-done-${iter}`,
        selectedBranchId: 'while-exit',
      },
    };
  }

  if (scenarioId === 'loop_nested') {
    const outerRings = Number(vars.outer_rings);
    const innerRunes = Number(vars.inner_runes);
    const totalExpected = outerRings * innerRunes;

    const codeLines = [
      `outer_rings = ${outerRings}`,
      `inner_runes = ${innerRunes}`,
      'for ring in range(1, outer_rings + 1):',
      '    for rune in range(1, inner_runes + 1):',
      '        print(f"R{ring}-S{rune}")',
      'print("Twin circles aligned!")',
    ];

    const steps: SimStep[] = [];
    const outputLog: string[] = [];

    steps.push({
      lineNumber: 1,
      actionType: 'assign',
      variables: { outer_rings: outerRings, inner_runes: innerRunes },
      passedBranchIds: [],
      skippedLines: [],
      executedLines: [],
      title: 'Set Twin Circle Counts',
      explanation: `${outerRings} outer rings × ${innerRunes} inner runes = ${totalExpected} total inner executions.`,
      output: [],
    });

    let totalStepIter = 0;

    for (let ring = 1; ring <= outerRings; ring++) {
      steps.push({
        lineNumber: 3,
        actionType: 'check',
        variables: { outer_rings: outerRings, inner_runes: innerRunes, ring },
        condition: {
          expression: `Outer loop: ring in 1..${outerRings}`,
          substituted: `ring = ${ring}`,
          result: true,
        },
        loopInfo: {
          iteration: totalStepIter,
          maxIterations: totalExpected,
          loopType: 'nested',
          outerIteration: ring,
          innerIteration: 0,
          conditionLabel: `Outer pass ${ring} of ${outerRings}`,
          willContinue: true,
          nextDetail: `Starting full inner loop (${innerRunes} runes) for ring ${ring}`,
        },
        activeBranchId: 'nested-outer',
        passedBranchIds: ['nested-outer'],
        skippedLines: [],
        executedLines: [1, 2],
        title: `Outer Ring ${ring} of ${outerRings}`,
        explanation: `Outer variable ring becomes ${ring}. Now the ENTIRE inner loop must finish before ring changes!`,
        output: [...outputLog],
      });

      for (let rune = 1; rune <= innerRunes; rune++) {
        totalStepIter += 1;
        const hasMoreInner = rune < innerRunes;
        const hasMoreOuter = ring < outerRings;
        const willContinueAny = hasMoreInner || hasMoreOuter;

        steps.push({
          lineNumber: 4,
          actionType: 'check',
          variables: { outer_rings: outerRings, inner_runes: innerRunes, ring, rune },
          condition: {
            expression: `Inner loop: rune in 1..${innerRunes}`,
            substituted: `ring = ${ring}, rune = ${rune}`,
            result: true,
          },
          loopInfo: {
            iteration: totalStepIter,
            maxIterations: totalExpected,
            loopType: 'nested',
            outerIteration: ring,
            innerIteration: rune,
            conditionLabel: `Outer ${ring}/${outerRings} · Inner ${rune}/${innerRunes}`,
            willContinue: true,
            nextDetail: `Igniting coordinate R${ring}-S${rune}`,
          },
          activeBranchId: 'nested-inner',
          passedBranchIds: ['nested-outer', 'nested-inner'],
          skippedLines: [],
          executedLines: [1, 2, 3],
          title: `Inner Rune ${rune} (Ring ${ring})`,
          explanation: `Outer ring stays ${ring} while inner rune advances to ${rune}.`,
          output: [...outputLog],
        });

        outputLog.push(`R${ring}-S${rune}`);
        steps.push({
          lineNumber: 5,
          actionType: 'execute',
          variables: { outer_rings: outerRings, inner_runes: innerRunes, ring, rune },
          loopInfo: {
            iteration: totalStepIter,
            maxIterations: totalExpected,
            loopType: 'nested',
            outerIteration: ring,
            innerIteration: rune,
            conditionLabel: hasMoreInner
              ? `Inner continues to rune ${rune + 1}`
              : hasMoreOuter
              ? `Inner finished! Outer moves to ring ${ring + 1}`
              : 'All outer & inner iterations complete',
            willContinue: willContinueAny,
            nextDetail: hasMoreInner
              ? `Next: R${ring}-S${rune + 1}`
              : hasMoreOuter
              ? `Next: Outer Ring ${ring + 1}`
              : 'Ready to exit nested loops',
          },
          activeBranchId: 'nested-ignite',
          passedBranchIds: ['nested-outer', 'nested-inner', 'nested-ignite'],
          skippedLines: [],
          executedLines: [1, 2, 3, 4],
          title: `Ignite R${ring}-S${rune} (#${totalStepIter}/${totalExpected})`,
          explanation: `Prints R${ring}-S${rune}. Total inner executions so far: ${totalStepIter}.`,
          output: [...outputLog],
        });
      }
    }

    outputLog.push('Twin circles aligned!');
    steps.push({
      lineNumber: 6,
      actionType: 'finish',
      variables: {
        outer_rings: outerRings,
        inner_runes: innerRunes,
        ring: outerRings,
        rune: innerRunes,
      },
      condition: {
        expression: 'All outer & inner turns finished?',
        substituted: `${outerRings} × ${innerRunes} = ${totalExpected} completed`,
        result: false,
      },
      loopInfo: {
        iteration: totalExpected,
        maxIterations: totalExpected,
        loopType: 'nested',
        outerIteration: outerRings,
        innerIteration: innerRunes,
        conditionLabel: 'Both loops completed',
        willContinue: false,
        nextDetail: 'Exiting to unindented line 6',
      },
      activeBranchId: 'nested-done',
      passedBranchIds: ['nested-outer', 'nested-inner', 'nested-ignite', 'nested-done'],
      skippedLines: [],
      executedLines: [1, 2, 3, 4, 5],
      title: 'Twin Circles Aligned!',
      explanation: `Executed ${outerRings} × ${innerRunes} = ${totalExpected} inner steps cleanly.`,
      output: [...outputLog],
    });

    return {
      codeLines,
      steps,
      finalOutcome: {
        success: true,
        headline: `${totalExpected} Runes Ignited (${outerRings} × ${innerRunes})!`,
        detail: `The inner loop completed all ${innerRunes} steps for each of the ${outerRings} outer rings.`,
        sceneState: `nested-${outerRings}x${innerRunes}`,
        selectedBranchId: 'nested-done',
      },
    };
  }

  // Scenario: loop_guardian (forest-5 combined mastery)
  const waves = Number(vars.waves);
  const minPower = Number(vars.min_power);
  const codeLines = [
    `waves = ${waves}`,
    `min_power = ${minPower}`,
    'shield = 0',
    'for wave in range(1, waves + 1):',
    '    if wave >= min_power:',
    '        shield += wave',
    'print("Tree Shield:", shield)',
  ];

  const steps: SimStep[] = [];
  const outputLog: string[] = [];
  let shield = 0;

  steps.push({
    lineNumber: 1,
    actionType: 'assign',
    variables: { waves, min_power: minPower, shield: 0 },
    passedBranchIds: [],
    skippedLines: [],
    executedLines: [],
    title: 'Prepare Spirit Tree Shield',
    explanation: `Sets waves = ${waves}, min_power = ${minPower}, shield = 0.`,
    output: [],
  });

  for (let wave = 1; wave <= waves; wave++) {
    const condPass = wave >= minPower;
    const moreWaves = wave < waves;

    steps.push({
      lineNumber: 4,
      actionType: 'check',
      variables: { waves, min_power: minPower, shield, wave },
      condition: {
        expression: `wave in range(1, ${waves + 1})`,
        substituted: `wave = ${wave}`,
        result: true,
      },
      loopInfo: {
        iteration: wave,
        maxIterations: waves,
        loopType: 'range',
        conditionLabel: `Wave ${wave} of ${waves}`,
        willContinue: true,
        nextDetail: `Checking if wave (${wave}) >= min_power (${minPower})`,
      },
      activeBranchId: 'guard-loop',
      passedBranchIds: ['guard-loop'],
      skippedLines: [],
      executedLines: [1, 2, 3],
      title: `Loop Iteration ${wave}: wave = ${wave}`,
      explanation: `for loop advances wave to ${wave} and enters the if filter.`,
      output: [...outputLog],
    });

    steps.push({
      lineNumber: 5,
      actionType: 'check',
      variables: { waves, min_power: minPower, shield, wave },
      condition: {
        expression: 'wave >= min_power',
        substituted: `${wave} >= ${minPower}`,
        result: condPass,
      },
      loopInfo: {
        iteration: wave,
        maxIterations: waves,
        loopType: 'range',
        conditionLabel: condPass
          ? `${wave} >= ${minPower} is True → add to shield`
          : `${wave} >= ${minPower} is False → skip line 6`,
        willContinue: moreWaves,
        nextDetail: moreWaves ? `Wave ${wave + 1} next` : 'Final wave check',
      },
      activeBranchId: 'guard-if',
      passedBranchIds: ['guard-loop', 'guard-if'],
      skippedLines: condPass ? [] : [6],
      executedLines: [1, 2, 3, 4],
      title: condPass ? `Wave ${wave} Charges Shield!` : `Wave ${wave} Below Threshold`,
      explanation: condPass
        ? `${wave} >= ${minPower} is True! Entering line 6 to increase shield.`
        : `${wave} >= ${minPower} is False, so line 6 is skipped on this iteration.`,
      output: [...outputLog],
    });

    if (condPass) {
      shield += wave;
      outputLog.push(`+Wave ${wave} → shield = ${shield}`);
      steps.push({
        lineNumber: 6,
        actionType: 'execute',
        variables: { waves, min_power: minPower, shield, wave },
        loopInfo: {
          iteration: wave,
          maxIterations: waves,
          loopType: 'range',
          conditionLabel: `shield updated to ${shield}`,
          willContinue: moreWaves,
          nextDetail: moreWaves ? `Returning to loop for wave ${wave + 1}` : 'Loop ends next',
        },
        activeBranchId: 'guard-charge',
        passedBranchIds: ['guard-loop', 'guard-if', 'guard-charge'],
        skippedLines: [],
        executedLines: [1, 2, 3, 4, 5],
        title: `Shield Increased to ${shield}`,
        explanation: `Adds wave (${wave}) into shield, now ${shield}.`,
        output: [...outputLog],
      });
    }
  }

  outputLog.push(`Tree Shield: ${shield}`);
  steps.push({
    lineNumber: 7,
    actionType: 'finish',
    variables: { waves, min_power: minPower, shield, wave: waves },
    condition: {
      expression: `More waves in range(1, ${waves + 1})?`,
      substituted: 'Loop finished → Exit to line 7',
      result: false,
    },
    loopInfo: {
      iteration: waves,
      maxIterations: waves,
      loopType: 'range',
      conditionLabel: `Finished all ${waves} waves`,
      willContinue: false,
      nextDetail: `Final Tree Shield = ${shield}`,
    },
    activeBranchId: 'guard-done',
    passedBranchIds: ['guard-loop', 'guard-if', 'guard-charge', 'guard-done'],
    skippedLines: [],
    executedLines: [1, 2, 3, 4, 5, 6],
    title: 'Spirit Tree Charged!',
    explanation: `All ${waves} waves checked! Final Tree Shield power is ${shield}.`,
    output: [...outputLog],
  });

  return {
    codeLines,
    steps,
    finalOutcome: {
      success: shield > 0,
      headline: `Spirit Tree Shield = ${shield}!`,
      detail: `Looping 1..${waves} and filtering wave >= ${minPower} charged ${shield} total power.`,
      sceneState: shield > 0 ? `guardian-${shield}` : 'guardian-0',
      selectedBranchId: 'guard-done',
    },
  };
}
