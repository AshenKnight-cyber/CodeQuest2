import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  Lock,
  Sparkles,
  Star,
  Swords,
} from 'lucide-react';
import {
  CHAPTERS,
  WORLD_REGIONS,
  getRegionsByChapter,
} from '../data/worlds';
import type { ChapterId, PlayerProgress, WorldId, WorldRegion } from '../types/game';
import {
  calculateRegionProgressPercent,
  isChapterUnlocked,
} from '../utils/progression';

interface WorldMapScreenProps {
  progress: PlayerProgress;
  onEnterLesson: (worldId: WorldId) => void;
  onEnterSimulator: (worldId: WorldId) => void;
  onEnterChallenge: (worldId: WorldId) => void;
  onEnterBoss: (worldId: 'world-5' | 'forest-5') => void;
}

export const WorldMapScreen: React.FC<WorldMapScreenProps> = ({
  progress,
  onEnterLesson,
  onEnterSimulator,
  onEnterChallenge,
  onEnterBoss,
}) => {
  const initialChapter: ChapterId =
    WORLD_REGIONS.find((w) => w.id === progress.currentWorldId)?.chapterId ??
    'chapter-1';
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>(initialChapter);
  const [selectedId, setSelectedId] = useState<WorldId>(progress.currentWorldId);

  const activeChapter =
    CHAPTERS.find((c) => c.id === selectedChapter) ?? CHAPTERS[0];
  const chapterRegions = getRegionsByChapter(selectedChapter);

  const selectedRegion: WorldRegion =
    chapterRegions.find((w) => w.id === selectedId) ?? chapterRegions[0];
  const isSelectedUnlocked = progress.unlockedWorlds.includes(selectedRegion.id);
  const selectedWp = progress.worlds[selectedRegion.id];
  const selectedPercent = calculateRegionProgressPercent(
    selectedRegion.id,
    progress
  );

  const chapterUnlockedCount = chapterRegions.filter((r) =>
    progress.unlockedWorlds.includes(r.id)
  ).length;
  const chapterStars = chapterRegions.reduce(
    (sum, r) => sum + progress.worlds[r.id].bestStars,
    0
  );

  const handleSelectChapter = (chapterId: ChapterId) => {
    setSelectedChapter(chapterId);
    const regions = getRegionsByChapter(chapterId);
    const currentInChapter = regions.find(
      (r) => r.id === progress.currentWorldId
    );
    if (currentInChapter) {
      setSelectedId(currentInChapter.id);
      return;
    }
    const firstPlayable =
      regions.find(
        (r) =>
          progress.unlockedWorlds.includes(r.id) &&
          !progress.worlds[r.id].completed
      ) ?? regions[0];
    setSelectedId(firstPlayable.id);
  };

  const bossWonForSelected =
    selectedRegion.id === 'forest-5'
      ? progress.forestBossDefeated
      : progress.bossDefeated;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
      {/* Map Header + Chapter Switcher */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">
            Chapter {activeChapter.order} · {activeChapter.topic}
          </p>
          <h1 className="mt-0.5 text-2xl sm:text-3xl font-bold text-parchment-50">
            {activeChapter.title}
          </h1>
        </div>

        {/* Chapter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 rounded-xl border border-gold-400/25 bg-midnight-900/90 p-1"
          role="tablist"
          aria-label="Adventure chapters"
        >
          {CHAPTERS.map((chap) => {
            const unlocked = isChapterUnlocked(chap.id, progress);
            const active = selectedChapter === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectChapter(chap.id)}
                className={`flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-gold-500 text-midnight-950 shadow'
                    : unlocked
                    ? 'text-parchment-100 hover:bg-midnight-800'
                    : 'text-slate-400 hover:bg-midnight-800/70'
                }`}
              >
                {!unlocked && <Lock className="h-3.5 w-3.5" />}
                <span>
                  Ch. {chap.order}:{' '}
                  {chap.id === 'chapter-1' ? 'Conditionals' : 'The Endless Forest'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-sm text-parchment-100 tabular-nums">
          <span>
            Unlocked:{' '}
            <strong className="text-gold-300">
              {chapterUnlockedCount} / {chapterRegions.length}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
            <strong className="text-gold-300">{chapterStars} / 15</strong>
          </span>
        </div>
      </div>

      {/* Primary Above-the-Fold Row: Map (8 cols) + Selected Region Quest Panel (4 cols) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        {/* Illustrated Interactive Parchment Map */}
        <div className="lg:col-span-8 min-w-0 flex flex-col">
          <div className="quest-panel relative overflow-hidden rounded-2xl p-2 sm:p-2.5 flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gold-400/35 bg-midnight-900"
              >
                <img
                  src={activeChapter.mapImage}
                  alt={activeChapter.mapAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at center, rgba(8,14,29,0.04) 45%, rgba(8,14,29,0.52) 100%)',
                  }}
                />

                {/* Winding Golden Adventure Path SVG with marching dash animation */}
                <svg
                  viewBox="0 0 1000 562"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d={activeChapter.svgPathD}
                    fill="none"
                    stroke="rgba(13, 22, 42, 0.72)"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d={activeChapter.svgPathD}
                    fill="none"
                    stroke="#f5d27a"
                    strokeWidth="3.5"
                    strokeDasharray="10 9"
                    strokeLinecap="round"
                    className="animate-dash-march"
                  />
                </svg>

                {/* Interactive Region Markers */}
                {chapterRegions.map((region, idx) => {
                  const unlocked = progress.unlockedWorlds.includes(region.id);
                  const wp = progress.worlds[region.id];
                  const isSelected = selectedRegion.id === region.id;
                  const isCurrentPlayerPos = progress.currentWorldId === region.id;

                  return (
                    <motion.div
                      key={region.id}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.22,
                        delay: idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${region.mapPos.x}%`, top: `${region.mapPos.y}%` }}
                    >
                      {/* Current Adventurer Avatar Marker */}
                      {isCurrentPlayerPos && (
                        <div
                          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-float-slow z-10"
                          aria-hidden="true"
                        >
                          <img
                            src="/src/assets/images/adventurer_crest_1795674851536.jpg"
                            alt=""
                            referrerPolicy="no-referrer"
                            className="h-8 w-8 rounded-full border-2 border-gold-300 object-cover shadow-lg"
                          />
                          <div className="h-0 w-0 border-x-4 border-t-[5px] border-x-transparent border-t-gold-300" />
                        </div>
                      )}

                      {/* Subtle pulsing beacon ring around selected/active unlocked pin */}
                      {unlocked && isSelected && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-11 w-11 sm:h-12 sm:w-12 rounded-full border-2 border-gold-300/75 animate-pin-beacon"
                        />
                      )}

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.09 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ duration: 0.14 }}
                        onClick={() => {
                          if (isSelected && unlocked) {
                            onEnterLesson(region.id);
                          } else {
                            setSelectedId(region.id);
                          }
                        }}
                        aria-label={`World ${region.order}: ${region.name} (${
                          wp.completed
                            ? 'Completed'
                            : unlocked
                            ? 'Unlocked'
                            : 'Locked'
                        })`}
                        aria-pressed={isSelected}
                        className={`group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 transition cursor-pointer ${
                          isSelected
                            ? 'scale-110 border-parchment-50 bg-gold-500 text-midnight-950 shadow-[0_0_24px_rgba(245,210,122,0.75)]'
                            : wp.completed
                            ? 'border-emerald-300 bg-forest-700 text-parchment-50 shadow-lg'
                            : unlocked
                            ? 'border-gold-300 bg-midnight-900/95 text-gold-300 shadow-lg'
                            : 'border-slate-500/70 bg-midnight-950/90 text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        {!unlocked ? (
                          <Lock className="h-4 w-4 sm:h-5 sm:w-5" />
                        ) : wp.completed ? (
                          <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-200" />
                        ) : region.isBossWorld ? (
                          <Swords className="h-5 w-5" />
                        ) : (
                          <span className="font-display text-base sm:text-lg font-extrabold tabular-nums">
                            {region.order}
                          </span>
                        )}
                      </motion.button>

                      {/* Crisp map plate label below pin on desktop */}
                      <div className="pointer-events-none hidden md:flex flex-col items-center mt-1">
                        <span className="rounded-md bg-midnight-950/90 border border-gold-400/35 px-2 py-0.5 text-[11px] font-semibold text-parchment-50 whitespace-nowrap shadow">
                          {region.order}. {region.shortTopic}
                        </span>
                        {wp.bestStars > 0 && (
                          <div className="mt-0.5 flex items-center gap-0.5">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`h-3 w-3 ${
                                  s <= wp.bestStars
                                    ? 'fill-gold-400 text-gold-400'
                                    : 'text-slate-600'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Selected Region Quest Card (right column on desktop — immediately actionable!) */}
        <div className="lg:col-span-4 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRegion.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="quest-panel rounded-2xl p-5 h-full flex flex-col justify-between gap-4"
            >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                  World {selectedRegion.order} · {selectedRegion.shortTopic}
                </span>
                <span className="text-xs font-semibold text-slate-300 tabular-nums">
                  {selectedWp.completed
                    ? 'Cleared ✓'
                    : isSelectedUnlocked
                    ? `${selectedPercent}%`
                    : 'Locked'}
                </span>
              </div>

              <h2 className="mt-1.5 text-xl sm:text-2xl font-bold text-parchment-50 leading-tight">
                {selectedRegion.name}
              </h2>

              <p className="mt-2.5 text-sm text-parchment-100/85 leading-relaxed">
                {selectedRegion.storySummary}
              </p>

              {/* Region Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1 tabular-nums">
                  <span>Region Mastery</span>
                  <span>{selectedPercent}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-midnight-950 border border-gold-400/20">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-forest-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${selectedPercent}%` }}
                  />
                </div>
              </div>

              {/* Compact Checklist of Region Activities */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-lg border border-gold-400/20 bg-midnight-950/70 p-2.5">
                  <p className="text-[11px] text-slate-400">Lessons</p>
                  <p className="mt-0.5 text-xs font-bold text-parchment-50 tabular-nums">
                    {selectedWp.lessonsCompleted.length}/{selectedRegion.lessons.length}
                  </p>
                </div>
                <div className="rounded-lg border border-gold-400/20 bg-midnight-950/70 p-2.5">
                  <p className="text-[11px] text-slate-400">Simulator</p>
                  <p className="mt-0.5 text-xs font-bold text-parchment-50">
                    {selectedWp.simulatorTried ? 'Done ✓' : 'Ready'}
                  </p>
                </div>
                <div className="rounded-lg border border-gold-400/20 bg-midnight-950/70 p-2.5">
                  <p className="text-[11px] text-slate-400">
                    {selectedRegion.isBossWorld
                      ? selectedRegion.challenges.length > 0
                        ? 'Boss · Checks'
                        : 'Boss'
                      : 'Arena'}
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-parchment-50 tabular-nums">
                    {selectedRegion.isBossWorld
                      ? selectedRegion.challenges.length > 0
                        ? `${bossWonForSelected ? 'Won ✓' : 'Ready'} · ${selectedWp.challengesCompleted.length}/${selectedRegion.challenges.length}`
                        : bossWonForSelected
                        ? 'Won ✓'
                        : 'Ready'
                      : `${selectedWp.challengesCompleted.length}/${selectedRegion.challenges.length}`}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons for Selected Region */}
            {isSelectedUnlocked ? (
              <div className="flex flex-col gap-2.5 border-t border-gold-400/20 pt-4">
                <button
                  type="button"
                  onClick={() => onEnterLesson(selectedRegion.id)}
                  className="gold-cta flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {selectedWp.lessonsCompleted.length > 0
                      ? 'Review Lesson'
                      : 'Start Lesson'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onEnterSimulator(selectedRegion.id)}
                    className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-gold-400/45 bg-midnight-800 px-3 py-2 text-xs sm:text-sm font-semibold text-parchment-50 transition hover:border-gold-300 hover:bg-midnight-700 cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="h-4 w-4 text-gold-300 shrink-0" />
                    <span>Code Simulator</span>
                  </button>

                  {selectedRegion.isBossWorld && selectedRegion.challenges.length === 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        onEnterBoss(
                          selectedRegion.id === 'forest-5' ? 'forest-5' : 'world-5'
                        )
                      }
                      className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-950/80 px-3 py-2 text-xs sm:text-sm font-bold text-amber-200 transition hover:bg-amber-900 cursor-pointer whitespace-nowrap"
                    >
                      <Swords className="h-4 w-4 text-amber-300 shrink-0" />
                      <span>
                        {bossWonForSelected ? 'Rematch Boss' : 'Fight Guardian'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEnterChallenge(selectedRegion.id)}
                      className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/50 bg-forest-900/90 px-3 py-2 text-xs sm:text-sm font-semibold text-emerald-100 transition hover:bg-forest-700 cursor-pointer whitespace-nowrap"
                    >
                      <Swords className="h-4 w-4 text-emerald-300 shrink-0" />
                      <span>
                        {selectedRegion.isBossWorld
                          ? 'Knowledge Check'
                          : 'Challenge Arena'}
                      </span>
                    </button>
                  )}
                </div>

                {selectedRegion.isBossWorld && selectedRegion.challenges.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onEnterBoss(
                        selectedRegion.id === 'forest-5' ? 'forest-5' : 'world-5'
                      )
                    }
                    className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-amber-400/60 bg-amber-950/80 px-4 py-2 text-sm font-bold text-amber-200 transition hover:bg-amber-900 cursor-pointer whitespace-nowrap"
                  >
                    <Swords className="h-4 w-4 text-amber-300 shrink-0" />
                    <span>
                      {bossWonForSelected
                        ? 'Rematch Forest Guardian'
                        : 'Fight Forest Guardian'}
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-slate-700 bg-midnight-950/80 p-3.5 text-xs sm:text-sm text-slate-300 flex flex-col gap-2.5">
                <div className="flex items-start gap-2.5">
                  <Lock className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" />
                  <span>
                    {selectedRegion.id === 'forest-1' ? (
                      <>
                        Defeat <strong className="text-parchment-50">The Guardian of Chaos</strong>{' '}
                        in Chapter 1 (World 5) to unlock The Endless Forest!
                      </>
                    ) : (
                      <>
                        Clear{' '}
                        <strong className="text-parchment-50">
                          World {selectedRegion.order - 1}
                        </strong>{' '}
                        to unlock {selectedRegion.name}.
                      </>
                    )}
                  </span>
                </div>
                {selectedRegion.chapterId === 'chapter-2' &&
                  !isChapterUnlocked('chapter-2', progress) && (
                    <button
                      type="button"
                      onClick={() => handleSelectChapter('chapter-1')}
                      className="rounded-lg border border-gold-400/40 bg-midnight-800 px-3 py-1.5 text-xs font-semibold text-gold-300 hover:bg-midnight-700 cursor-pointer self-start"
                    >
                      Go to Chapter 1
                    </button>
                  )}
              </div>
            )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Horizontal 5-Realm Quick Selector Strip */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {chapterRegions.map((region) => {
          const unlocked = progress.unlockedWorlds.includes(region.id);
          const wp = progress.worlds[region.id];
          const pct = calculateRegionProgressPercent(region.id, progress);
          const isSelected = selectedRegion.id === region.id;

          return (
            <button
              key={region.id}
              type="button"
              onClick={() => setSelectedId(region.id)}
              className={`w-full text-left rounded-xl border p-3 transition cursor-pointer ${
                isSelected
                  ? 'border-gold-300 bg-midnight-800/95 shadow-md'
                  : 'border-gold-400/20 bg-midnight-900/75 hover:border-gold-400/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-gold-300 tabular-nums">
                  World {region.order}
                </span>
                {!unlocked ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                    <Lock className="h-3 w-3" /> Locked
                  </span>
                ) : wp.completed ? (
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${wp.bestStars} of 3 stars`}
                  >
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-3 w-3 ${
                          s <= wp.bestStars
                            ? 'fill-gold-400 text-gold-400'
                            : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <span className="text-[11px] font-semibold text-emerald-300 tabular-nums">
                    {pct}%
                  </span>
                )}
              </div>
              <h3 className="mt-1 text-sm font-bold text-parchment-50 truncate">
                {region.name}
              </h3>
              <p className="mt-0.5 text-xs text-slate-300 truncate">
                {region.shortTopic}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
