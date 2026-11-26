import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  StepForward,
  XCircle,
} from 'lucide-react';
import {
  SIMULATOR_SCENARIOS,
  buildSimulationTrace,
  formatPythonValue,
  getDefaultVariables,
} from '../data/simulatorScenarios';
import type { SimScenarioId, VarValue, WorldRegion } from '../types/game';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';
import { soundFx } from '../utils/sound';
import { FantasySceneSvg } from './FantasySceneSvg';

interface CodeMagicSimulatorProps {
  region: WorldRegion;
  onRecordRun: () => void;
  onNextToArena: () => void;
}

export const CodeMagicSimulator: React.FC<CodeMagicSimulatorProps> = ({
  region,
  onRecordRun,
  onNextToArena,
}) => {
  const scenarioId: SimScenarioId = region.simulatorId;
  const scenario = SIMULATOR_SCENARIOS[scenarioId];

  const [variables, setVariables] = useState<Record<string, VarValue>>(() =>
    getDefaultVariables(scenarioId)
  );
  const [stepIndex, setStepIndex] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const recordedKeyRef = useRef<string>('');

  // Reset when switching worlds
  useEffect(() => {
    setVariables(getDefaultVariables(scenarioId));
    setStepIndex(-1);
    setIsRunning(false);
    recordedKeyRef.current = '';
  }, [scenarioId]);

  const trace = useMemo(
    () => buildSimulationTrace(scenarioId, variables),
    [scenarioId, variables]
  );

  const totalSteps = trace.steps.length;
  const currentStep = stepIndex >= 0 ? trace.steps[stepIndex] : null;
  const isComplete = stepIndex >= totalSteps - 1;

  // Record completion of a unique variable combination for XP & achievement tracking
  useEffect(() => {
    if (!isComplete) return;
    const key = `${scenarioId}:${JSON.stringify(variables)}`;
    if (recordedKeyRef.current !== key) {
      recordedKeyRef.current = key;
      onRecordRun();
      if (trace.finalOutcome.success) {
        soundFx.correct();
      } else {
        soundFx.step();
      }
    }
  }, [isComplete, scenarioId, variables, onRecordRun, trace.finalOutcome.success]);

  // Auto-run timer
  useEffect(() => {
    if (!isRunning) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= totalSteps - 1) {
          setIsRunning(false);
          return totalSteps - 1;
        }
        soundFx.step();
        return next;
      });
    }, 850);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, totalSteps]);

  const handleVariableChange = (name: string, value: VarValue) => {
    soundFx.click();
    setIsRunning(false);
    setStepIndex(-1);
    setVariables((prev) => ({ ...prev, [name]: value }));
  };

  const handleStep = () => {
    setIsRunning(false);
    if (stepIndex < totalSteps - 1) {
      soundFx.step();
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleRun = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    soundFx.step();
    if (stepIndex >= totalSteps - 1) {
      setStepIndex(0);
    } else if (stepIndex < 0) {
      setStepIndex(0);
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    soundFx.click();
    setIsRunning(false);
    setStepIndex(-1);
  };

  const executedSet = new Set(currentStep ? currentStep.executedLines : []);
  const skippedSet = new Set(currentStep ? currentStep.skippedLines : []);
  const passedBranches = new Set(currentStep ? currentStep.passedBranchIds : []);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">
            Code Magic Simulator ·{' '}
            {region.chapterId === 'chapter-2' ? 'Chapter 2 · ' : ''}
            World {region.order}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-parchment-50">
            {scenario.title}
          </h1>
          <p className="mt-1 text-sm text-slate-300 max-w-2xl">
            {scenario.promptGoal}
          </p>
        </div>

        <button
          type="button"
          onClick={onNextToArena}
          className="gold-cta flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold cursor-pointer whitespace-nowrap"
        >
          <span>
            {region.chapterId === 'chapter-2' && region.isBossWorld
              ? 'Next: Warm-Up & Boss'
              : region.isBossWorld
              ? 'Next: Final Boss'
              : 'Next: Challenge Arena'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Main Two-Zone RPG Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT ZONE (7 cols): Animated Fantasy Scene + Python Code + Playback Controls */}
        <div className="lg:col-span-7 flex flex-col gap-5 min-w-0">
          {/* Interactive Animated Fantasy Scene */}
          <div className="quest-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-gold-300">
                World Reaction
              </span>
              <span className="text-slate-300 tabular-nums">
                Step {Math.max(0, stepIndex + 1)} of {totalSteps}
              </span>
            </div>
            <FantasySceneSvg
              sceneKind={scenario.sceneKind}
              sceneState={trace.finalOutcome.sceneState}
              isComplete={isComplete}
              isStepping={stepIndex >= 0 && !isComplete}
              loopInfo={currentStep?.loopInfo}
              outputCount={currentStep ? currentStep.output.length : 0}
              variables={currentStep ? currentStep.variables : variables}
            />
            {isComplete && (
              <div
                className={`mt-3 rounded-xl border px-4 py-3 text-sm font-medium ${
                  trace.finalOutcome.success
                    ? 'border-emerald-400/50 bg-forest-900/75 text-emerald-100'
                    : 'border-amber-400/50 bg-amber-950/70 text-amber-100'
                }`}
                aria-live="polite"
              >
                <strong className="font-bold">
                  {trace.finalOutcome.headline}:
                </strong>{' '}
                {trace.finalOutcome.detail}
              </div>
            )}
          </div>

          {/* Highlighted Python Code Panel + Controls */}
          <div className="quest-panel rounded-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-gold-400/20 px-4 py-3 text-xs text-slate-300">
              <span className="font-mono font-semibold text-gold-300 shrink-0">
                {scenario.id}_spell.py
              </span>
              <span className="text-slate-300/90">{scenario.subtitle}</span>
            </div>

            <ol
              className="m-0 list-none overflow-x-auto bg-midnight-950/90 py-3 font-mono text-sm leading-7"
              aria-label={
                region.chapterId === 'chapter-2'
                  ? 'Python loop code'
                  : 'Python conditional code'
              }
            >
              {trace.codeLines.map((line, idx) => {
                const lineNum = idx + 1;
                const isActive = currentStep?.lineNumber === lineNum;
                const isSkipped = skippedSet.has(lineNum);
                const isExecuted = !isActive && executedSet.has(lineNum);

                return (
                  <li
                    key={lineNum}
                    aria-current={isActive ? 'step' : undefined}
                    data-active-line={isActive ? lineNum : undefined}
                    className={`grid grid-cols-[2.25rem_1.4rem_1fr] items-center px-3 py-0.5 transition-colors ${
                      isActive
                        ? 'bg-gold-500/25 text-white'
                        : isSkipped
                        ? 'opacity-40'
                        : isExecuted
                        ? 'bg-emerald-500/10'
                        : ''
                    }`}
                  >
                    <span
                      className={`select-none pr-2 text-right text-xs tabular-nums ${
                        isActive ? 'text-gold-300 font-bold' : 'text-slate-500'
                      }`}
                    >
                      {lineNum}
                    </span>
                    <span
                      className="select-none text-center text-xs text-gold-300"
                      aria-hidden="true"
                    >
                      {isActive ? '▶' : isSkipped ? '–' : ''}
                    </span>
                    <span className="whitespace-pre">
                      {renderHighlightedPythonLine(line)}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Controls Bar: Step, Run/Pause, Reset, Next */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-gold-400/20 bg-midnight-900/95 px-4 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleRun}
                  className="gold-cta flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  {isRunning ? (
                    <>
                      <Pause className="h-4 w-4" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Run</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleStep}
                  disabled={isComplete}
                  className="flex min-h-11 items-center gap-2 rounded-xl border border-gold-400/40 bg-midnight-800 px-4 py-2 text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <StepForward className="h-4 w-4 text-gold-300" />
                  <span>Step</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  disabled={stepIndex < 0 && !isRunning}
                  className="flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 bg-midnight-950/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-400 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onNextToArena}
                className="flex min-h-11 items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-forest-900/90 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:bg-forest-700 cursor-pointer whitespace-nowrap"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE (5 cols): Variable Controls + Condition Eval + Visual Branch Diagram + Output */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          {/* Variable Controls */}
          <div className="quest-panel rounded-2xl p-4">
            <h2 className="text-base font-bold text-gold-300">
              1. Change Variables
            </h2>
            <p className="mt-0.5 text-xs text-slate-300">
              {region.chapterId === 'chapter-2'
                ? 'Modify values below to trace how Python runs each iteration.'
                : 'Modify values below to test how Python picks different branches.'}
            </p>

            <div className="mt-3 flex flex-col gap-3">
              {scenario.variables.map((ctrl) => {
                const val = variables[ctrl.name];
                if (ctrl.type === 'boolean') {
                  const boolVal = Boolean(val);
                  return (
                    <div
                      key={ctrl.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold-400/20 bg-midnight-950/75 px-3.5 py-2.5"
                    >
                      <span className="font-mono text-sm font-semibold text-parchment-50">
                        {ctrl.label}
                      </span>
                      <div
                        className="inline-flex rounded-lg bg-midnight-900 p-1 border border-slate-700"
                        role="group"
                        aria-label={`Set ${ctrl.label}`}
                      >
                        <button
                          type="button"
                          onClick={() => handleVariableChange(ctrl.name, true)}
                          aria-pressed={boolVal}
                          className={`min-h-9 rounded-md px-3.5 text-xs font-mono font-bold transition cursor-pointer ${
                            boolVal
                              ? 'bg-emerald-600 text-white shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          True
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVariableChange(ctrl.name, false)}
                          aria-pressed={!boolVal}
                          className={`min-h-9 rounded-md px-3.5 text-xs font-mono font-bold transition cursor-pointer ${
                            !boolVal
                              ? 'bg-amber-600 text-white shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          False
                        </button>
                      </div>
                    </div>
                  );
                }

                if (ctrl.type === 'choice' && ctrl.choices) {
                  const chosen = String(val);
                  return (
                    <div
                      key={ctrl.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold-400/20 bg-midnight-950/75 px-3.5 py-2.5"
                    >
                      <span className="font-mono text-sm font-semibold text-parchment-50">
                        {ctrl.label}
                      </span>
                      <div
                        className="inline-flex flex-wrap rounded-lg bg-midnight-900 p-1 border border-slate-700"
                        role="group"
                        aria-label={`Select ${ctrl.label}`}
                      >
                        {ctrl.choices.map((ch) => {
                          const active = chosen === ch.value;
                          return (
                            <button
                              key={ch.value}
                              type="button"
                              onClick={() => handleVariableChange(ctrl.name, ch.value)}
                              aria-pressed={active}
                              className={`min-h-9 rounded-md px-3 text-xs font-mono font-bold transition cursor-pointer ${
                                active
                                  ? 'bg-emerald-600 text-white shadow'
                                  : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              {ch.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                const numVal = Number(val);
                return (
                  <div
                    key={ctrl.name}
                    className="rounded-xl border border-gold-400/20 bg-midnight-950/75 px-3.5 py-3"
                  >
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label
                        htmlFor={`sim-var-${ctrl.name}`}
                        className="font-mono font-semibold text-parchment-50"
                      >
                        {ctrl.label}
                      </label>
                      <span className="font-mono font-bold text-gold-300 tabular-nums">
                        {numVal}
                        {ctrl.unit ?? ''}
                      </span>
                    </div>
                    <input
                      id={`sim-var-${ctrl.name}`}
                      type="range"
                      min={ctrl.min ?? 0}
                      max={ctrl.max ?? 100}
                      step={ctrl.step ?? 1}
                      value={numVal}
                      onChange={(e) =>
                        handleVariableChange(ctrl.name, Number(e.target.value))
                      }
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Condition Evaluation & Why Explanation */}
          <div className="quest-panel rounded-2xl p-4 flex flex-col gap-3">
            <h2 className="text-base font-bold text-gold-300">
              {region.chapterId === 'chapter-2'
                ? '2. Loop & Condition Evaluation'
                : '2. Condition Evaluation'}
            </h2>

            {currentStep?.condition ? (
              <div
                className={`rounded-xl border p-4 ${
                  currentStep.condition.result
                    ? 'border-emerald-400/55 bg-forest-900/75'
                    : 'border-amber-400/55 bg-amber-950/70'
                }`}
                aria-live="polite"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-parchment-50">
                    {currentStep.condition.expression}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider shrink-0 ${
                      currentStep.condition.result
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    }`}
                  >
                    {currentStep.condition.result ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> TRUE
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> FALSE
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-slate-200">
                  Evaluates as: {currentStep.condition.substituted}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-700/80 bg-midnight-950/70 p-4 text-xs text-slate-300">
                {currentStep
                  ? 'Assigning values to memory before testing a condition.'
                  : 'Press Step or Run to evaluate the condition.'}
              </div>
            )}

            {/* Plain-English Why Narration */}
            <div
              className="rounded-xl border border-gold-400/25 bg-midnight-950/80 p-4"
              aria-live="polite"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                {currentStep
                  ? `Line ${currentStep.lineNumber} · ${currentStep.title}`
                  : 'Ready to Cast Spell'}
              </p>
              <p className="mt-1.5 text-sm text-parchment-100 leading-relaxed">
                {currentStep
                  ? currentStep.explanation
                  : 'Press Step to trace one line at a time, or Run to watch the full conditional flow automatically.'}
              </p>
            </div>

            {/* Loop Iteration Tracker (Chapter 2 Loop Scenarios) */}
            {currentStep?.loopInfo && (
              <div
                className="rounded-xl border border-emerald-400/35 bg-forest-950/75 p-3.5 flex flex-col gap-2"
                aria-label="Loop execution state"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-emerald-300">
                    <Repeat className="h-3.5 w-3.5" /> Loop State
                  </span>
                  <span className="font-mono font-bold text-parchment-50 tabular-nums">
                    {currentStep.loopInfo.loopType === 'nested' &&
                    currentStep.loopInfo.outerIteration !== undefined
                      ? `Outer #${currentStep.loopInfo.outerIteration} · Inner #${currentStep.loopInfo.innerIteration ?? 0} (Total ${currentStep.loopInfo.iteration}${
                          currentStep.loopInfo.maxIterations
                            ? `/${currentStep.loopInfo.maxIterations}`
                            : ''
                        })`
                      : `Iteration #${currentStep.loopInfo.iteration}${
                          currentStep.loopInfo.maxIterations !== undefined
                            ? ` of ${currentStep.loopInfo.maxIterations}`
                            : ''
                        }`}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-gold-400/20 bg-midnight-950/80 px-3 py-2">
                    <p className="text-[11px] text-slate-400">Loop Condition</p>
                    <p className="mt-0.5 font-mono font-semibold text-parchment-50">
                      {currentStep.loopInfo.conditionLabel}
                    </p>
                  </div>
                  <div className="rounded-lg border border-gold-400/20 bg-midnight-950/80 px-3 py-2">
                    <p className="text-[11px] text-slate-400">Another Iteration?</p>
                    <p
                      className={`mt-0.5 font-bold ${
                        currentStep.loopInfo.willContinue
                          ? 'text-emerald-300'
                          : 'text-amber-300'
                      }`}
                    >
                      {currentStep.loopInfo.willContinue
                        ? 'YES — Continues'
                        : 'NO — Loop Ends'}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-300">
                  {currentStep.loopInfo.nextDetail}
                </p>
              </div>
            )}

            {/* Live Variable Snapshot */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {Object.entries(currentStep ? currentStep.variables : variables).map(
                ([k, v]) => (
                  <span
                    key={k}
                    className="rounded-lg border border-gold-400/25 bg-midnight-950 px-2.5 py-1.5 text-parchment-50"
                  >
                    {k} ={' '}
                    <strong className="text-gold-300">
                      {formatPythonValue(v)}
                    </strong>
                  </span>
                )
              )}
            </div>
          </div>

          {/* Visual Branch Diagram + Console Output */}
          <div className="quest-panel rounded-2xl p-4 flex flex-col gap-3">
            <h2 className="text-base font-bold text-gold-300">
              {region.chapterId === 'chapter-2'
                ? '3. Loop Flow & Output'
                : '3. Visual Branch Path & Result'}
            </h2>

            <div className="flex flex-col gap-2">
              {scenario.branchNodes.map((node) => {
                const isTaken = passedBranches.has(node.id);
                const isCurrent = currentStep?.activeBranchId === node.id;
                const isAction = node.kind === 'action';

                return (
                  <div
                    key={node.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-mono transition ${
                      isCurrent
                        ? 'border-gold-300 bg-gold-500/20 text-white'
                        : isTaken
                        ? 'border-emerald-400/50 bg-forest-900/70 text-emerald-100'
                        : isComplete
                        ? 'border-slate-800 bg-midnight-950/50 text-slate-500'
                        : 'border-slate-700/70 bg-midnight-950/70 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {node.edgeLabel && (
                        <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gold-300/90 shrink-0">
                          {node.edgeLabel} →
                        </span>
                      )}
                      <span className="truncate">{node.label}</span>
                    </div>
                    <span className="font-sans text-[11px] font-bold shrink-0">
                      {isCurrent
                        ? isAction
                          ? 'EXECUTED ✓'
                          : 'CHECKING'
                        : isTaken
                        ? 'VISITED ✓'
                        : isComplete
                        ? 'SKIPPED'
                        : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              className="rounded-xl border border-gold-400/25 bg-midnight-950 p-3.5 font-mono text-xs text-emerald-300 min-h-[58px]"
              role="log"
              aria-live="polite"
            >
              {currentStep && currentStep.output.length > 0 ? (
                currentStep.output.map((line, i) => <div key={i}>&gt; {line}</div>)
              ) : (
                <span className="font-sans text-slate-400">
                  Resulting game action will appear here when a branch executes.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
