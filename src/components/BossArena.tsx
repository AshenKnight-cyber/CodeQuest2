import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Crown,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Star,
  Swords,
  Trees,
  XCircle,
} from 'lucide-react';
import { BOSS_ENCOUNTER, FOREST_BOSS_ENCOUNTER } from '../data/worlds';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';
import { soundFx } from '../utils/sound';

interface BossArenaProps {
  worldId?: 'world-5' | 'forest-5';
  playerName: string;
  onDefeatBoss: (mistakes: number) => { stars: number };
  onReturnToMap: () => void;
  onReturnHome: () => void;
  onEnterChapter2?: () => void;
}

export const BossArena: React.FC<BossArenaProps> = ({
  worldId = 'world-5',
  playerName,
  onDefeatBoss,
  onReturnToMap,
  onReturnHome,
  onEnterChapter2,
}) => {
  const isForestBoss = worldId === 'forest-5';
  const encounter = isForestBoss ? FOREST_BOSS_ENCOUNTER : BOSS_ENCOUNTER;

  const [phaseIdx, setPhaseIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [ghostHp, setGhostHp] = useState(100);
  const [mistakes, setMistakes] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);
  const [victoryStars, setVictoryStars] = useState<number | null>(null);

  useEffect(() => {
    setPhaseIdx(0);
    setBossHp(100);
    setGhostHp(100);
    setMistakes(0);
    setSelectedId(null);
    setFeedback(null);
    setVictoryStars(null);
  }, [worldId]);

  const phase = encounter[phaseIdx];

  const handleChoose = (optionId: string) => {
    if (feedback?.correct) return;
    setSelectedId(optionId);

    if (optionId === phase.correctOptionId) {
      soundFx.bossHit();
      const nextHp = Math.max(0, bossHp - phase.damage);
      setBossHp(nextHp);
      setShaking(true);
      window.setTimeout(() => setShaking(false), 420);
      window.setTimeout(() => setGhostHp(nextHp), 460);
      setFeedback({
        correct: true,
        message: phase.successExplanation,
      });
    } else {
      soundFx.wrong();
      setMistakes((m) => m + 1);
      const opt = phase.options.find((o) => o.id === optionId);
      setFeedback({
        correct: false,
        message:
          opt?.wrongExplanation ??
          'The Guardian deflected that spell! Review the code carefully and cast again.',
      });
    }
  };

  const handleAdvancePhase = () => {
    if (phaseIdx < encounter.length - 1) {
      soundFx.click();
      setPhaseIdx((p) => p + 1);
      setSelectedId(null);
      setFeedback(null);
    } else {
      soundFx.victory();
      const res = onDefeatBoss(mistakes);
      setVictoryStars(res.stars);
    }
  };

  const handleRematch = () => {
    soundFx.click();
    setPhaseIdx(0);
    setBossHp(100);
    setGhostHp(100);
    setMistakes(0);
    setSelectedId(null);
    setFeedback(null);
    setVictoryStars(null);
  };

  if (victoryStars !== null) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-10 text-center">
        <div className="quest-panel animate-victory-rise w-full rounded-2xl p-7 sm:p-10 relative overflow-hidden">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-300 bg-midnight-950 shadow-[0_0_40px_rgba(245,210,122,0.5)] animate-float-slow">
            {isForestBoss ? (
              <Trees className="h-10 w-10 text-emerald-300" />
            ) : (
              <Crown className="h-10 w-10 text-gold-300" />
            )}
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-300">
            {isForestBoss
              ? 'Victory · The Endless Forest Harmonized'
              : 'Victory · Kingdom of Logic Saved'}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-parchment-50">
            {isForestBoss
              ? 'The Spirit Tree Blooms Anew!'
              : 'The Crystal of Decisions Is Restored!'}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-parchment-100/90 leading-relaxed">
            {isForestBoss ? (
              <>
                Magnificent mastery, <strong className="text-gold-300">{playerName}</strong>
                ! Combining <code className="text-emerald-300">for</code> loops,{' '}
                <code className="text-emerald-300">range()</code>,{' '}
                <code className="text-emerald-300">while</code> cycles, and nested
                loops, you calmed The Forest Guardian and restored balance across
                The Endless Forest.
              </>
            ) : (
              <>
                Well fought, <strong className="text-gold-300">{playerName}</strong>
                ! With <code className="text-amber-300">if</code>,{' '}
                <code className="text-amber-300">elif</code>,{' '}
                <code className="text-amber-300">else</code>, Boolean operators, and
                nested conditionals, you shattered the Guardian of Chaos and
                unlocked <strong className="text-emerald-300">Chapter 2: The Endless Forest</strong>!
              </>
            )}
          </p>

          <div
            className="mt-6 flex items-center justify-center gap-3"
            aria-label={`Victory rating: ${victoryStars} out of 3 stars`}
          >
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-11 w-11 ${
                  s <= victoryStars
                    ? 'fill-gold-400 text-gold-300 drop-shadow-[0_0_12px_rgba(245,210,122,0.75)]'
                    : 'text-slate-600'
                }`}
              />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl border border-gold-400/25 bg-midnight-950/80 p-3.5">
              <p className="text-xs text-slate-400">Boss Spells Solved</p>
              <p className="mt-1 text-xl font-bold text-emerald-300 tabular-nums">
                {encounter.length} / {encounter.length}
              </p>
            </div>
            <div className="rounded-xl border border-gold-400/25 bg-midnight-950/80 p-3.5">
              <p className="text-xs text-slate-400">Missed Casts</p>
              <p className="mt-1 text-xl font-bold text-parchment-50 tabular-nums">
                {mistakes}
              </p>
            </div>
            <div className="rounded-xl border border-gold-400/25 bg-midnight-950/80 p-3.5">
              <p className="text-xs text-slate-400">Grand Reward</p>
              <p className="mt-1 text-xl font-bold text-gold-300 tabular-nums">
                +{isForestBoss ? 250 : 200} XP
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            {!isForestBoss && onEnterChapter2 && (
              <button
                type="button"
                onClick={onEnterChapter2}
                className="gold-cta flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold cursor-pointer"
              >
                <Trees className="h-4 w-4" />
                <span>Enter Chapter 2: The Endless Forest</span>
              </button>
            )}
            <button
              type="button"
              onClick={onReturnToMap}
              className={`${
                isForestBoss
                  ? 'gold-cta'
                  : 'border border-gold-400/40 bg-midnight-800 text-parchment-50 hover:bg-midnight-700'
              } flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold cursor-pointer`}
            >
              <Compass className="h-4 w-4" />
              <span>Explore World Map</span>
            </button>
            <button
              type="button"
              onClick={handleRematch}
              className="flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-gold-400/40 bg-midnight-800 px-5 py-3 text-sm font-semibold text-parchment-50 transition hover:bg-midnight-700 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 text-gold-300" />
              <span>Replay Final Boss</span>
            </button>
            <button
              type="button"
              onClick={onReturnHome}
              className="flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-600 bg-midnight-950 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-400 cursor-pointer"
            >
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Dramatic Boss Banner + Health Bar */}
      <div className="quest-panel relative overflow-hidden rounded-2xl mb-6">
        <div className="relative h-56 sm:h-68 w-full overflow-hidden">
          <img
            src={
              isForestBoss
                ? '/src/assets/images/boss_forest_guardian_1795684398431.jpg'
                : '/src/assets/images/boss_chaos_guardian_1795674848557.jpg'
            }
            alt={
              isForestBoss
                ? 'The Forest Guardian standing before the luminous Spirit Tree'
                : 'The Guardian of Chaos hovering above the cracked Crystal of Decisions'
            }
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${
              isForestBoss ? 'object-[center_24%]' : 'object-[center_18%]'
            } transition-transform ${
              shaking ? 'animate-boss-shake brightness-125' : ''
            }`}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,14,29,0.28) 0%, rgba(8,14,29,0.94) 100%)',
            }}
          />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
                  <Swords className="h-3.5 w-3.5" />{' '}
                  {isForestBoss
                    ? 'Final Boss · Chapter 2 · World 5'
                    : 'Final Boss · World 5'}
                </p>
                <h1 className="mt-0.5 text-2xl sm:text-3xl font-extrabold text-parchment-50">
                  {isForestBoss ? 'The Forest Guardian' : 'The Guardian of Chaos'}
                </h1>
              </div>

              <div className="text-right tabular-nums">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Boss Vitality
                </span>
                <p className="text-xl font-extrabold text-amber-300">
                  {bossHp} / 100 HP
                </p>
              </div>
            </div>

            {/* Boss HP Bar with Delayed Trailing Damage Ghost Bar */}
            <div className="mt-3 relative h-3.5 w-full overflow-hidden rounded-full bg-midnight-950 border border-amber-400/35">
              <div
                className="absolute inset-y-0 left-0 bg-amber-300/70 transition-all duration-500"
                style={{ width: `${ghostHp}%` }}
              />
              <div
                className="relative h-full bg-gradient-to-r from-rose-700 via-rose-500 to-amber-500 transition-all duration-200"
                style={{ width: `${bossHp}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Active Boss Spell Puzzle */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phase.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="quest-panel rounded-2xl p-5 sm:p-7 flex flex-col gap-5"
        >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-400/20 pb-3.5">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
            {phase.phaseTitle}
          </span>
          <span className="text-xs text-slate-300 tabular-nums">
            Encounter {phaseIdx + 1} of {encounter.length}
          </span>
        </div>

        <p className="rounded-xl border border-amber-500/30 bg-midnight-950/70 px-4 py-3 text-sm italic text-amber-200">
          {phase.bossTaunt}
        </p>

        <h2 className="text-lg font-bold text-parchment-50">{phase.prompt}</h2>

        <div className="rounded-xl border border-gold-400/25 bg-midnight-950 overflow-hidden">
          <div className="border-b border-gold-400/15 px-4 py-2 text-xs font-mono text-gold-300">
            {isForestBoss ? 'spirit_tree_spell.py' : 'citadel_counterspell.py'}
          </div>
          <pre className="overflow-x-auto p-4 text-sm leading-7">
            <code>
              {phase.codeSnippet.split('\n').map((line, i) => (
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

        <div
          className="grid grid-cols-1 gap-3"
          role="group"
          aria-label="Boss battle spell choices"
        >
          {phase.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            const isRight =
              feedback?.correct && opt.id === phase.correctOptionId;
            const isWrong = isSelected && feedback && !feedback.correct;

            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(feedback?.correct)}
                onClick={() => handleChoose(opt.id)}
                className={`w-full text-left rounded-xl border p-4 transition cursor-pointer disabled:cursor-default ${
                  isRight
                    ? 'border-emerald-400 bg-forest-900/80 text-emerald-50'
                    : isWrong
                    ? 'border-rose-400 bg-rose-950/75 text-rose-100'
                    : 'border-gold-400/25 bg-midnight-950/80 text-parchment-50 hover:border-gold-300 hover:bg-midnight-800'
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

                  {isRight && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 shrink-0">
                      <Sparkles className="h-4 w-4" /> -{phase.damage} HP!
                    </span>
                  )}
                  {isWrong && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-300 shrink-0">
                      <ShieldAlert className="h-4 w-4" /> Deflected
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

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
                  <span>Direct Hit! The Guardian weakens!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-amber-300" />
                  <span>Counterspell Deflected — Try Again!</span>
                </>
              )}
            </div>
            <p>{feedback.message}</p>
          </div>
        )}

        {feedback?.correct && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleAdvancePhase}
              className="gold-cta flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold cursor-pointer"
            >
              <span>
                {phaseIdx < encounter.length - 1
                  ? 'Continue Battle'
                  : isForestBoss
                  ? 'Harmonize Spirit Tree!'
                  : 'Restore the Crystal!'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
