import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Heart,
  HelpCircle,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import type { ChallengeItem, VarValue, WorldId, WorldRegion } from '../types/game';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';
import { soundFx } from '../utils/sound';

interface ChallengeArenaProps {
  region: WorldRegion;
  onCompleteArena: (
    challengeIds: string[],
    heartsRemaining: number,
    totalXp: number
  ) => { stars: number; unlockedNext: WorldId | null };
  onReturnToMap: () => void;
  onOpenNextWorld: (nextWorldId: WorldId) => void;
  onBackToLesson: () => void;
  onEnterBoss?: () => void;
}

export const ChallengeArena: React.FC<ChallengeArenaProps> = ({
  region,
  onCompleteArena,
  onReturnToMap,
  onOpenNextWorld,
  onBackToLesson,
  onEnterBoss,
}) => {
  const challenges = region.challenges;
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [varValues, setVarValues] = useState<Record<string, VarValue>>({});
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    actualOutput?: string;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [summary, setSummary] = useState<{
    stars: number;
    xpEarned: number;
    unlockedNext: WorldId | null;
  } | null>(null);

  const current: ChallengeItem | undefined = challenges[index];

  // Reset puzzle state whenever challenge changes
  useEffect(() => {
    setSelectedOptionId(null);
    setFeedback(null);
    setShowHint(false);
    if (current?.variablePuzzle) {
      const defaults: Record<string, VarValue> = {};
      for (const c of current.variablePuzzle.controls) {
        defaults[c.name] = c.defaultValue;
      }
      setVarValues(defaults);
    } else {
      setVarValues({});
    }
  }, [index, region.id, current]);

  // Reset entire arena if region changes
  useEffect(() => {
    setIndex(0);
    setHearts(3);
    setSummary(null);
  }, [region.id]);

  if (summary) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-10 text-center">
        <div className="quest-panel animate-victory-rise w-full rounded-2xl p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-300">
            {region.isBossWorld ? 'Warm-Up Cleared!' : 'Realm Cleared!'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-parchment-50">
            {region.name} {region.isBossWorld ? 'Ready' : 'Mastered'}
          </h1>
          <p className="mt-2 text-sm text-parchment-100/85">
            {region.chapterId === 'chapter-2'
              ? `Your Python loop spells worked flawlessly across every challenge in World ${region.order}.`
              : `Your conditional spells worked flawlessly across every challenge in World ${region.order}.`}
          </p>

          {/* Star Rating */}
          <div
            className="mt-6 flex items-center justify-center gap-3"
            aria-label={`Earned ${summary.stars} out of 3 stars`}
          >
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-11 w-11 ${
                  s <= summary.stars
                    ? 'fill-gold-400 text-gold-300 drop-shadow-[0_0_12px_rgba(245,210,122,0.7)]'
                    : 'text-slate-600'
                }`}
              />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-gold-400/25 bg-midnight-950/80 p-3.5">
              <p className="text-xs text-slate-400">XP Earned</p>
              <p className="mt-1 text-xl font-bold text-gold-300 tabular-nums">
                +{summary.xpEarned} XP
              </p>
            </div>
            <div className="rounded-xl border border-gold-400/25 bg-midnight-950/80 p-3.5">
              <p className="text-xs text-slate-400">Hearts Left</p>
              <p className="mt-1 text-xl font-bold text-emerald-300 tabular-nums">
                {hearts} / 3
              </p>
            </div>
          </div>

          {summary.unlockedNext && (
            <div className="mt-5 rounded-xl border border-emerald-400/45 bg-forest-900/75 px-4 py-3 text-sm font-semibold text-emerald-100">
              New Region Unlocked on the World Map!
            </div>
          )}

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            {region.isBossWorld && onEnterBoss && (
              <button
                type="button"
                onClick={onEnterBoss}
                className="gold-cta flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold cursor-pointer"
              >
                <span>Confront The Forest Guardian</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {summary.unlockedNext && (
              <button
                type="button"
                onClick={() => onOpenNextWorld(summary.unlockedNext!)}
                className="gold-cta flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold cursor-pointer"
              >
                <span>Journey to Next Realm</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onReturnToMap}
              className="flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-gold-400/40 bg-midnight-800 px-6 py-3 text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-700 cursor-pointer"
            >
              <Compass className="h-4 w-4 text-gold-300" />
              <span>Return to World Map</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const handleChooseOption = (optionId: string) => {
    if (feedback?.correct) return;
    setSelectedOptionId(optionId);

    if (optionId === current.correctOptionId) {
      soundFx.correct();
      setFeedback({
        correct: true,
        message: current.successExplanation,
      });
    } else {
      soundFx.wrong();
      const opt = current.options?.find((o) => o.id === optionId);
      setHearts((h) => Math.max(0, h - 1));
      setFeedback({
        correct: false,
        message:
          opt?.wrongExplanation ??
          'Not quite! Look closely at the condition and indentation, then try another answer.',
      });
    }
  };

  const handleTestVariables = () => {
    if (!current.variablePuzzle || feedback?.correct) return;
    const result = current.variablePuzzle.evaluate(varValues);
    if (result.passed) {
      soundFx.correct();
      setFeedback({
        correct: true,
        actualOutput: result.actualOutput,
        message: result.feedback,
      });
    } else {
      soundFx.wrong();
      setHearts((h) => Math.max(0, h - 1));
      setFeedback({
        correct: false,
        actualOutput: result.actualOutput,
        message: result.feedback,
      });
    }
  };

  const handleNextChallenge = () => {
    if (index < challenges.length - 1) {
      soundFx.click();
      setIndex((i) => i + 1);
    } else {
      soundFx.victory();
      const totalXp = challenges.reduce((sum, c) => sum + c.xpReward, 0);
      const res = onCompleteArena(
        challenges.map((c) => c.id),
        Math.max(1, hearts),
        totalXp
      );
      setSummary({
        stars: res.stars,
        xpEarned: totalXp,
        unlockedNext: res.unlockedNext,
      });
    }
  };

  const handleRefillHearts = () => {
    soundFx.click();
    setHearts(3);
    setFeedback(null);
    setSelectedOptionId(null);
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Arena Status Strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">
            Challenge {index + 1} of {challenges.length} · {current.kindLabel}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-parchment-50">
            {current.title}
          </h1>
        </div>

        {/* Hearts (3 readable vitality sockets) */}
        <div
          className="flex items-center gap-2 rounded-xl border border-gold-400/30 bg-midnight-900/90 px-3.5 py-2"
          aria-label={`Hearts remaining: ${hearts} of 3`}
        >
          <span className="text-xs font-semibold text-slate-300">Hearts</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((h) => (
              <Heart
                key={h}
                className={`h-5 w-5 transition-transform ${
                  h <= hearts
                    ? 'fill-rose-500 text-rose-400 scale-100'
                    : 'text-slate-600 scale-90'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Out-of-hearts gentle encouragement banner */}
      {hearts === 0 && !feedback?.correct && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/50 bg-amber-950/80 p-4 text-sm text-amber-100">
          <span>
            You ran out of hearts—no worries! Review the lesson or restore your
            hearts to keep learning.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToLesson}
              className="rounded-lg border border-amber-300/50 bg-midnight-900 px-3.5 py-2 text-xs font-semibold text-parchment-50 cursor-pointer"
            >
              Review Lesson
            </button>
            <button
              type="button"
              onClick={handleRefillHearts}
              className="gold-cta flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restore Hearts
            </button>
          </div>
        </div>
      )}

      {/* Main Challenge Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="quest-panel rounded-2xl p-5 sm:p-7 flex flex-col gap-5"
        >
        <p className="text-base text-parchment-100 leading-relaxed">
          {current.storyPrompt}
        </p>

        {/* Code snippet for choice-based challenges */}
        {current.codeSnippet && (
          <div className="rounded-xl border border-gold-400/25 bg-midnight-950 overflow-hidden">
            <div className="border-b border-gold-400/15 px-4 py-2 text-xs font-mono text-gold-300">
              puzzle_code.py
            </div>
            <pre className="overflow-x-auto p-4 text-sm leading-7">
              <code>
                {current.codeSnippet.split('\n').map((line, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="w-5 shrink-0 select-none text-right text-slate-500 tabular-nums">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">
                      {renderHighlightedPythonLine(line)}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        )}

        {/* Multiple-choice options */}
        {current.options && (
          <div
            className="grid grid-cols-1 gap-3"
            role="group"
            aria-label="Challenge answer choices"
          >
            {current.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              const isCorrectChoice =
                feedback?.correct && opt.id === current.correctOptionId;
              const isWrongChoice =
                isSelected && feedback && !feedback.correct;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(feedback?.correct)}
                  onClick={() => handleChooseOption(opt.id)}
                  className={`w-full text-left rounded-xl border p-4 transition cursor-pointer disabled:cursor-default ${
                    isCorrectChoice
                      ? 'border-emerald-400 bg-forest-900/80 text-emerald-50'
                      : isWrongChoice
                      ? 'border-rose-400 bg-rose-950/75 text-rose-100'
                      : 'border-gold-400/25 bg-midnight-950/75 text-parchment-50 hover:border-gold-300 hover:bg-midnight-800/90'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    {opt.isCode ? (
                      <pre className="m-0 font-mono text-sm leading-6 whitespace-pre-wrap">
                        <code>
                          {opt.label.split('\n').map((l, idx) => (
                            <div key={idx}>{renderHighlightedPythonLine(l)}</div>
                          ))}
                        </code>
                      </pre>
                    ) : (
                      <span className="text-sm sm:text-base font-medium">
                        {opt.label}
                      </span>
                    )}

                    {isCorrectChoice && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 shrink-0">
                        <CheckCircle2 className="h-4 w-4" /> Correct
                      </span>
                    )}
                    {isWrongChoice && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-300 shrink-0">
                        <XCircle className="h-4 w-4" /> Try Again
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Interactive Variable-Tuning Challenge */}
        {current.variablePuzzle && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="md:col-span-7 rounded-xl border border-gold-400/25 bg-midnight-950 overflow-hidden">
              <div className="flex items-center justify-between border-b border-gold-400/15 px-4 py-2 text-xs font-mono">
                <span className="text-gold-300">mechanism.py</span>
                <span className="text-emerald-300">
                  {current.variablePuzzle.targetDescription}
                </span>
              </div>
              <pre className="overflow-x-auto p-4 text-sm leading-7">
                <code>
                  {current.variablePuzzle
                    .codeTemplate(varValues)
                    .map((line, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="w-5 shrink-0 select-none text-right text-slate-500 tabular-nums">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">
                          {renderHighlightedPythonLine(line)}
                        </span>
                      </div>
                    ))}
                </code>
              </pre>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-gold-400/25 bg-midnight-950/75 p-4">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                  Tune Variables
                </p>
                {current.variablePuzzle.controls.map((ctrl) => {
                  const val = varValues[ctrl.name] ?? ctrl.defaultValue;
                  if (ctrl.type === 'boolean') {
                    const b = Boolean(val);
                    return (
                      <div
                        key={ctrl.name}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-700 bg-midnight-900 px-3 py-2"
                      >
                        <span className="font-mono text-xs font-semibold text-parchment-50">
                          {ctrl.label}
                        </span>
                        <div className="inline-flex gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setVarValues((prev) => ({
                                ...prev,
                                [ctrl.name]: true,
                              }))
                            }
                            aria-pressed={b}
                            className={`rounded px-2.5 py-1 text-xs font-mono font-bold cursor-pointer ${
                              b
                                ? 'bg-emerald-600 text-white'
                                : 'bg-midnight-950 text-slate-400'
                            }`}
                          >
                            True
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setVarValues((prev) => ({
                                ...prev,
                                [ctrl.name]: false,
                              }))
                            }
                            aria-pressed={!b}
                            className={`rounded px-2.5 py-1 text-xs font-mono font-bold cursor-pointer ${
                              !b
                                ? 'bg-amber-600 text-white'
                                : 'bg-midnight-950 text-slate-400'
                            }`}
                          >
                            False
                          </button>
                        </div>
                      </div>
                    );
                  }

                  const num = Number(val);
                  return (
                    <div
                      key={ctrl.name}
                      className="rounded-lg border border-slate-700 bg-midnight-900 px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <label
                          htmlFor={`ch-var-${ctrl.name}`}
                          className="font-mono font-semibold text-parchment-50"
                        >
                          {ctrl.label}
                        </label>
                        <span className="font-mono font-bold text-gold-300 tabular-nums">
                          {num}
                          {ctrl.unit ?? ''}
                        </span>
                      </div>
                      <input
                        id={`ch-var-${ctrl.name}`}
                        type="range"
                        min={ctrl.min ?? 0}
                        max={ctrl.max ?? 100}
                        step={ctrl.step ?? 1}
                        value={num}
                        onChange={(e) =>
                          setVarValues((prev) => ({
                            ...prev,
                            [ctrl.name]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={Boolean(feedback?.correct)}
                onClick={handleTestVariables}
                className="gold-cta min-h-11 w-full rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer"
              >
                Cast &amp; Test Code
              </button>
            </div>
          </div>
        )}

        {/* Teaching Feedback Banner */}
        {feedback && (
          <div
            className={`rounded-xl border p-4 text-sm leading-relaxed ${
              feedback.correct
                ? 'border-emerald-400/55 bg-forest-900/80 text-emerald-50'
                : 'border-amber-400/55 bg-amber-950/75 text-amber-100'
            }`}
            aria-live="polite"
          >
            <div className="flex items-center gap-2 font-bold mb-1">
              {feedback.correct ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>Spell Succeeded! (+{current.xpReward} XP)</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-amber-300" />
                  <span>Let’s Check Why — Try Again!</span>
                </>
              )}
            </div>
            {feedback.actualOutput && (
              <p className="mb-1 font-mono text-xs text-slate-200">
                Program Output: &gt; {feedback.actualOutput}
              </p>
            )}
            <p>{feedback.message}</p>
          </div>
        )}

        {/* Bottom Controls: Hint + Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold-400/20 pt-4">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="flex min-h-10 items-center gap-1.5 rounded-lg border border-gold-400/30 bg-midnight-950/80 px-3.5 py-2 text-xs font-semibold text-gold-300 hover:border-gold-300 cursor-pointer"
          >
            <HelpCircle className="h-4 w-4" />
            <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
          </button>

          {feedback?.correct && (
            <button
              type="button"
              onClick={handleNextChallenge}
              className="gold-cta flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold cursor-pointer"
            >
              <span>
                {index < challenges.length - 1
                  ? 'Next Challenge'
                  : 'Complete Realm'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {showHint && (
          <div className="rounded-xl border border-gold-400/25 bg-midnight-950/85 px-4 py-3 text-xs text-parchment-100">
            <strong className="text-gold-300">Hint:</strong>{' '}
            {current.conceptHint}
          </div>
        )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
