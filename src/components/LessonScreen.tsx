import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import type { LessonSlide, WorldRegion } from '../types/game';
import { renderHighlightedPythonLine } from '../utils/syntaxHighlight';

interface LessonScreenProps {
  region: WorldRegion;
  completedLessonIds: string[];
  onCompleteLesson: (lessonId: string) => void;
  onTryIt: () => void;
  onContinueToArena: () => void;
}

const LessonVisualDiagram: React.FC<{ type: LessonSlide['diagramType'] }> = ({
  type,
}) => {
  if (type === 'if-basic') {
    return (
      <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Diagram of an if condition branching when True">
        <rect x="135" y="10" width="150" height="36" rx="18" fill="#16233f" stroke="#e5b74d" strokeWidth="2" />
        <text x="210" y="33" textAnchor="middle" fill="#fbf6ea" fontSize="13" fontFamily="IBM Plex Mono">has_key = True</text>
        <line x1="210" y1="46" x2="210" y2="74" stroke="#e5b74d" strokeWidth="2" />
        <polygon points="210,74 295,112 210,150 125,112" fill="#0d2b22" stroke="#34d399" strokeWidth="2.4" />
        <text x="210" y="116" textAnchor="middle" fill="#ecfdf5" fontSize="13" fontFamily="IBM Plex Mono">if has_key:</text>
        <line x1="295" y1="112" x2="345" y2="112" stroke="#34d399" strokeWidth="2.5" />
        <text x="320" y="104" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">TRUE ✓</text>
        <rect x="345" y="90" width="66" height="44" rx="8" fill="#185741" stroke="#6ee7b7" strokeWidth="2" />
        <text x="378" y="116" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Run!</text>
        <line x1="125" y1="112" x2="72" y2="112" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="2" />
        <text x="96" y="104" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">FALSE</text>
        <rect x="8" y="90" width="64" height="44" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
        <text x="40" y="116" textAnchor="middle" fill="#cbd5e1" fontSize="11">Skip</text>
        <text x="210" y="188" textAnchor="middle" fill="#f5d27a" fontSize="12">4 spaces of indentation tell Python what belongs inside if</text>
      </svg>
    );
  }

  if (type === 'if-else-indent') {
    return (
      <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Diagram comparing if True branch vs else False branch">
        <polygon points="210,16 300,56 210,96 120,56" fill="#16233f" stroke="#e5b74d" strokeWidth="2.4" />
        <text x="210" y="60" textAnchor="middle" fill="#fbf6ea" fontSize="13" fontFamily="IBM Plex Mono">coins == 10 ?</text>
        <path d="M 120 56 L 78 56 L 78 122" fill="none" stroke="#34d399" strokeWidth="2.5" />
        <text x="64" y="48" fill="#34d399" fontSize="11" fontWeight="700">TRUE ✓</text>
        <rect x="14" y="122" width="136" height="48" rx="10" fill="#0d2b22" stroke="#34d399" strokeWidth="2" />
        <text x="82" y="143" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">if block</text>
        <text x="82" y="160" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="IBM Plex Mono">Exact toll paid!</text>

        <path d="M 300 56 L 342 56 L 342 122" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
        <text x="312" y="48" fill="#fbbf24" fontSize="11" fontWeight="700">FALSE ✕</text>
        <rect x="270" y="122" width="136" height="48" rx="10" fill="#2c1d0d" stroke="#fbbf24" strokeWidth="2" />
        <text x="338" y="143" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">else block</text>
        <text x="338" y="160" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="IBM Plex Mono">Not enough gold.</text>

        <text x="210" y="196" textAnchor="middle" fill="#f5d27a" fontSize="12">= stores a value  ·  == compares two values</text>
      </svg>
    );
  }

  if (type === 'elif-chain' || type === 'first-match') {
    return (
      <svg viewBox="0 0 420 220" className="w-full h-auto" role="img" aria-label="Diagram of if, elif, and else chain stopping at first match">
        <rect x="16" y="16" width="178" height="40" rx="8" fill="#16233f" stroke="#fbbf24" strokeWidth="2" />
        <text x="105" y="40" textAnchor="middle" fill="#fbf6ea" fontSize="12" fontFamily="IBM Plex Mono">1. if condition</text>
        <line x1="194" y1="36" x2="256" y2="36" stroke="#34d399" strokeWidth="2" />
        <rect x="256" y="16" width="148" height="40" rx="8" fill="#0d2b22" stroke="#34d399" strokeWidth="2" />
        <text x="330" y="40" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">First Match → Stop!</text>

        <line x1="105" y1="56" x2="105" y2="86" stroke="#fbbf24" strokeWidth="2" />
        <text x="132" y="75" fill="#fbbf24" fontSize="10" fontWeight="700">if False</text>

        <rect x="16" y="86" width="178" height="40" rx="8" fill="#16233f" stroke="#34d399" strokeWidth="2.4" />
        <text x="105" y="110" textAnchor="middle" fill="#fbf6ea" fontSize="12" fontFamily="IBM Plex Mono">2. elif condition</text>
        <line x1="194" y1="106" x2="256" y2="106" stroke="#34d399" strokeWidth="2.4" />
        <rect x="256" y="86" width="148" height="40" rx="8" fill="#185741" stroke="#6ee7b7" strokeWidth="2.4" />
        <text x="330" y="110" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">Run elif → Skip else</text>

        <line x1="105" y1="126" x2="105" y2="156" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="2" />
        <rect x="16" y="156" width="178" height="40" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
        <text x="105" y="180" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="IBM Plex Mono">3. else: fallback</text>
        <text x="330" y="180" textAnchor="middle" fill="#94a3b8" fontSize="11">Only if all above are False</text>
      </svg>
    );
  }

  if (type === 'boolean-and-or' || type === 'boolean-not') {
    return (
      <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Boolean logic rules for and, or, and not">
        <rect x="12" y="18" width="124" height="145" rx="12" fill="#16233f" stroke="#34d399" strokeWidth="2" />
        <text x="74" y="44" textAnchor="middle" fill="#34d399" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono">and</text>
        <text x="74" y="70" textAnchor="middle" fill="#fbf6ea" fontSize="11">BOTH must</text>
        <text x="74" y="86" textAnchor="middle" fill="#fbf6ea" fontSize="11">be True</text>
        <text x="74" y="118" textAnchor="middle" fill="#a7f3d0" fontSize="10.5" fontFamily="IBM Plex Mono">T and T → T</text>
        <text x="74" y="140" textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontFamily="IBM Plex Mono">T and F → F</text>

        <rect x="148" y="18" width="124" height="145" rx="12" fill="#16233f" stroke="#38bdf8" strokeWidth="2" />
        <text x="210" y="44" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono">or</text>
        <text x="210" y="70" textAnchor="middle" fill="#fbf6ea" fontSize="11">AT LEAST ONE</text>
        <text x="210" y="86" textAnchor="middle" fill="#fbf6ea" fontSize="11">must be True</text>
        <text x="210" y="118" textAnchor="middle" fill="#a7f3d0" fontSize="10.5" fontFamily="IBM Plex Mono">T or F → T</text>
        <text x="210" y="140" textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontFamily="IBM Plex Mono">F or F → F</text>

        <rect x="284" y="18" width="124" height="145" rx="12" fill="#16233f" stroke="#fbbf24" strokeWidth="2" />
        <text x="346" y="44" textAnchor="middle" fill="#fbbf24" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono">not</text>
        <text x="346" y="70" textAnchor="middle" fill="#fbf6ea" fontSize="11">Flips True</text>
        <text x="346" y="86" textAnchor="middle" fill="#fbf6ea" fontSize="11">and False</text>
        <text x="346" y="118" textAnchor="middle" fill="#a7f3d0" fontSize="10.5" fontFamily="IBM Plex Mono">not F → T</text>
        <text x="346" y="140" textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontFamily="IBM Plex Mono">not T → F</text>

        <text x="210" y="192" textAnchor="middle" fill="#f5d27a" fontSize="12">Combine conditions like keys &amp; traps in a single spell</text>
      </svg>
    );
  }

  if (type === 'for-list') {
    return (
      <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Diagram of a for loop iterating through items one by one">
        <rect x="20" y="16" width="380" height="44" rx="10" fill="#16233f" stroke="#e5b74d" strokeWidth="2" />
        <text x="64" y="43" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontFamily="IBM Plex Mono">"Oak"</text>
        <rect x="112" y="24" width="76" height="28" rx="6" fill="#0d2b22" stroke="#34d399" strokeWidth="1.5" />
        <text x="150" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontFamily="IBM Plex Mono">"Pine"</text>
        <rect x="210" y="24" width="76" height="28" rx="6" fill="#0d2b22" stroke="#34d399" strokeWidth="1.5" />
        <text x="248" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontFamily="IBM Plex Mono">"Fern"</text>
        <text x="342" y="42" textAnchor="middle" fill="#f5d27a" fontSize="11" fontWeight="700">1 item at a time</text>
        <path d="M 150 56 L 150 92 L 210 92" fill="none" stroke="#34d399" strokeWidth="2.4" />
        <rect x="120" y="92" width="180" height="44" rx="10" fill="#185741" stroke="#6ee7b7" strokeWidth="2" />
        <text x="210" y="112" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="IBM Plex Mono">item = current element</text>
        <text x="210" y="128" textAnchor="middle" fill="#d1fae5" fontSize="11">Run indented body, then repeat</text>
        <path d="M 300 114 L 352 114 L 352 68 L 288 68" fill="none" stroke="#fbbf24" strokeDasharray="4 4" strokeWidth="2" />
        <text x="210" y="176" textAnchor="middle" fill="#f5d27a" fontSize="12">Works on both lists ["Oak", "Pine"] and strings "OAK"</text>
      </svg>
    );
  }

  if (type === 'range-stones') {
    return (
      <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Diagram of range(start, stop, step) excluding stop">
        <text x="210" y="30" textAnchor="middle" fill="#93c5fd" fontSize="13" fontFamily="IBM Plex Mono" fontWeight="700">range(1, 5, 1) → 1, 2, 3, 4</text>
        {[1, 2, 3, 4].map((n, idx) => (
          <g key={n}>
            <circle cx={66 + idx * 68} cy="92" r="24" fill="#0d2b22" stroke="#34d399" strokeWidth="2.4" />
            <text x={66 + idx * 68} y="97" textAnchor="middle" fill="#ffffff" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="700">{n}</text>
          </g>
        ))}
        <circle cx={344} cy="92" r="24" fill="#2c1d0d" stroke="#f59e0b" strokeDasharray="5 4" strokeWidth="2" />
        <text x={344} y="97" textAnchor="middle" fill="#fca5a5" fontSize="14" fontFamily="IBM Plex Mono" fontWeight="700">5 ✕</text>
        <text x="344" y="136" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">STOP EXCLUDED</text>
        <text x="210" y="178" textAnchor="middle" fill="#f5d27a" fontSize="12">range() starts at start and stops BEFORE reaching stop</text>
      </svg>
    );
  }

  if (type === 'while-cycle') {
    return (
      <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Diagram of a while loop checking condition, running body, and updating variable">
        <polygon points="210,16 300,52 210,88 120,52" fill="#16233f" stroke="#e5b74d" strokeWidth="2.4" />
        <text x="210" y="56" textAnchor="middle" fill="#fbf6ea" fontSize="12" fontFamily="IBM Plex Mono">while stones &gt; 0:</text>
        <path d="M 300 52 L 348 52 L 348 118 L 288 118" fill="none" stroke="#34d399" strokeWidth="2.4" />
        <text x="342" y="44" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">TRUE</text>
        <rect x="128" y="102" width="160" height="44" rx="10" fill="#0d2b22" stroke="#34d399" strokeWidth="2" />
        <text x="208" y="121" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontFamily="IBM Plex Mono">Run body</text>
        <text x="208" y="137" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontFamily="IBM Plex Mono">stones -= 1 (Update!)</text>
        <path d="M 128 124 L 74 124 L 74 52 L 120 52" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x="58" y="92" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="700">Re-check</text>
        <text x="210" y="182" textAnchor="middle" fill="#f5d27a" fontSize="12">Update the variable inside the loop so it won’t spin forever!</text>
      </svg>
    );
  }

  if (type === 'nested-circles' || type === 'forest-boss-review') {
    return (
      <svg viewBox="0 0 420 215" className="w-full h-auto" role="img" aria-label="Nested loop outer and inner execution order diagram">
        <rect x="16" y="14" width="388" height="168" rx="14" fill="#16233f" stroke="#e5b74d" strokeWidth="2" />
        <text x="34" y="40" fill="#f5d27a" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Outer loop: for ring in range(1, 3):</text>
        <rect x="38" y="54" width="344" height="108" rx="12" fill="#0d2b22" stroke="#34d399" strokeWidth="2" />
        <text x="56" y="78" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Inner loop: for rune in range(1, 4):</text>
        <rect x="64" y="96" width="292" height="50" rx="10" fill="#185741" stroke="#6ee7b7" strokeWidth="2" />
        <text x="210" y="125" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="IBM Plex Mono">Runs 3 times per 1 outer turn → 2 × 3 = 6</text>
        <text x="210" y="202" textAnchor="middle" fill="#f5d27a" fontSize="12">Inner loop completes a full cycle before outer advances</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 215" className="w-full h-auto" role="img" aria-label="Nested conditional indentation layers diagram">
      <rect x="14" y="14" width="392" height="170" rx="14" fill="#16233f" stroke="#e5b74d" strokeWidth="2" />
      <text x="32" y="40" fill="#f5d27a" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Outer if (0 spaces): if has_pass:</text>
      <rect x="38" y="54" width="344" height="112" rx="12" fill="#0d2b22" stroke="#34d399" strokeWidth="2" />
      <text x="56" y="80" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="IBM Plex Mono">Inner if (4 spaces): if level &gt;= 4:</text>
      <rect x="64" y="96" width="292" height="52" rx="10" fill="#185741" stroke="#6ee7b7" strokeWidth="2" />
      <text x="210" y="127" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="IBM Plex Mono">8 spaces → Runs only if BOTH are True</text>
      <text x="210" y="204" textAnchor="middle" fill="#f5d27a" fontSize="12">If the outer if is False, the entire inner box is skipped</text>
    </svg>
  );
};

export const LessonScreen: React.FC<LessonScreenProps> = ({
  region,
  completedLessonIds,
  onCompleteLesson,
  onTryIt,
  onContinueToArena,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = region.lessons[slideIndex] ?? region.lessons[0];
  const isLastSlide = slideIndex >= region.lessons.length - 1;
  const isAlreadyDone = completedLessonIds.includes(slide.id);

  const handleContinue = () => {
    onCompleteLesson(slide.id);
    if (!isLastSlide) {
      setSlideIndex((prev) => prev + 1);
    } else {
      onTryIt();
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Lesson Step Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">
            {region.chapterId === 'chapter-2' ? 'Chapter 2 · ' : ''}
            World {region.order} · {region.name}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-parchment-50">
            {slide.title}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-parchment-100 tabular-nums">
          <span>
            Scroll {slideIndex + 1} of {region.lessons.length}
          </span>
          {isAlreadyDone && (
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Completed
            </span>
          )}
        </div>
      </div>

      {/* Main Split Lesson Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Story + Bite-Sized Explanation + Code Example */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5"
            >
              <div className="parchment-panel rounded-2xl p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Adventurer’s Scroll
                </p>
                <p className="mt-2 text-sm italic text-stone-700">
                  {slide.storyNote}
                </p>
                <p className="mt-4 text-base text-stone-900 leading-relaxed font-medium">
                  {slide.explanation}
                </p>
                <div className="mt-4 rounded-xl bg-amber-900/10 border border-amber-800/25 px-4 py-3 text-sm font-semibold text-stone-900">
                  Key Rule: {slide.keyTakeaway}
                </div>
              </div>

              <div className="quest-panel rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between border-b border-gold-400/20 px-4 py-2.5 text-xs text-slate-300">
                  <span className="font-mono font-semibold text-gold-300">
                    spell_example.py
                  </span>
                  <span>Python 3</span>
                </div>
                <pre className="overflow-x-auto p-5 text-sm leading-7">
                  <code>
                    {slide.code.split('\n').map((line, idx) => (
                      <div key={idx} className="flex gap-4">
                        <span className="w-5 shrink-0 select-none text-right text-slate-500 tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="whitespace-pre">
                          {renderHighlightedPythonLine(line)}
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
                <div className="border-t border-gold-400/20 bg-midnight-950/90 px-5 py-3 text-xs sm:text-sm font-mono text-emerald-300">
                  &gt; {slide.outputLabel}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Visual Logic Diagram + Navigation Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="quest-panel rounded-2xl p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-gold-300">
                {region.chapterId === 'chapter-2' ? 'How Python Repeats' : 'How Python Decides'}
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                {region.chapterId === 'chapter-2'
                  ? 'Trace the loop flow step by step.'
                  : 'Follow the arrows from top to bottom.'}
              </p>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-gold-400/20 bg-midnight-950/80 p-3"
              >
                <LessonVisualDiagram type={slide.diagramType} />
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center justify-center gap-2 pt-1">
              {region.lessons.map((l, idx) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View lesson ${idx + 1}: ${l.title}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? 'w-8 bg-gold-400'
                      : 'w-2.5 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="quest-panel rounded-2xl p-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleContinue}
              className="gold-cta flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm sm:text-base font-bold cursor-pointer"
            >
              <span>
                {isLastSlide ? 'Continue to Code Simulator' : 'Continue'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onCompleteLesson(slide.id);
                  onTryIt();
                }}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gold-400/40 bg-midnight-800 px-4 py-2.5 text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-700 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-gold-300" />
                <span>Try It</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onCompleteLesson(slide.id);
                  onContinueToArena();
                }}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-forest-900/80 px-4 py-2.5 text-sm font-semibold text-emerald-100 transition hover:bg-forest-700 cursor-pointer"
              >
                <span>
                  {region.chapterId === 'chapter-2' && region.isBossWorld
                    ? 'Warm-Up & Boss'
                    : region.isBossWorld
                    ? 'Boss Arena'
                    : 'Skip to Arena'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
