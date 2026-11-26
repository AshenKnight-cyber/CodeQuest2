export type ScreenId =
  | 'HOME'
  | 'MAP'
  | 'LESSON'
  | 'SIMULATOR'
  | 'CHALLENGE'
  | 'BOSS';

export type ChapterId = 'chapter-1' | 'chapter-2';

export type WorldId =
  | 'world-1'
  | 'world-2'
  | 'world-3'
  | 'world-4'
  | 'world-5'
  | 'forest-1'
  | 'forest-2'
  | 'forest-3'
  | 'forest-4'
  | 'forest-5';

export type SimScenarioId =
  | 'gate'
  | 'forest'
  | 'dungeon'
  | 'tower'
  | 'citadel'
  | 'loop_path'
  | 'loop_range'
  | 'loop_while'
  | 'loop_nested'
  | 'loop_guardian';

export type VarValue = boolean | number | string;

export interface SimVariableControl {
  name: string;
  label: string;
  type: 'boolean' | 'number' | 'choice';
  defaultValue: VarValue;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  choices?: Array<{ value: string; label: string }>;
}

export interface SimBranchNode {
  id: string;
  kind: 'condition' | 'action';
  label: string;
  code: string;
  parentId?: string;
  edgeLabel?: 'TRUE' | 'FALSE' | 'ELSE' | 'LOOP' | 'DONE' | 'INNER';
}

export interface SimLoopInfo {
  iteration: number;
  maxIterations?: number;
  loopType: 'for' | 'range' | 'while' | 'nested';
  conditionLabel: string;
  willContinue: boolean;
  nextDetail: string;
  outerIteration?: number;
  innerIteration?: number;
}

export interface SimStep {
  lineNumber: number; // 1-indexed line in the displayed Python code
  actionType: 'assign' | 'check' | 'execute' | 'finish';
  variables: Record<string, VarValue>;
  condition?: {
    expression: string;
    substituted: string;
    result: boolean;
  };
  loopInfo?: SimLoopInfo;
  activeBranchId?: string;
  passedBranchIds: string[];
  skippedLines: number[];
  executedLines: number[];
  title: string;
  explanation: string;
  gameAction?: string;
  output: string[];
}

export interface SimScenarioDefinition {
  id: SimScenarioId;
  worldId: WorldId;
  title: string;
  subtitle: string;
  sceneKind: SimScenarioId;
  promptGoal: string;
  variables: SimVariableControl[];
  branchNodes: SimBranchNode[];
}

export interface SimTraceResult {
  codeLines: string[];
  steps: SimStep[];
  finalOutcome: {
    success: boolean;
    headline: string;
    detail: string;
    sceneState: string;
    selectedBranchId: string;
  };
}

export interface LessonSlide {
  id: string;
  title: string;
  storyNote: string;
  explanation: string;
  keyTakeaway: string;
  code: string;
  outputLabel: string;
  diagramType:
    | 'if-basic'
    | 'if-else-indent'
    | 'elif-chain'
    | 'first-match'
    | 'boolean-and-or'
    | 'boolean-not'
    | 'nested-layers'
    | 'nested-trace'
    | 'citadel-review'
    | 'for-list'
    | 'range-stones'
    | 'while-cycle'
    | 'nested-circles'
    | 'forest-boss-review';
}

export type ChallengeKind =
  | 'choose-code'
  | 'predict-output'
  | 'find-bug'
  | 'fill-line'
  | 'set-variables'
  | 'identify-branch';

export interface ChallengeOption {
  id: string;
  label: string;
  isCode?: boolean;
  wrongExplanation?: string;
}

export interface VariableChallengeSpec {
  codeTemplate: (vars: Record<string, VarValue>) => string[];
  controls: SimVariableControl[];
  targetDescription: string;
  evaluate: (vars: Record<string, VarValue>) => {
    passed: boolean;
    actualOutput: string;
    feedback: string;
  };
}

export interface ChallengeItem {
  id: string;
  worldId: WorldId;
  kind: ChallengeKind;
  kindLabel: string;
  title: string;
  storyPrompt: string;
  codeSnippet?: string;
  options?: ChallengeOption[];
  correctOptionId?: string;
  variablePuzzle?: VariableChallengeSpec;
  successExplanation: string;
  conceptHint: string;
  xpReward: number;
}

export interface BossQuestion {
  id: string;
  phaseTitle: string;
  bossTaunt: string;
  prompt: string;
  codeSnippet: string;
  options: ChallengeOption[];
  correctOptionId: string;
  successExplanation: string;
  damage: number;
}

export interface ChapterDefinition {
  id: ChapterId;
  order: number;
  title: string;
  topic: string;
  subtitle: string;
  mapImage: string;
  mapAlt: string;
  svgPathD: string;
}

export interface WorldRegion {
  id: WorldId;
  chapterId: ChapterId;
  order: number;
  name: string;
  topic: string;
  shortTopic: string;
  storySummary: string;
  mapPos: { x: number; y: number }; // Percentage coordinates on the parchment map
  lessons: LessonSlide[];
  simulatorId: SimScenarioId;
  challenges: ChallengeItem[];
  isBossWorld?: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  icon:
    | 'scroll'
    | 'gate'
    | 'forest'
    | 'rune'
    | 'tower'
    | 'spark'
    | 'star'
    | 'crown'
    | 'repeat'
    | 'layers';
}

export interface WorldProgress {
  lessonsCompleted: string[];
  simulatorTried: boolean;
  simulatorVariantsTested: number;
  challengesCompleted: string[];
  bestStars: number; // 0 to 3
  completed: boolean;
}

export interface PlayerProgress {
  version: number;
  playerName: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  soundEnabled: boolean;
  currentWorldId: WorldId;
  unlockedWorlds: WorldId[];
  worlds: Record<WorldId, WorldProgress>;
  bossDefeated: boolean;
  forestBossDefeated: boolean;
  achievements: string[];
}
